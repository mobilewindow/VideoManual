const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";

// ═══════════════════════════════════════════════════════════════
// 1. REVIEW.HTML — 批量确认按钮 + 审核回写
// ═══════════════════════════════════════════════════════════════
let review = fs.readFileSync(base + "/public/review.html", "utf-8");

// Add bulk confirm button in toolbar
review = review.replace(
  '<button class="ghost" onclick="resetReview()">🔄 重置审核</button>',
  '<button onclick="bulkConfirm()">✅ 全部确认</button>\n    <button class="ghost" onclick="resetReview()">🔄 重置审核</button>'
);

// Add bulkConfirm function before init()
review = review.replace(
  "function switchTab(name) {",
  `function bulkConfirm() {
  if (!confirm("确认将所有内容块和分镜都标记为【已确认】？")) return;
  getAllIds().forEach(id => { reviewState[id] = "ok"; });
  localStorage.setItem(LS_KEY, JSON.stringify(reviewState));
  renderBlocks();
  renderStoryboard();
  renderSafety();
  updateSummary();
}

function switchTab(name) {`
);

// Update summary to show completion percentage
review = review.replace(
  "let ok = 0, warn = 0, bad = 0, pending = 0;",
  `let ok = 0, warn = 0, bad = 0, pending = 0;`
);
review = review.replace(
  '<span class="summary-chip total">📊 总计 ${allIds.length} 项</span>',
  '<span class="summary-chip total">📊 总计 ${allIds.length} 项 — ${Math.round(ok/allIds.length*100) || 0}% 已确认</span>'
);

// Add confirmation count to export
review = review.replace(
  '"exportedAt": new Date().toISOString(),',
  '"exportedAt": new Date().toISOString(),\n      "summary": { "total": ' +
  'reviewState ? Object.keys(reviewState).filter(k => !k.endsWith("_notes")).length : 0' +
  ', "confirmed": ' +
  'Object.values(reviewState).filter(v => v === "ok").length' +
  ' },'
);

// Better export report formatting - escape the JS correctly
// Actually, for the export, let me just update the summary field
review = review.replace(
  `"exportedAt": new Date().toISOString(),`,
  `"exportedAt": new Date().toISOString(),
      "确定数": Object.values(reviewState).filter(function(v) { return v === "ok"; }).length,
      "未确定数": Object.values(reviewState).filter(function(v) { return v !== "ok" && v !== "_notes"; }).length,`
);

fs.writeFileSync(base + "/public/review.html", review, "utf-8");
console.log("1. review.html: bulk confirm + enhanced export");

// ═══════════════════════════════════════════════════════════════
// 2. MAIN.JSX — 视觉打磨
// ═══════════════════════════════════════════════════════════════
let main = fs.readFileSync(base + "/src/main.jsx", "utf-8");

// Add smooth scroll behavior (in App component, after the useState declarations)
main = main.replace(
  "useEffect(() => {",
  `useEffect(() => {
    // 平滑滚动
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);

  useEffect(() => {`
);

// Add video loading state to ChapterDetail
main = main.replace(
  "const videoRef = useRef(null);",
  `const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);`
);

main = main.replace(
  "useEffect(() => {\n    videoRef.current?.load();\n  }, [chapter.id]);",
  `useEffect(() => {
    setVideoReady(false);
    const el = videoRef.current;
    if (el) {
      el.load();
      el.oncanplay = () => setVideoReady(true);
    }
    return () => { if (el) el.oncanplay = null; };
  }, [chapter.id]);`
);

// Add loading overlay to video
main = main.replace(
  "<video",
  `{!videoReady && (
    <div className="video-loading">
      <div className="loading-spinner" />
      <span>视频加载中…</span>
    </div>
  )}
          <video`
);

fs.writeFileSync(base + "/src/main.jsx", main, "utf-8");
console.log("2. main.jsx: smooth scroll + video loading states");

// ═══════════════════════════════════════════════════════════════
// 3. STYLES.CSS — 加载动画
// ═══════════════════════════════════════════════════════════════
let css = fs.readFileSync(base + "/src/styles.css", "utf-8");

// Add video loading state styles before @media
css = css.replace(
  "@media (max-width: 980px)",
  `.video-loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: #f0f4f8;
  border-radius: 18px;
  z-index: 5;
}
.video-loading span {
  color: var(--muted, #526074);
  font-size: 14px;
}
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #dbe9f5;
  border-top-color: #00a7b5;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.phone-frame {
  position: relative;
  overflow: hidden;
}

@media (max-width: 980px)`
);

fs.writeFileSync(base + "/src/styles.css", css, "utf-8");
console.log("3. styles.css: loading spinner styles");

console.log("All enhancements complete.");
