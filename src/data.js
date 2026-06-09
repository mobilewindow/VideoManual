import storyboard from "../phase0/storyboard.json";
import manual from "../phase0/manual_extraction.json";
import {
  Monitor,
  PowerOff,
  Timer,
  Wind,
  BellRing,
  Droplets,
  Play,
  Power,
  ShieldAlert,
  Home,
  AlertTriangle,
  Filter,
  Wrench,
} from "lucide-react";

// ── Icon & tag mappings ──────────────────────────────────────────
const ICON_MAP = {
"01-humidifier": Droplets,
"02-oxygen-start": Power,
"03-alarm": BellRing,
"04-panel-overview": Monitor,
"05-timer": Timer,
"06-nebulizer": Wind,
"07-shutdown": PowerOff,
};

const TAG_MAP = {
"01-humidifier": ["准备工作", "每天换水", "必须装好"],
"02-oxygen-start": ["接电源", "调流量", "遵医嘱"],
"03-alarm": ["绿灯正常", "黄灯警告", "红灯故障"],
"04-panel-overview": ["正面面板", "显示屏", "按键说明"],
"05-timer": ["定时加减", "最长120分钟", "自动停机"],
"06-nebulizer": ["雾化组件", "加药液", "雾化档位"],
"07-shutdown": ["关机顺序", "拔插头", "收纳存放"],
};

// ── Product ───────────────────────────────────────────────────────
export const product = manual.product;

// ── Chapters (from storyboard) ────────────────────────────────────
export const chapters = storyboard.clips.map((clip) => {
  const narration = clip.narration || [];
  return {
    id: clip.id,
    title: clip.title,
    duration: `约${clip.duration_seconds}秒`,
    icon: ICON_MAP[clip.id] || Play,
    video: clip.video.replace("public/", ""),
    webm: clip.video.replace("public/", "").replace(".mp4", ".webm"),
    poster: `assets/posters/${clip.id}.png`,
    srt: clip.subtitle.replace("public/", ""),
    tags: TAG_MAP[clip.id] || [],
    summary: narration[0] || "",
    steps: narration.length > 1 ? narration.slice(0, -1) : narration,
    notice: narration.length > 1 ? narration[narration.length - 1] : "",
  };
});

// ── Guide cards (from manual extraction) ──────────────────────────
function findBlock(id) {
  return manual.content_blocks.find((b) => b.id === id);
}

function buildGuideCards() {
  const cards = [];
  const safety = findBlock("safety-core");
  const maint = findBlock("maintenance");

  if (safety) {
    cards.push(
      { icon: ShieldAlert, title: "安全提醒", text: safety.facts[0] },
      { icon: Home, title: "摆放距离", text: safety.facts[4] },
      { icon: AlertTriangle, title: "远离烟火", text: safety.facts[3] }
    );
  }
  if (maint) {
    cards.push(
      { icon: Filter, title: "滤网保养", text: `${maint.facts[2]}；${maint.facts[3]}` },
      { icon: Droplets, title: "湿化瓶卫生", text: maint.facts[4] },
      { icon: Wrench, title: "售后处理", text: "按说明仍不能排除故障时，请联系 Panasonic 客户服务中心：4008-811-315。" }
    );
  }
  return cards;
}

export const guideCards = buildGuideCards();

// ── Fault codes ───────────────────────────────────────────────────
export const faultCodes = [
  ["E1", "压缩机故障报警", "立即联系供应商或经销商。"],
  ["E2", "低氧流量报警", "检查管路堵塞或扭结，仍报警请联系售后。"],
  ["E3", "低氧浓度故障报警", "关闭电源重新打开，仍存在请联系售后。"],
  ["E4", "传感器通讯故障", "立即联系供应商或经销商。"],
];



