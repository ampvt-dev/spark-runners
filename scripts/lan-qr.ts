/**
 * Prints the address (and a QR code) for testing on the iPad over Wi-Fi.
 *
 * 1. Start the game with `npm run dev`.
 * 2. Run `npm run ipad` and point the iPad's camera at the QR code.
 * The iPad must be on the same Wi-Fi as this computer.
 *
 * Optional: `npm run ipad -- qr.png` also saves the QR code as a picture.
 */
import QRCode from 'qrcode';
import { networkInterfaces } from 'node:os';

const addresses = Object.values(networkInterfaces())
  .flat()
  .filter((n) => n && n.family === 'IPv4' && !n.internal)
  .map((n) => n!.address);

if (addresses.length === 0) {
  console.log('No Wi-Fi network found. Is this computer connected?');
  process.exit(1);
}

const url = `http://${addresses[0]}:5173/`;
console.log(await QRCode.toString(url, { type: 'terminal', small: true }));
console.log(`Open on the iPad: ${url}`);

const saveTo = process.argv[2];
if (saveTo) {
  await QRCode.toFile(saveTo, url, { width: 480, margin: 2 });
  console.log(`QR code saved to ${saveTo}`);
}
