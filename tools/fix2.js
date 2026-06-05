const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";
let main = fs.readFileSync(base + "/src/main.jsx", "utf-8");

// Normalize line endings first
main = main.replace(/\r\n/g, "\n");

// Remove the broken useState for videoReady
main = main.replace(
  "  const videoRef = useRef(null);\n  const [videoReady, setVideoReady] = useState(false);",
  "  const videoRef = useRef(null);"
);

// Remove the loading overlay block
main = main.replace(
  /        \{!videoReady && \(\n    <div className="video-loading">\n      <div className="loading-spinner" \/>\n      <span>[^\n]*<\/span>\n    <\/div>\n  \)\}\n          /,
  "        "
);

fs.writeFileSync(base + "/src/main.jsx", main, "utf-8");

const check = fs.readFileSync(base + "/src/main.jsx", "utf-8");
const refs = (check.match(/videoReady/g) || []).length;
console.log("videoReady refs:", refs);
console.log("Lines:", check.split("\n").length);
