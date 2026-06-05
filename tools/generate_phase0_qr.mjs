import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'assets', 'qr');
const phase0Dir = path.join(root, 'phase0');

function getLanIp() {
  const nets = os.networkInterfaces();
  for (const items of Object.values(nets)) {
    for (const item of items || []) {
      if (item.family === 'IPv4' && !item.internal && !item.address.startsWith('169.254.')) {
        return item.address;
      }
    }
  }
  return '127.0.0.1';
}

const port = process.env.PHASE0_PORT || '4176';
const host = process.env.PHASE0_HOST || getLanIp();
const url = process.env.PHASE0_URL || `http://${host}:${port}/`;

await fs.mkdir(outDir, { recursive: true });
await fs.mkdir(phase0Dir, { recursive: true });

const svg = await QRCode.toString(url, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 1,
  width: 1024,
  color: { dark: '#14213d', light: '#ffffff' },
});

const png = await QRCode.toBuffer(url, {
  type: 'png',
  errorCorrectionLevel: 'H',
  margin: 1,
  width: 1024,
  color: { dark: '#14213d', light: '#ffffff' },
});

await fs.writeFile(path.join(outDir, 'phase0-local.svg'), svg, 'utf8');
await fs.writeFile(path.join(outDir, 'phase0-local.png'), png);
await fs.writeFile(path.join(phase0Dir, 'qr_target.txt'), `${url}\n`, 'utf8');

console.log(url);
