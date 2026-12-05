/**
 * PLAY TOGETHER: the co-op lobby.
 *
 * One pilot taps "Host a game" and gets a 4-letter code. The other taps
 * "Join a game" and types it. Then the host picks a mission on the map and
 * both iPads launch together. Friends only: nobody can find you without
 * your code, and there's no chat.
 *
 * Screens: menu → hosting (show the code) or joining (type the code) →
 * together (both pilots shown; the guest waits here between missions).
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { DIFFICULTY } from '../data/difficulty';
import { getLevel } from '../data/registry';
import { hostCoop, joinCoop, joinProblem } from '../game/coop/connect';
import { coop, myPilotCard } from '../game/coop/coopSession';
import type { PilotCard } from '../game/coop/protocol';
import { music } from '../game/music';
import { ShipModel } from '../game/ShipModel';
import { shipPartsFor } from '../game/shipParts';
import { ROOM_CODE_ALPHABET, cleanRoomCode, isRoomCode } from '../net/roomCode';
import { addText, box, Button } from '../ui/widgets';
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
    this.view = coop.active ? 'together' : 'menu';
    this.stops = [
      coop.onStatus((status) => this.statusChanged(status)),
      coop.on((msg) => {
        if (msg.type === 'start' && !coop.isHost) {
          this.scene.start('Level', { levelId: msg.levelId, startAt: msg.startAt, coop: { world: msg.world } });
        } else if (msg.type === 'picking') {
          this.draw();
        }
      }),
    ];
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (coop.active && !coop.isHost) coop.send({ type: 'ready', ready: false });
      for (const stop of this.stops) stop();
      this.stops = [];
    });
    this.sayReady();
    coop.refreshHello(); // in case we bought parts since last time
    this.draw();
  }

  /** The guest tells the host "I'm here, you can launch". */
  private sayReady(): void {
    if (coop.active && !coop.isHost) coop.send({ type: 'ready', ready: true });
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
    if (status === 'connected') this.sayReady();
    this.draw();
  }

  // --- Drawing -------------------------------------------------------------------

  private draw(): void {
    this.children.removeAll(true);
    drawMenuBackground(this, false);
    addText(this, GAME_W / 2, 70, 'Play together', 54, '#FFD277');
    if (this.view === 'menu') this.drawMenu();
    else if (this.view === 'joining') this.drawJoining();
    else this.drawTogether();
  }

  private drawMenu(): void {
    const cx = GAME_W / 2;
    addText(this, cx, 130, 'Fly a mission with a co-pilot on another iPad.', 22, '#E8DCCB');
    if (this.note) addText(this, cx, 200, this.note, 24, '#FF9F8F').setWordWrapWidth(660);
    new Button(this, cx, 330, this.busy ? 'Starting...' : 'Host a game', () => this.host(), { width: 440, height: 100, size: 36, style: 'go' }).setEnabled(!this.busy);
    addText(this, cx, 410, 'You get a code to tell your co-pilot.', 22, '#B9AECB');
    new Button(this, cx, 540, 'Join a game', () => this.openJoin(), { width: 440, height: 100, size: 36 });
    addText(this, cx, 620, 'Your co-pilot hosts and tells you the code.', 22, '#B9AECB');
    addText(this, cx, 760, 'Both iPads need the internet.\nOnly someone with your code can join.', 22, '#7D7290');
    new Button(this, cx, 930, 'Back', () => this.scene.start('Missions'), { width: 280, height: 80, size: 28, style: 'quiet' });
  }

  private drawJoining(): void {
    const cx = GAME_W / 2;
    addText(this, cx, 130, "Type your co-pilot's code.", 24, '#E8DCCB');
    box(this, cx, 230, 360, 110);
    const shown = this.code.padEnd(4, '·').split('').join(' ');
    addText(this, cx, 230, shown, 64, this.code ? '#FFFFFF' : '#5A4E72');
    if (this.note) addText(this, cx, 318, this.note, 22, '#FF9F8F').setWordWrapWidth(680);

    const perRow = 9;
    const keyW = 72;
    const keyH = 72;
    [...ROOM_CODE_ALPHABET].forEach((ch, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = cx + (col - (perRow - 1) / 2) * (keyW + 6);
      const y = 420 + row * (keyH + 10);
      new Button(this, x, y, ch, () => this.type(ch), { width: keyW, height: keyH, size: 30 });
    });
    const y = 420 + Math.ceil(ROOM_CODE_ALPHABET.length / perRow) * (keyH + 10) + 10;
    new Button(this, cx - 120, y, 'Erase', () => this.type(null), { width: 200, height: 70, size: 26, style: 'danger' });
    new Button(this, cx + 120, y, 'Clear', () => this.setCode(''), { width: 200, height: 70, size: 26, style: 'quiet' });

    new Button(this, cx - 170, 930, 'Back', () => this.backToMenu(), { width: 280, height: 80, size: 28, style: 'quiet' });
    new Button(this, cx + 170, 930, this.busy ? 'Joining...' : 'Join', () => this.join(), { width: 280, height: 80, size: 30, style: 'go' }).setEnabled(
      isRoomCode(this.code) && !this.busy,
    );
  }

  private drawTogether(): void {
    const cx = GAME_W / 2;
    const partner = coop.partner;
    if (coop.isHost) {
      addText(this, cx, 140, 'Your code', 24, '#B9AECB');
      box(this, cx, 210, 360, 100);
      addText(this, cx, 210, coop.code.split('').join(' '), 62, '#FFFFFF');
      addText(this, cx, 290, partner ? `${partner.name} joined!` : 'Tell your co-pilot this code.', 26, partner ? '#9BE27A' : '#E8DCCB');
    } else {
      addText(this, cx, 150, `Game ${coop.code.split('').join(' ')}`, 26, '#B9AECB');
    }

    this.pilotCard(cx - 175, 470, myPilotCard(), 'You');
    if (partner) this.pilotCard(cx + 175, 470, partner, coop.isHost ? 'Co-pilot' : 'Host');
    else {
      box(this, cx + 175, 470, 320, 300);
      addText(this, cx + 175, 470, coop.status === 'reconnecting' ? 'Reconnecting...' : 'Waiting for\nyour co-pilot...', 26, '#7D7290');
    }
    if (coop.versionClash) addText(this, cx, 660, 'Your games are different versions.\nUpdate both iPads first!', 24, '#FF9F8F');

    if (coop.isHost) {
      new Button(this, cx, 760, 'Pick a mission', () => this.scene.start('Missions'), { width: 440, height: 96, size: 34, style: 'go' }).setEnabled(
        !!partner && !coop.versionClash,
      );
    } else {
      const picking = coop.hostPicking ? `Looking at: ${getLevel(coop.hostPicking).name}` : '';
      addText(this, cx, 720, partner ? `Waiting for ${partner.name} to pick a mission...` : '', 26, '#E8DCCB').setWordWrapWidth(680);
      if (picking) addText(this, cx, 770, picking, 22, '#FFD277');
      new Button(this, cx, 850, 'Hangar', () => this.scene.start('Hangar'), { width: 280, height: 70, size: 26 });
    }
    new Button(this, cx, 950, 'Leave', () => this.hangUp(), { width: 280, height: 70, size: 26, style: 'quiet' });
  }

  /** A pilot's name, difficulty and ship. */
  private pilotCard(x: number, y: number, pilot: PilotCard, who: string): void {
    box(this, x, y, 320, 300);
    addText(this, x, y - 120, who, 20, '#B9AECB');
    addText(this, x, y - 86, pilot.name, 32, '#FFD277');
    addText(this, x, y - 50, pilot.difficulty === 'ace' ? 'Ace' : 'Cadet', 20, '#E8DCCB');
    const parts = shipPartsFor(pilot.loadout, pilot.look, DIFFICULTY[pilot.difficulty].bonusShield);
    new ShipModel(this, x, y + 50, parts, { depth: 10, scale: 1.1 });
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
