import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Sequence } from "remotion";

const THEMES = {
  blue:    { bg: "#0b3d5f", bg2: "#0077b6", accent: "#00b4d8", text: "#caf0f8", light: "#e0f7fa" },
  green:   { bg: "#0a3d2e", bg2: "#1b5e20", accent: "#4caf50", text: "#c8e6c9", light: "#e8f5e9" },
  orange:  { bg: "#5c2a00", bg2: "#e65100", accent: "#ff9800", text: "#ffe0b2", light: "#fff3e0" },
  teal:    { bg: "#003d4d", bg2: "#00838f", accent: "#00bcd4", text: "#b2ebf2", light: "#e0f7fa" },
  purple:  { bg: "#2a0845", bg2: "#6a1b9a", accent: "#ab47bc", text: "#e1bee7", light: "#f3e5f5" },
  slate:   { bg: "#1a2332", bg2: "#37474f", accent: "#78909c", text: "#cfd8dc", light: "#eceff1" },
  red:     { bg: "#4a0010", bg2: "#8b1a1a", accent: "#ef5350", text: "#ffcdd2", light: "#ffebee" },
};
const THEME_LIST = ["blue", "green", "orange", "red", "teal", "purple", "slate"];

function Avatar({ theme, frame }) {
  const breathe = Math.sin(frame * 0.05) * 3;
  const blink = Math.sin(frame * 0.15) > 0.92 ? 0 : 1;
  const tilt = Math.sin(frame * 0.03) * 1.5;
  return (
    <div style={{ width: 200, height: 240, position: "relative", transform: `translateY(${breathe}px) rotate(${tilt}deg)`, marginTop: 20 }}>
      <div style={{ width: 140, height: 140, borderRadius: "50%", background: `linear-gradient(135deg, ${theme.accent}, ${theme.bg2})`, margin: "0 auto", position: "relative", boxShadow: `0 8px 32px ${theme.accent}44` }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, paddingTop: 48 }}>
          <div style={{ width: 18, height: blink > 0.5 ? 18 : 3, borderRadius: "50%", background: "#fff" }} />
          <div style={{ width: 18, height: blink > 0.5 ? 18 : 3, borderRadius: "50%", background: "#fff" }} />
        </div>
        <div style={{ width: 40, height: 8 + Math.abs(Math.sin(frame * 0.2)) * 6, borderRadius: "0 0 20px 20px", background: "#fff", margin: "14px auto 0", opacity: 0.7 }} />
        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: -36 }}>
          <div style={{ width: 22, height: 4, borderRadius: 2, background: "#fff", opacity: 0.6 }} />
          <div style={{ width: 22, height: 4, borderRadius: 2, background: "#fff", opacity: 0.6 }} />
        </div>
      </div>
      <div style={{ width: 160, height: 80, borderRadius: "20px 20px 0 0", background: `linear-gradient(180deg, ${theme.bg2}, ${theme.bg})`, margin: "-6px auto 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: theme.light, fontSize: 13, fontWeight: 600, letterSpacing: 1 }}>AI 讲解员</span>
      </div>
    </div>
  );
}

function TitleOverlay({ title, theme, frame }) {
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const scale = spring({ frame, fps: 30, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", opacity, transform: `scale(${scale})`, zIndex: 15 }}>
      <h1 style={{ color: "#fff", fontSize: 52, fontWeight: 900, letterSpacing: 3, textShadow: `0 4px 24px ${theme.accent}66`, margin: 0, padding: "0 24px" }}>{title}</h1>
      <div style={{ width: 60, height: 4, background: theme.accent, margin: "12px auto 0", borderRadius: 2 }} />
    </div>
  );
}

export const DigitalHumanVideo = ({ title, narration, durationSeconds, themeIndex }) => {
  const frame = useCurrentFrame();
  const fps = 30;
  const theme = THEMES[THEME_LIST[themeIndex % THEME_LIST.length]];
  const totalFrames = durationSeconds * fps;
  const steps = narration.slice(0, -1);
  const stepCount = steps.length;
  const stepFrames = stepCount > 0 ? Math.floor((totalFrames - 90) / stepCount) : 90;
  const noticeText = narration[narration.length - 1] || "";
  const progress = interpolate(frame, [0, totalFrames], [0, 100], { extrapolateRight: "clamp" });
  const currentStepIdx = Math.min(Math.floor(Math.max(0, frame - 60) / stepFrames), narration.length - 1);
  const currentText = narration[Math.min(currentStepIdx, narration.length - 1)];
  const showStepNum = currentStepIdx < stepCount;
  const stepNumAnim = spring({ frame: frame - (60 + currentStepIdx * stepFrames), fps, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(170deg, ${theme.bg}, ${theme.bg2})` }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "rgba(0,0,0,0.3)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", zIndex: 10 }}>
        <span style={{ color: "#fff", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>Panasonic 制氧机</span>
        <span style={{ color: theme.accent, fontSize: 14, fontWeight: 800, padding: "4px 14px", border: `2px solid ${theme.accent}`, borderRadius: 999 }}>视频说明书</span>
      </div>
      <div style={{ position: "absolute", top: 80, left: 0, height: 3, width: `${progress}%`, background: theme.accent, zIndex: 10 }} />
      <Sequence from={0} durationInFrames={60}>
        <TitleOverlay title={title} theme={theme} frame={frame} />
      </Sequence>
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 5 }}>
        <Avatar theme={theme} frame={frame} />
      </div>
      {showStepNum && (
        <div style={{ position: "absolute", top: 440, left: "50%", transform: `translateX(-50%) scale(${stepNumAnim})`, background: theme.accent, color: "#fff", width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, zIndex: 10, boxShadow: `0 4px 16px ${theme.accent}66` }}>
          {currentStepIdx + 1}/{stepCount}
        </div>
      )}
      <div style={{ position: "absolute", bottom: 120, left: 28, right: 28, background: "rgba(0,0,0,0.75)", borderRadius: 14, padding: "22px 28px", backdropFilter: "blur(12px)", border: `1px solid ${theme.accent}44`, zIndex: 10 }}>
        <p style={{ color: theme.light, fontSize: 30, fontWeight: 700, lineHeight: 1.5, margin: 0, textAlign: "center" }}>{currentText}</p>
      </div>
      <Sequence from={totalFrames - 60} durationInFrames={60}>
        <div style={{ position: "absolute", top: 400, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "8px 20px", backdropFilter: "blur(4px)", zIndex: 15 }}>
          <span style={{ color: theme.accent, fontSize: 14, fontWeight: 600 }}>{"\u2139"} {noticeText}</span>
        </div>
      </Sequence>
      <div style={{ position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center", zIndex: 5 }}>
        <span style={{ color: theme.text, fontSize: 13, opacity: 0.6 }}>Panasonic ZY-5EW / ZY-3EW {"\u00B7"} 视频说明书</span>
      </div>
    </AbsoluteFill>
  );
};
