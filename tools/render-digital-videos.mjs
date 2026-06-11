// Render all 6 digital human videos (02-07) via Remotion + merge audio with FFmpeg
import { execSync } from "child_process";
import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const storyboard = JSON.parse(readFileSync(resolve(root, "phase0/storyboard.json"), "utf-8"));
const ffmpeg = resolve(root, "node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe");
const outDir = resolve(root, "public/assets/videos");
const audioDir = resolve(root, "public/assets/audio");

const clips = storyboard.clips.slice(1); // Skip 01 (already has real digital video)

for (let i = 0; i < clips.length; i++) {
  const clip = clips[i];
  const compId = `digital-${clip.id}`;
  const outFile = `${clip.id}-digital`;
  const tmpVideo = resolve(outDir, `${outFile}-tmp.mp4`);
  const finalVideo = resolve(outDir, `${outFile}.mp4`);
  const audioFile = resolve(audioDir, `${clip.id}.wav`);

  console.log(`\n=== Rendering ${compId} (${i + 1}/${clips.length}) ===`);

  // Step 1: Render video via Remotion
  try {
    execSync(
      `npx remotion render ${compId} "${tmpVideo}" --concurrency=4`,
      { cwd: root, stdio: "inherit", timeout: 600000 }
    );
  } catch (e) {
    console.error(`Failed to render ${compId}:`, e.message);
    continue;
  }

  // Step 2: Merge audio with FFmpeg
  if (existsSync(audioFile) && existsSync(tmpVideo)) {
    console.log(`Merging audio for ${compId}...`);
    try {
      execSync(
        `"${ffmpeg}" -y -i "${tmpVideo}" -i "${audioFile}" -filter_complex "[1:a]apad[a]" -map "0:v:0" -map "[a]" -t ${clip.duration_seconds} -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k -movflags +faststart "${finalVideo}"`,
        { cwd: root, stdio: "inherit", timeout: 120000 }
      );
      // Remove temp file
      execSync(`del "${tmpVideo}"`, { cwd: root });
      console.log(`Done: ${outFile}.mp4`);
    } catch (e) {
      console.error(`FFmpeg failed for ${compId}:`, e.message);
    }
  } else {
    console.log(`Skipping audio merge (missing audio or video file)`);
  }
}

console.log("\n=== All digital human videos rendered! ===");
