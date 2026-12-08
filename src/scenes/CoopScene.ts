/**
 * PLAY TOGETHER: the co-op lobby.
 *
 * One pilot taps "Host a game" and gets a 4-letter code. Up to three
 * friends tap "Join a game" and type it. Then the host picks a mission on
 * the map and every ready iPad launches together. Friends only: nobody can
 * find you without your code, and there's no chat.
 *
 * Screens: menu → hosting (show the code) or joining (type the code) →
 * together (a card for each of the four seats: name, picture, ship, and
 * ready or not; guests wait here between missions).
 *
 * If the host leaves, the game is over for everyone ("The host left the
 * game."). If a guest leaves, their seat opens up again.
 *
 * On a tall phone the title goes to the top edge, the bottom buttons to the
 * bottom edge, the rest spreads out, and the code keyboard gets bigger keys
 * (src/systems/screenLayout.ts).
 *
 * Play time: a guest whose time for today is used up tells the host "not
 * ready" (so no new mission can launch for them) and sees "That's all for
 * today!". Its Hangar button leaves the game, like Leave.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { DIFFICULTY } from '../data/difficulty';
import { avatarPortrait } from '../data/names';
import { getLevel } from '../data/registry';
import { addArt } from '../game/art';
import { hostCoop, joinCoop, joinProblem } from '../game/coop/connect';
import { coop, myPilotCard } from '../game/coop/coopSession';
import type { PilotCard } from '../game/coop/protocol';
import { music } from '../game/music';
import { PLAY_TIME_UP, timeIsUpNow } from '../game/playClock';
import { ShipModel } from '../game/ShipModel';
import { shipPartsFor } from '../game/shipParts';
import { ROOM_CODE_ALPHABET, cleanRoomCode, isRoomCode } from '../net/roomCode';
import { HOST_SEAT, MAX_PILOTS, seatColor } from '../systems/coop';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { checkForUpdate } from '../pwa';
import { showAllDoneCard } from '../ui/playTimeCards';
import { addText, box, Button, fitImage } from '../ui/widgets';
import { loadBigArt } from '../game/art';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

/** Where co-op pilots go between missions: the host to the map, the guest to this lobby. */
export function coopHome(): 'Missions' | 'Coop' {
  return coop.active && !coop.isHost ? 'Coop' : 'Missions';
}

type View = 'menu' | 'joining' | 'together';

export class CoopScene extends Phaser.Scene {
  private view: View = 'menu';
  private code = '';
  private note = '';
  private busy = false;
  private stops: (() => void)[] = [];
  private cardUp = false; // "That's all for today!" is showing (see playTimeUp)
  private lastStatus = ''; // so we only say "ready" when we (re)connect, not on every change

  constructor() {
    super('Coop');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: { note?: string } = {}): void {
    setupCamera(this);
    music.play(this, 'hangar');
    this.note = data.note ?? '';
    this.code = '';
    this.busy = false;
    this.cardUp = false;
    this.view = coop.active ? 'together' : 'menu';
    this.lastStatus = coop.status;
    this.stops = [
      coop.onStatus((status) => this.statusChanged(status)),
      coop.on((msg) => {
        if (msg.type === 'start' && !coop.isHost) {
          if (msg.crew.includes(coop.seat)) {
            this.scene.start('Level', { levelId: msg.levelId, startAt: msg.startAt, coop: { world: msg.world, crew: msg.crew } });
          } else {
            this.note = 'The others launched without you. Catch the next one!';
            this.draw();
          }
        } else if (msg.type === 'picking') {
          this.draw();
        }
      }),
      // The host left: the game is over (a guest leaving just opens their seat)
      coop.onLeft((seat) => {
        if (seat !== HOST_SEAT || coop.isHost) return;
        coop.leave();
        this.view = 'menu';
        this.note = 'The host left the game.';
        this.draw();
      }),
    ];
    // A guest's play time can run out while waiting here
    const timeUp = () => {
      this.sayReady();
      this.draw();
    };
    this.game.events.on(PLAY_TIME_UP, timeUp);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (coop.active && !coop.isHost) coop.send({ type: 'ready', ready: false });
      for (const stop of this.stops) stop();
      this.stops = [];
      this.game.events.off(PLAY_TIME_UP, timeUp);
    });
    this.sayReady();
    coop.refreshHello(); // in case we bought parts since last time
    this.draw();
  }

  /** The guest tells the host "I'm here, you can launch" (but not once today's play time is used up). */
  private sayReady(): void {
    if (coop.active && !coop.isHost) coop.send({ type: 'ready', ready: !timeIsUpNow() });
  }

  private statusChanged(status: string): void {
    if (!coop.active) return;
    if (status === 'lost') {
      coop.leave();
      this.view = 'menu';
      this.note = 'Lost the connection. Try again?';
    } else if (status === 'partner-left' && !coop.isHost) {
      coop.leave();
      this.view = 'menu';
      this.note = 'The host left the game.';
    }
    // Just (re)connected: tell the host we're ready. Not on every change: with
    // three guests, each "ready" would set off the others' (round and round)
    if (status === 'connected' && this.lastStatus !== 'connected') this.sayReady();
    this.lastStatus = status;
    this.draw();
  }

  // --- Drawing -------------------------------------------------------------------

  private draw(): void {
    if (this.cardUp) return; // (drawn again when the card closes)
    this.children.removeAll(true);
    drawMenuBackground(this, false);
    addText(this, GAME_W / 2, pinTop(currentMenuLayout(), 70), 'Play together', 54, '#FFD277');
    if (this.view === 'menu') this.drawMenu();
    else if (this.view === 'joining') this.drawJoining();
    else this.drawTogether();
    if (this.view === 'together' && !coop.isHost && timeIsUpNow()) this.playTimeUp();
  }

  /**
   * A guest whose play time is used up: "That's all for today!" The Hangar
   * button leaves the co-op game. If a grown-up adds 15 minutes, the guest
   * is ready again.
   */
  private playTimeUp(): void {
    this.cardUp = true;
    showAllDoneCard(
      this,
      () => this.scene.start('Hangar'),
      () => {
        this.cardUp = false;
        this.sayReady();
        this.draw();
      },
    );
  }

  private drawMenu(): void {
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    addText(this, cx, pinTop(m, 130), 'Fly a mission with up to 3 co-pilots on other iPads.', 22, '#E8DCCB');
    if (this.note) addText(this, cx, spread(m, 200), this.note, 24, '#FF9F8F').setWordWrapWidth(660);
    new Button(this, cx, spread(m, 330), this.busy ? 'Starting...' : 'Host a game', () => this.host(), { width: 440, height: 100, size: 36, style: 'go' }).setEnabled(!this.busy);
    addText(this, cx, spread(m, 410), 'You get a code to tell your co-pilots.', 22, '#B9AECB');
    new Button(this, cx, spread(m, 540), 'Join a game', () => this.openJoin(), { width: 440, height: 100, size: 36 });
    addText(this, cx, spread(m, 620), 'Your co-pilot hosts and tells you the code.', 22, '#B9AECB');
    addText(this, cx, spread(m, 760), 'Every iPad needs the internet.\nOnly someone with your code can join.', 22, '#7D7290');
    new Button(this, cx, pinBottom(m, 930), 'Back', () => this.scene.start('Missions'), { width: 280, height: 80, size: 28, style: 'quiet' });
  }

  private drawJoining(): void {
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    addText(this, cx, pinTop(m, 130), "Type your co-pilot's code.", 24, '#E8DCCB');
    const codeY = spread(m, 230);
    box(this, cx, codeY, 360, 110);
    const shown = this.code.padEnd(4, '·').split('').join(' ');
    addText(this, cx, codeY, shown, 64, this.code ? '#FFFFFF' : '#5A4E72');
    if (this.note) addText(this, cx, codeY + 88, this.note, 22, '#FF9F8F').setWordWrapWidth(680);

    // A phone gets fewer, bigger keys in a row, so fingers don't hit the key next door
    const phone = isSmallScreen();
    const perRow = phone ? 7 : 9;
    const keyW = phone ? 90 : 72;
    const keyH = phone ? 88 : 72;
    const keysTop = spread(m, 420);
    [...ROOM_CODE_ALPHABET].forEach((ch, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = cx + (col - (perRow - 1) / 2) * (keyW + 6);
      const y = keysTop + row * (keyH + 10);
      new Button(this, x, y, ch, () => this.type(ch), { width: keyW, height: keyH, size: 30 });
    });
    const y = keysTop + Math.ceil(ROOM_CODE_ALPHABET.length / perRow) * (keyH + 10) + 10;
    new Button(this, cx - 120, y, 'Erase', () => this.type(null), { width: 200, height: 70, size: 26, style: 'danger' });
    new Button(this, cx + 120, y, 'Clear', () => this.setCode(''), { width: 200, height: 70, size: 26, style: 'quiet' });

    new Button(this, cx - 170, pinBottom(m, 930), 'Back', () => this.backToMenu(), { width: 280, height: 80, size: 28, style: 'quiet' });
    new Button(this, cx + 170, pinBottom(m, 930), this.busy ? 'Joining...' : 'Join', () => this.join(), { width: 280, height: 80, size: 30, style: 'go' }).setEnabled(
      isRoomCode(this.code) && !this.busy,
    );
  }

  private drawTogether(): void {
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    const others = coop.others;
    const dy = spread(m, 210) - 210; // the code box spreads down on a phone (0 on an iPad)
    if (coop.isHost) {
      addText(this, cx, dy + 140, 'Your code', 24, '#B9AECB');
      box(this, cx, dy + 210, 360, 100);
      addText(this, cx, dy + 210, coop.code.split('').join(' '), 62, '#FFFFFF');
      const room = MAX_PILOTS - 1 - others.length;
      const line = others.length === 0 ? 'Tell up to 3 co-pilots this code.' : room > 0 ? `${others.length + 1} pilots here. Room for ${room} more!` : 'Full crew: 4 pilots!';
      addText(this, cx, dy + 290, line, 26, others.length > 0 ? '#9BE27A' : '#E8DCCB');
    } else {
      addText(this, cx, dy + 150, `Game ${coop.code.split('').join(' ')}`, 26, '#B9AECB');
    }

    // A card for each seat: the host top-left, then the guests
    for (let seat = 0; seat < MAX_PILOTS; seat++) {
      const x = cx + (seat % 2 === 0 ? -176 : 176);
      const y = spread(m, seat < 2 ? 410 : 600);
      if (seat === coop.seat) this.pilotCard(x, y, seat, myPilotCard(), 'You', this.myState());
      else {
        const pilot = others.find((p) => p.seat === seat);
        if (pilot?.card) this.pilotCard(x, y, seat, pilot.card, seat === HOST_SEAT ? 'Host' : 'Co-pilot', this.stateOf(seat, pilot.ready, pilot.clash));
        else this.emptySeat(x, y, pilot ? 'Saying hi...' : coop.status === 'reconnecting' ? 'Reconnecting...' : 'Open seat');
      }
    }
    if (coop.versionClash) addText(this, cx, spread(m, 712), 'Different game versions: update first!', 24, '#FF9F8F');
    else if (this.note) addText(this, cx, spread(m, 712), this.note, 22, '#FF9F8F').setWordWrapWidth(680);

    if (coop.isHost) {
      const someone = others.some((p) => p.card && !p.clash);
      new Button(this, cx, spread(m, 800), 'Pick a mission', () => this.scene.start('Missions'), { width: 440, height: 96, size: 34, style: 'go' }).setEnabled(someone);
    } else {
      const host = coop.card(HOST_SEAT);
      const picking = coop.hostPicking ? `Looking at: ${getLevel(coop.hostPicking).name}` : '';
      addText(this, cx, spread(m, 760), host ? `Waiting for ${host.name} to pick a mission...` : '', 26, '#E8DCCB').setWordWrapWidth(680);
      if (picking) addText(this, cx, spread(m, 760) + 44, picking, 22, '#FFD277');
      new Button(this, cx, spread(m, 860), 'Hangar', () => this.scene.start('Hangar'), { width: 280, height: 70, size: 26 });
    }
    new Button(this, cx, pinBottom(m, 950), 'Leave', () => this.hangUp(), { width: 280, height: 70, size: 26, style: 'quiet' });
  }

  /** What our own card says under our name. */
  private myState(): { text: string; color: string } {
    if (coop.isHost) return { text: 'Picks missions', color: '#FFD277' };
    return timeIsUpNow() ? { text: 'All done today', color: '#7D7290' } : { text: 'Ready!', color: '#9BE27A' };
  }

  /** What another pilot's card says under their name. */
  private stateOf(seat: number, ready: boolean, clash: boolean): { text: string; color: string } {
    if (clash) return { text: 'Needs an update', color: '#FF9F8F' };
    if (seat === HOST_SEAT) return { text: 'Picks missions', color: '#FFD277' };
    return ready ? { text: 'Ready!', color: '#9BE27A' } : { text: 'Not ready yet', color: '#B9AECB' };
  }

  /** A pilot's picture, name, difficulty, ship, and ready or not. Their name is in their seat color (like the tag under their ship in a level). */
  private pilotCard(x: number, y: number, seat: number, pilot: PilotCard, who: string, state: { text: string; color: string }): void {
    box(this, x, y, 340, 180);
    fitImage(addArt(this, x - 118, y - 36, avatarPortrait(pilot.avatar)), 76);
    addText(this, x - 68, y - 62, who, 20, '#B9AECB').setOrigin(0, 0.5);
    addText(this, x - 68, y - 30, pilot.name, 28, seatColor(seat)).setOrigin(0, 0.5);
    addText(this, x - 68, y + 2, pilot.difficulty === 'ace' ? 'Ace' : 'Cadet', 20, '#E8DCCB').setOrigin(0, 0.5);
    addText(this, x - 150, y + 58, state.text, 22, state.color).setOrigin(0, 0.5);
    const parts = shipPartsFor(pilot.loadout, pilot.look, DIFFICULTY[pilot.difficulty].bonusShield);
    new ShipModel(this, x + 112, y + 42, parts, { depth: 10, scale: 0.6 });
  }

  /** A seat nobody is in (yet). */
  private emptySeat(x: number, y: number, text: string): void {
    box(this, x, y, 340, 180);
    addText(this, x, y, text, 24, '#7D7290');
  }

  // --- Actions -------------------------------------------------------------------

  private async host(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.note = '';
    this.draw();
    try {
      coop.begin(await hostCoop());
      this.view = 'together';
    } catch {
      this.note = "Couldn't start a game. Is the internet on?";
    }
    this.busy = false;
    if (this.scene.isActive()) this.draw();
  }

  private openJoin(): void {
    this.view = 'joining';
    this.note = '';
    this.code = '';
    this.draw();
  }

  private type(ch: string | null): void {
    this.setCode(ch === null ? this.code.slice(0, -1) : (this.code + ch).slice(0, 4));
  }

  private setCode(code: string): void {
    this.code = cleanRoomCode(code).slice(0, 4);
    this.note = '';
    this.draw();
  }

  private async join(): Promise<void> {
    if (this.busy || !isRoomCode(this.code)) return;
    this.busy = true;
    this.note = '';
    this.draw();
    try {
      coop.begin(await joinCoop(this.code));
      this.view = 'together';
      this.sayReady();
    } catch (err) {
      this.note = joinProblem(err);
      if (this.note.includes('Your game needs an update')) checkForUpdate(true); // fetch it now, so the title has the button
    }
    this.busy = false;
    if (this.scene.isActive()) this.draw();
  }

  private backToMenu(): void {
    this.view = 'menu';
    this.note = '';
    this.draw();
  }

  private hangUp(): void {
    coop.leave();
    this.view = 'menu';
    this.note = '';
    this.draw();
  }
}
