const fs = require("fs");
let main = fs.readFileSync("C:/Users/gmcc/OneDrive/文档/VideoManual/src/main.jsx", "utf-8");
main = main.replace(
  '<p style="margin-top:10px;">',
  '<p style={{marginTop: 10}}>'
);
fs.writeFileSync("C:/Users/gmcc/OneDrive/文档/VideoManual/src/main.jsx", main, "utf-8");
console.log("Fixed: style string -> object");
