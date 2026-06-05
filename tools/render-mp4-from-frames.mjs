import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { chromium } from 'playwright';
import ffmpeg from '@ffmpeg-installer/ffmpeg';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const videoDir = path.join(publicDir, 'assets', 'videos');
const frameRoot = path.join(root, '.render-frames');
const renderPage = `file:///${path.join(publicDir, 'renderer.html').replaceAll('\\', '/')}`;
const fps = 12;

const clips = {
  humidifier: { duration: 45, file: '01-humidifier.mp4' },
  oxygen: { duration: 50, file: '02-oxygen-start.mp4' },
  alarm: { duration: 40, file: '03-alarm.mp4' },
};

const requested = process.argv.slice(2);
const ids = requested.length ? requested : Object.keys(clips);

async function cleanDir(dir) {
  await fs.rm(dir, { recursive: true, force: true });
  await fs.mkdir(dir, { recursive: true });
}

function decodeDataUrl(dataUrl) {
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

await fs.mkdir(videoDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(renderPage);

for (const id of ids) {
  const clip = clips[id];
  if (!clip) throw new Error(`Unknown clip: ${id}`);
  const frameDir = path.join(frameRoot, id);
  await cleanDir(frameDir);
  const total = Math.round(clip.duration * fps);
  console.log(`Rendering ${id}: ${total} frames`);
  for (let frame = 0; frame < total; frame += 1) {
    const t = frame / fps;
    const dataUrl = await page.evaluate(({ clipId, time }) => window.drawClipFrame(clipId, time), { clipId: id, time: t });
    await fs.writeFile(path.join(frameDir, `frame_${String(frame + 1).padStart(5, '0')}.jpg`), decodeDataUrl(dataUrl));
    if ((frame + 1) % 100 === 0) console.log(`${id}: ${frame + 1}/${total}`);
  }
  const output = path.join(videoDir, clip.file);
  console.log(`Encoding ${output}`);
  await execFileAsync(ffmpeg.path, [
    '-y',
    '-framerate', String(fps),
    '-i', path.join(frameDir, 'frame_%05d.jpg'),
    '-vf', 'scale=720:1280,format=yuv420p',
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-crf', '27',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    output,
  ], { maxBuffer: 1024 * 1024 * 16 });
}

await browser.close();
console.log('MP4 rendering complete.');
