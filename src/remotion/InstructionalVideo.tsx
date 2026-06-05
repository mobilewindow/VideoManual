import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Sequence } from "remotion";

// ── Shared color themes ──────────────────────────────────────────
const THEMES = {
  blue:    { bg: ["#0b3d5f", "#0077b6"], accent: "#00b4d8", text: "#caf0f8" },
  green:   { bg: ["#0a3d2e", "#1b5e20"], accent: "#4caf50", text: "#c8e6c9" },
  orange:  { bg: ["#5c2a00", "#e65100"], accent: "#ff9800", text: "#ffe0b2" },
  red:     { bg: ["#5c0a1e", "#c62828"], accent: "#ef5350", text: "#ffcdd2" },
  teal:    { bg: ["#003d4d", "#00838f"], accent: "#00bcd4", text: "#b2ebf2" },
  purple:  { bg: ["#2a0845", "#6a1b9a"], accent: "#ab47bc", text: "#e1bee7" },
  slate:   { bg: ["#1a2332", "#37474f"], accent: "#78909c", text: "#cfd8dc" },
};

const THEME_LIST = ["blue", "green", "orange", "red", "teal", "purple", "slate"];

// ── Background ────────────────────────────────────────────────────
function Background({ theme, frame }: { theme: typeof THEMES.blue; frame: number }) {
  const drift = Math.sin(frame * 0.02) * 8;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${160 + drift}deg, ${theme.bg[0]}, ${theme.bg[1]})`,
      }}
    />
  );
}

// ── Animated header bar ───────────────────────────────────────────
function HeaderBar({ theme }: { theme: typeof THEMES.blue }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 120,
        background: "rgba(0,0,0,0.25)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        borderBottom: `3px solid ${theme.accent}`,
      }}
    >
      <span style={{ color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
        Panasonic 制氧机
      </span>
      <span
        style={{
          marginLeft: "auto",
          color: theme.accent,
          fontSize: 18,
          fontWeight: 800,
          padding: "4px 16px",
          border: `2px solid ${theme.accent}`,
          borderRadius: 999,
        }}
      >
        视频说明书
      </span>
    </div>
  );
}

// ── Title animation ───────────────────────────────────────────────
function Title({ text, theme, frame, startFrame = 0 }: {
  text: string; theme: typeof THEMES.blue; frame: number; startFrame?: number;
}) {
  const localFrame = frame - startFrame;
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 12 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <h1
        style={{
          color: "#fff",
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: 4,
          textShadow: `0 4px 20px ${theme.accent}66`,
          margin: 0,
          padding: "0 24px",
        }}
      >
        {text}
      </h1>
      <div
        style={{
          width: 80,
          height: 4,
          background: theme.accent,
          margin: "16px auto 0",
          borderRadius: 2,
        }}
      />
    </div>
  );
}

// ── Step card ─────────────────────────────────────────────────────
function StepCard({
  text, index, total, theme, frame, startFrame,
}: {
  text: string; index: number; total: number; theme: typeof THEMES.blue;
  frame: number; startFrame: number;
}) {
  const localFrame = frame - startFrame;
  const opacity = interpolate(localFrame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const slideX = interpolate(localFrame, [0, 10], [60, 0], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${slideX}px)`,
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        padding: "0 36px",
        marginBottom: 20,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: theme.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          color: "#fff",
          fontSize: 26,
          fontWeight: 900,
        }}
      >
        {index + 1}
      </div>
      <div
        style={{
          flex: 1,
          background: "rgba(255,255,255,0.12)",
          borderRadius: 12,
          padding: "18px 24px",
          backdropFilter: "blur(4px)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <p
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: 700,
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

// ── Bottom subtitle ───────────────────────────────────────────────
function SubtitleBar({ text, theme }: { text: string; theme: typeof THEMES.blue }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: 30,
        right: 30,
        background: "rgba(0,0,0,0.7)",
        borderRadius: 12,
        padding: "16px 28px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          color: theme.text,
          fontSize: 26,
          fontWeight: 700,
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {text}
      </p>
    </div>
  );
}

// ── Notice badge ──────────────────────────────────────────────────
function NoticeBadge({ text, theme }: { text: string; theme: typeof THEMES.blue }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        right: 30,
        background: "rgba(0,0,0,0.5)",
        borderRadius: 8,
        padding: "6px 16px",
        backdropFilter: "blur(4px)",
      }}
    >
      <span style={{ color: theme.accent, fontSize: 14, fontWeight: 600 }}>ℹ {text}</span>
    </div>
  );
}

// ── Main InstructionalVideo component ────────────────────────────
export interface VideoData {
  title: string;
  narration: string[];
  visualBeats: string[];
  durationSeconds: number;
  themeIndex: number;
}

export const InstructionalVideo: React.FC<VideoData> = ({
  title, narration, visualBeats, durationSeconds, themeIndex,
}) => {
  const frame = useCurrentFrame();
  const fps = 30;
  const theme = THEMES[THEME_LIST[themeIndex % THEME_LIST.length]];
  const stepsCount = narration.filter((_, i) => i < narration.length - 1).length;
  const stepsDuration = (durationSeconds * fps) - 60;
  const stepFrameDuration = stepsCount > 0 ? Math.floor(stepsDuration / stepsCount) : 90;
  const noticeText = narration[narration.length - 1] || "";

  return (
    <AbsoluteFill>
      <Background theme={theme} frame={frame} />
      <HeaderBar theme={theme} />

      {/* Title: frames 0-75 */}
      <Sequence from={0} durationInFrames={75}>
        <Title text={title} theme={theme} frame={frame} />
      </Sequence>

      {/* Steps: sequentially */}
      {narration.slice(0, -1).map((line, i) => (
        <Sequence key={i} from={75 + i * stepFrameDuration} durationInFrames={stepFrameDuration}>
          <StepCard
            text={line}
            index={i}
            total={stepsCount}
            theme={theme}
            frame={frame}
            startFrame={75 + i * stepFrameDuration}
          />
        </Sequence>
      ))}

      {/* Notice */}
      <Sequence from={75 + stepsCount * stepFrameDuration} durationInFrames={60}>
        <NoticeBadge text={noticeText} theme={theme} />
      </Sequence>

      {/* Always-on subtitle shows current step */}
      {(() => {
        const stepIdx = Math.min(
          Math.floor(Math.max(0, frame - 75) / stepFrameDuration),
          narration.length - 1
        );
        const currentText = narration[Math.min(stepIdx, narration.length - 1)];
        return <SubtitleBar text={currentText} theme={theme} />;
      })()}
    </AbsoluteFill>
  );
};
