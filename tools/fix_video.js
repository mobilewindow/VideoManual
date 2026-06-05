const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";
let main = fs.readFileSync(base + "/src/main.jsx", "utf-8");

// 1. Remove the broken videoReady state declaration
main = main.replace(
  "  const videoRef = useRef(null);\r\n  const [videoReady, setVideoReady] = useState(false);",
  "  const videoRef = useRef(null);"
);

// 2. Remove the loading overlay JSX (multi-line pattern)
main = main.replace(
  /        \{!videoReady && \(\r\n    <div className="video-loading">\r\n      <div className="loading-spinner" \/>\r\n      <span>[^<]+<\/span>\r\n    <\/div>\r\n  \)\}\r\n          /,
  "        "
);

// 3. Restore clean video useEffect
main = main.replace(
  "  useEffect(() => {\r\n    videoRef.current?.load();\r\n  }, [chapter.id]);",
  "  useEffect(() => {\r\n    const el = videoRef.current;\r\n    if (el) el.load();\r\n  }, [chapter.id]);"
);

fs.writeFileSync(base + "/src/main.jsx", main, "utf-8");

// Verify
const check = fs.readFileSync(base + "/src/main.jsx", "utf-8");
console.log("videoReady refs:", (check.match(/videoReady/g) || []).length);
console.log("Lines:", check.split("\n").length);
console.log("Done: videoReady state and overlay removed.");
