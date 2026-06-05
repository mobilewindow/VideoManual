import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import ffmpeg from '@ffmpeg-installer/ffmpeg';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clips = [
  ['01-humidifier', 45],
  ['02-oxygen-start', 50],
  ['03-alarm', 40],
];

async function probe(file) {
  const { stderr } = await execFileAsync(ffmpeg.path, ['-i', file], { maxBuffer: 1024 * 1024 * 8 }).catch((err) => {
    if (err.stderr) return { stderr: err.stderr };
    throw err;
  });
  const duration = stderr.match(/Duration:\s*([0-9:.]+)/)?.[1] || 'unknown';
  const hasVideo = /Video:/.test(stderr);
  const hasAudio = /Audio:/.test(stderr);
  const resolution = stderr.match(/Video:.*?,\s*(\d+x\d+)/)?.[1] || 'unknown';
  return { duration, hasVideo, hasAudio, resolution };
}

const rows = [];
for (const [id, expected] of clips) {
  const video = path.join(root, 'public', 'assets', 'videos', `${id}.mp4`);
  const subtitle = path.join(root, 'public', 'assets', 'subtitles', `${id}.srt`);
  const audio = path.join(root, 'public', 'assets', 'audio', `${id}.wav`);
  const info = await probe(video);
  rows.push({
    id,
    expectedSeconds: expected,
    mp4: path.relative(root, video).replaceAll('\\', '/'),
    subtitleExists: !!(await fs.stat(subtitle).catch(() => null)),
    audioSourceExists: !!(await fs.stat(audio).catch(() => null)),
    ...info,
  });
}

const qrTarget = await fs.readFile(path.join(root, 'phase0', 'qr_target.txt'), 'utf8').catch(() => '').then((s) => s.trim());
const report = {
  generatedAt: new Date().toISOString(),
  qrTarget,
  clips: rows,
  acceptance: {
    allVideosHaveAudio: rows.every((row) => row.hasAudio),
    allVideosHaveVideo: rows.every((row) => row.hasVideo),
    allSubtitlesExist: rows.every((row) => row.subtitleExists),
    mobileResolution: rows.every((row) => row.resolution === '720x1280'),
  },
};

await fs.writeFile(path.join(root, 'phase0', 'verification_report.json'), JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));
