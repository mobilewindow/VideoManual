import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const assetsDir = path.join(publicDir, 'assets');
const videoDir = path.join(assetsDir, 'videos');
const subtitleDir = path.join(assetsDir, 'subtitles');
const posterDir = path.join(assetsDir, 'posters');
const renderPage = `file:///${path.join(publicDir, 'renderer.html').replaceAll('\\', '/')}`;

const allClips = [
  {
    id: 'humidifier',
    video: '01-humidifier.webm',
    poster: '01-humidifier.svg',
    srt: '01-humidifier.srt',
    captions: [
      [0, 5, '打开主机后部湿化瓶舱盖，取出湿化瓶。'],
      [5, 13, '旋开湿化瓶盖，加入纯净水，水位不要超过最高水位线。'],
      [13, 25, '将湿化瓶盖拧紧，装回湿化瓶舱室。'],
      [25, 36, '无论瓶内是否加水，使用时都必须安装湿化瓶。'],
      [36, 45, '本片为说明书级示意动画，具体以实物为准。'],
    ],
  },
  {
    id: 'oxygen',
    video: '02-oxygen-start.webm',
    poster: '02-oxygen-start.svg',
    srt: '02-oxygen-start.srt',
    captions: [
      [0, 6, '接入电源，确认插头和插座接触牢固。'],
      [6, 14, '打开后部总电源，再按前面板制氧开关。'],
      [14, 26, '连接鼻氧管，确认管路没有折瘪或堵塞。'],
      [26, 39, '按流量键调节流量，吸氧时间和流量请遵医嘱。'],
      [39, 50, '初始开机约三十分钟后，氧浓度进入更稳定状态。'],
    ],
  },
  {
    id: 'alarm',
    video: '03-alarm.webm',
    poster: '03-alarm.svg',
    srt: '03-alarm.srt',
    captions: [
      [0, 6, '绿灯表示系统完好，设备正常运行。'],
      [6, 14, '黄灯表示氧浓度低警告，可先关机重启观察。'],
      [14, 26, '红灯闪烁或显示 E1、E2、E3、E4 时，请先停机确认安全。'],
      [26, 34, 'E1 压缩机，E2 低氧流量，E3 低氧浓度，E4 通讯故障。'],
      [34, 40, '无法恢复时，请联系 Panasonic 客服或专业维修人员。'],
    ],
  },
];
const requested = process.argv.slice(2);
const clips = requested.length
  ? allClips.filter((clip) => requested.includes(clip.id))
  : allClips;

function srtTime(seconds) {
  const ms = Math.round((seconds % 1) * 1000);
  const total = Math.floor(seconds);
  const s = total % 60;
  const m = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function toSrt(captions) {
  return captions
    .map(([start, end, text], index) => `${index + 1}\n${srtTime(start)} --> ${srtTime(end)}\n${text}\n`)
    .join('\n');
}

function posterSvg(title, subtitle, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#e7fbfb"/>
      <stop offset=".62" stop-color="#f8fbff"/>
      <stop offset="1" stop-color="#f0e3d2"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="28" stdDeviation="28" flood-color="#14213d" flood-opacity=".24"/>
    </filter>
  </defs>
  <rect width="1080" height="1920" fill="url(#bg)"/>
  <rect y="1380" width="1080" height="540" fill="#d8c0a8"/>
  <rect x="70" y="74" width="350" height="58" rx="29" fill="rgba(255,255,255,.82)"/>
  <text x="245" y="112" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="24" font-weight="900" fill="#123b64">松下制氧机视频说明书</text>
  <text x="70" y="230" font-family="Microsoft YaHei, sans-serif" font-size="80" font-weight="900" fill="#14213d">${title}</text>
  <text x="74" y="328" font-family="Microsoft YaHei, sans-serif" font-size="38" font-weight="700" fill="#526074">${subtitle}</text>
  <g filter="url(#shadow)">
    <rect x="324" y="590" width="432" height="816" rx="42" fill="#edf4f8" stroke="#fff" stroke-width="8"/>
    <text x="540" y="672" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="900" fill="#123b64">Panasonic</text>
    <rect x="396" y="748" width="288" height="145" rx="18" fill="#172033"/>
    <text x="440" y="825" font-family="Arial, sans-serif" font-size="62" font-weight="900" fill="#8cf6ff">01</text>
    <circle cx="638" cy="798" r="12" fill="#31d158"/><circle cx="638" cy="832" r="12" fill="#ffd166"/><circle cx="638" cy="866" r="12" fill="#ef476f"/>
    <rect x="408" y="934" width="118" height="50" rx="12" fill="#fff"/><rect x="554" y="934" width="118" height="50" rx="12" fill="#fff"/>
    <rect x="408" y="1008" width="118" height="50" rx="12" fill="#fff"/><rect x="554" y="1008" width="118" height="50" rx="12" fill="#fff"/>
    <rect x="446" y="1082" width="188" height="54" rx="13" fill="#00a7b5"/>
    <rect x="408" y="1256" width="264" height="96" rx="14" fill="#7a8a9c" opacity=".35"/>
  </g>
  <rect x="112" y="1534" width="856" height="150" rx="24" fill="${accent}"/>
  <text x="540" y="1596" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="42" font-weight="900" fill="#fff">点击播放 30-60 秒竖屏样片</text>
  <text x="540" y="1652" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="28" font-weight="700" fill="#fff">说明书级示意动画，具体以实物为准</text>
</svg>`;
}

await fs.mkdir(videoDir, { recursive: true });
await fs.mkdir(subtitleDir, { recursive: true });
await fs.mkdir(posterDir, { recursive: true });

const posters = {
  humidifier: ['安装湿化瓶', '加水不超过最高水位线，装回必须到位', '#00a7b5'],
  oxygen: ['开机吸氧', '接电源、开总电源、连接鼻氧管', '#0077b6'],
  alarm: ['报警故障速查', '看灯色、看代码，先停机确认安全', '#ef476f'],
};

for (const clip of clips) {
  await fs.writeFile(path.join(subtitleDir, clip.srt), toSrt(clip.captions), 'utf8');
  await fs.writeFile(path.join(posterDir, clip.poster), posterSvg(...posters[clip.id]), 'utf8');
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(renderPage);
for (const clip of clips) {
  console.log(`Recording ${clip.id}...`);
  const dataUrl = await page.evaluate((id) => window.recordClip(id), clip.id);
  const base64 = dataUrl.split(',')[1];
  await fs.writeFile(path.join(videoDir, clip.video), Buffer.from(base64, 'base64'));
}
await browser.close();

console.log('Done. Videos, posters, and subtitles generated in public/assets.');
