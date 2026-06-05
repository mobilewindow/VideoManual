const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";

// ── 1. Update review.html ──────────────────────────────────────
let review = fs.readFileSync(base + "/public/review.html", "utf-8");

const chineseMappings = `
const 类型中文 = { safety: "安全提醒", procedure: "操作步骤", fault: "故障", maintenance: "维护保养", reference: "参考信息" };
const 风险中文 = { high: "高", medium: "中", low: "低" };
const 区块名称 = {
  "safety-core": "安全核心", "humidifier-installation": "湿化瓶安装", "oxygen-start": "开机吸氧",
  "alarm-lookup": "报警故障速查", "maintenance": "维护保养",
  "panel-overview": "操作面板", "timer-setting": "定时设置", "nebulizer-operation": "雾化操作", "shutdown-storage": "关机收纳"
};`;

review = review.replace(
  "const LS_KEY = 'videomanual_review_phase1';",
  "const LS_KEY = 'videomanual_review_phase1';" + chineseMappings
);

// Replace type badge
review = review.replace(
  '<span class="badge type">${b.type}</span>',
  '<span class="badge type">${类型中文[b.type] || b.type}</span>'
);

// Replace risk level badge
review = review.replace(
  '<span class="badge ${b.risk_level}">风险: ${b.risk_level.toUpperCase()}</span>',
  '<span class="badge ${b.risk_level}">风险: ${风险中文[b.risk_level] || b.risk_level}</span>'
);

// Replace block ID heading
review = review.replace(
  "<h3>${b.id}</h3>",
  "<h3>${区块名称[b.id] || b.id}</h3>"
);

// Remove text-transform uppercase from badge CSS
review = review.replace(
  "text-transform: uppercase;",
  ""
);

fs.writeFileSync(base + "/public/review.html", review, "utf-8");
console.log("1. review.html updated");

// ── 2. Update main.jsx ─────────────────────────────────────────
let main = fs.readFileSync(base + "/src/main.jsx", "utf-8");

main = main.replace("<h2>Phase 0 验证样机</h2>", "<h2>验证样机</h2>");
main = main.replace(
  "打开审核台</a> — 确认抽取内容、分镜和安全提示",
  "打开审核台</a> — 确认抽取内容、分镜和安全提示"
);
main = main.replace(
  "<span>Canva 不可用：本地 SVG/HTML 海报或国产设计平台替代</span>",
  "<span>设计平台不可用：本地 SVG/HTML 海报或国产设计平台替代</span>"
);
main = main.replace(
  "<span>HeyGen 不可用：剪映数字人、腾讯智影、硅基智能或卡通讲解员替代</span>",
  "<span>数字人平台不可用：剪映数字人、腾讯智影、硅基智能或卡通讲解员替代</span>"
);
main = main.replace(
  "<span>Remotion 插件不可用：npm Remotion、Canvas、FFmpeg 替代</span>",
  "<span>动画渲染不可用：Canvas + FFmpeg 替代方案</span>"
);

fs.writeFileSync(base + "/src/main.jsx", main, "utf-8");
console.log("2. main.jsx updated");

// ── 3. Update manual_extraction.json ───────────────────────────
let manual = JSON.parse(fs.readFileSync(base + "/phase0/manual_extraction.json", "utf-8"));

const typeNames = { safety: "安全提醒", procedure: "操作步骤", fault: "故障", maintenance: "维护保养", reference: "参考信息" };
const riskNames = { high: "高", medium: "中", low: "低" };

manual.content_blocks.forEach(b => {
  b.type_zh = typeNames[b.type] || b.type;
  b.risk_level_zh = riskNames[b.risk_level] || b.risk_level;
});

fs.writeFileSync(base + "/phase0/manual_extraction.json", JSON.stringify(manual, null, 2), "utf-8");
console.log("3. manual_extraction.json updated (added type_zh, risk_level_zh)");

console.log("All Chinese localization complete.");
