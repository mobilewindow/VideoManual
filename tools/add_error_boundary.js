const fs = require("fs");
const base = "C:/Users/gmcc/OneDrive/文档/VideoManual";
let main = fs.readFileSync(base + "/src/main.jsx", "utf-8");

// Add error boundary component
const errorBoundary = `
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return React.createElement("div", {
        style: { padding: 40, fontFamily: "sans-serif", color: "#c00" }
      },
        React.createElement("h2", null, "页面出错了"),
        React.createElement("pre", {
          style: { background: "#fff3cd", padding: 16, borderRadius: 8, overflow: "auto", maxHeight: 400 }
        }, this.state.error.message + "\\n\\n" + this.state.error.stack)
      );
    }
    return this.props.children;
  }
}
`;

// Insert error boundary before createRoot
main = main.replace(
  "createRoot(document.getElementById('root')).render(<App />);",
  "createRoot(document.getElementById('root')).render(React.createElement(ErrorBoundary, null, React.createElement(App)));"
);

// Insert the class definition before the last line, after OxygenMachine
main = main.replace(
  "function OxygenMachine",
  errorBoundary + "\nfunction OxygenMachine"
);

// Also add a window.onerror handler
main = main.replace(
  "import './styles.css';",
  `import './styles.css';

window.onerror = function(msg, url, line, col, err) {
  var root = document.getElementById('root');
  if (root) {
    root.innerHTML = '<div style="padding:40px;font-family:sans-serif;color:#c00;"><h2>JS 错误</h2><pre style="background:#fff3cd;padding:16px;border-radius:8px;overflow:auto;">' + (msg || '') + '\\n行: ' + line + ':' + col + '\\n' + (err && err.stack || '') + '</pre></div>';
  }
};`
);

fs.writeFileSync(base + "/src/main.jsx", main, "utf-8");
console.log("Added ErrorBoundary + window.onerror");
