import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertTriangle,
  BellRing,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Filter,
  Gauge,
  Home,
  Info,
  Play,
  Power,
  QrCode,
  ShieldAlert,
  Timer,
  Volume2,
  Wind,
  Wrench,
  User,
} from "lucide-react";
import QRCode from "qrcode";
import "./styles.css";

window.onerror = function(msg, url, line, col, err) {
  var root = document.getElementById("root");
  if (root) {
    root.innerHTML = "<div style=\"padding:40px;font-family:sans-serif;color:#c00;\"><h2>JS 错误</h2><pre style=\"background:#fff3cd;padding:16px;border-radius:8px;overflow:auto;\">" + (msg || "") + "\n行: " + line + ":" + col + "\n" + (err && err.stack || "") + "</pre></div>";
  }
};

import { chapters, guideCards, faultCodes, product } from "./data.js";


function App() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const [qr, setQr] = useState("");
  const active = chapters.find((chapter) => chapter.id === activeId);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);

  useEffect(() => {
    const target = window.location.href.split("#")[0] || "index.html";
    QRCode.toDataURL(target, {
      width: 420,
      margin: 1,
      color: { dark: "#14213d", light: "#ffffff" },
    }).then(setQr);
  }, []);

  return (
    React.createElement("main", null,
      React.createElement("section", { className: "cover", id: "cover" },
        React.createElement("div", { className: "cover-left" },
          React.createElement("div", { className: "cover-product", "aria-label": "制氧机产品图" },
            React.createElement(OxygenMachine, { mode: "hero" })
          ),
          React.createElement("div", { className: "cover-model-badge" }, product.models.join("/"))
        ),
        React.createElement("div", { className: "cover-center" },
          React.createElement("div", { className: "brand" }, product.brand),
          React.createElement("h1", null, product.name),
          React.createElement("p", { className: "cover-subtitle" }, "面向" + product.audience.join("和") + "，按步骤观看安全、安装、操作和维护保养"),
          React.createElement("div", { className: "cover-actions" },
            React.createElement("a", { href: "#chapters", className: "primary-action" }, React.createElement(Play, { size: 20 }), "开始观看"),
            React.createElement("a", { href: "#guide", className: "secondary-action" }, React.createElement(BookOpen, { size: 20 }), "图文速查")
          )
        ),
        React.createElement("div", { className: "cover-right" },
          React.createElement("div", { className: "qr-panel" },
            React.createElement("div", { className: "qr-title" }, React.createElement(QrCode, { size: 16 }), "扫码观看"),
            qr ? React.createElement("img", { src: qr, alt: "本地网页二维码" }) : React.createElement("div", { className: "qr-loading" }, "生成中"),
            React.createElement("p", null, "手机扫码即可观看视频说明书")
          )
        )
      ),
      React.createElement("section", { className: "intro" },
        React.createElement("div", { className: "intro-left" },
          React.createElement(Presenter, null)
        ),
        React.createElement("div", { className: "intro-right" },
          React.createElement("h2", null, "先安全，再操作"),
          React.createElement("p", { className: "intro-sub" }, "使用前请务必了解以下 4 项安全要点"),
          React.createElement("div", { className: "safety-strip" },
            React.createElement("span", { className: "safety-item" }, React.createElement(ShieldAlert, { size: 18 }), React.createElement("strong", null, "遵医嘱"), React.createElement("small", null, "流量和时间请遵医嘱")),
            React.createElement("span", { className: "safety-item" }, React.createElement(AlertTriangle, { size: 18 }), React.createElement("strong", null, "远离烟火"), React.createElement("small", null, "氧气助燃，禁止吸烟")),
            React.createElement("span", { className: "safety-item" }, React.createElement(Wind, { size: 18 }), React.createElement("strong", null, "通风 10cm"), React.createElement("small", null, "四周保持通风距离")),
            React.createElement("span", { className: "safety-item" }, React.createElement(Power, { size: 18 }), React.createElement("strong", null, "备用供氧"), React.createElement("small", null, "重症须配备用装置"))
          )
        )
      ),
      React.createElement("section", { className: "chapters", id: "chapters" },
        React.createElement("div", { className: "section-head" },
          React.createElement("h2", null, "视频目录"),
          React.createElement("p", null, "每段 30-60 秒，点击即可播放")
        ),
        React.createElement("div", { className: "chapter-layout" },
          React.createElement("nav", { className: "chapter-nav", "aria-label": "视频目录" },
            chapters.map((chapter) => {
              const Icon = chapter.icon;
              return React.createElement("button", {
                key: chapter.id,
                type: "button",
                className: chapter.id === activeId ? "chapter-tab active" : "chapter-tab",
                onClick: () => setActiveId(chapter.id)
              },
                React.createElement(Icon, { size: 20 }),
                React.createElement("span", null, chapter.title),
                React.createElement("small", null, chapter.duration)
              );
            })
          ),
          React.createElement(ChapterDetail, { chapter: active })
        )
      ),
      React.createElement("section", { className: "guide", id: "guide" },
        React.createElement("div", { className: "section-head" },
          React.createElement("h2", null, "图文速查"),
          React.createElement("p", null, "安全、保养、售后常见问题快速查看")
        ),
        React.createElement("div", { className: "guide-grid" },
          guideCards.map((card) => {
            const Icon = card.icon;
            return React.createElement("article", { className: "guide-card", key: card.title },
              React.createElement("div", { className: "guide-card-icon" }, React.createElement(Icon, { size: 22 })),
              React.createElement("div", { className: "guide-card-body" },
                React.createElement("h3", null, card.title),
                React.createElement("p", null, card.text)
              )
            );
          })
        )
      ),
      React.createElement("section", { className: "faults" },
        React.createElement("div", { className: "section-head" },
          React.createElement("h2", null, "故障代码"),
          React.createElement("p", null, "出现报警时先停机确认安全，无法恢复请联系售后")
        ),
        React.createElement("div", { className: "fault-table" },
          faultCodes.map(([code, name, action]) =>
            React.createElement("div", { className: "fault-row", key: code },
              React.createElement("strong", null, code),
              React.createElement("div", { className: "fault-info" },
                React.createElement("span", { className: "fault-name" }, name),
                React.createElement("p", null, action)
              )
            )
          )
        )
      ),
      React.createElement("section", { className: "phase0-note" },
        React.createElement("div", null,
          React.createElement("h2", null, "验证样机"),
          React.createElement("p", null, "本样机已跑通传统 PDF 说明书到手机网页、七段竖屏视频、SRT 字幕、中文旁白和二维码的最小闭环。当前产品画面为示意动画，后续可替换实拍素材和数字人口播。"),
          React.createElement("p", { style: { marginTop: 8 } }, React.createElement("a", { href: "review.html", style: { color: "#00a7b5", fontWeight: 700 } }, "打开审核台"), " — 确认抽取内容、分镜和安全提示")
        ),
        React.createElement("div", { className: "tool-fallbacks" },
          React.createElement("span", null, "设计平台不可用：本地 SVG/HTML 海报或国产设计平台替代"),
          React.createElement("span", null, "数字人平台不可用：剪映数字人、腾讯智影、硅基智能或卡通讲解员替代"),
          React.createElement("span", null, "动画渲染不可用：Canvas + FFmpeg 替代方案")
        )
      )
    )
  );
}

function ChapterDetail({ chapter }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      el.load();
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [chapter.id]);

  return (
    React.createElement("article", { className: "chapter-detail" },
      React.createElement("div", { className: "phone-frame" },
        React.createElement("div", { className: "phone-notch" }),
        React.createElement("video", {
          ref: videoRef,
          controls: true,
          playsInline: true,
          preload: "metadata",
          poster: chapter.poster,
          muted: true
        },
          React.createElement("source", { src: chapter.video, type: "video/mp4" }),
          React.createElement("source", { src: chapter.webm, type: "video/webm" }),
          React.createElement("track", { kind: "subtitles", src: chapter.srt, srcLang: "zh-CN", label: "中文字幕", default: true })
        )
      ),
      React.createElement("div", { className: "chapter-copy" },
        React.createElement("div", { className: "chapter-tags" },
          chapter.tags.map((tag) => React.createElement("span", { key: tag }, tag))
        ),
        React.createElement("h3", null, chapter.title),
        React.createElement("p", { className: "chapter-summary" }, chapter.summary),
        React.createElement("ol", { className: "chapter-steps" },
          chapter.steps.map((step, i) => React.createElement("li", { key: i }, step))
        ),
        React.createElement("div", { className: "chapter-notice" }, React.createElement(Info, { size: 16 }), chapter.notice)
      )
    )
  );
}

function Presenter() {
  return (
    React.createElement("div", { className: "presenter", "aria-label": "数字人讲解员" },
      React.createElement("div", { className: "presenter-frame" },
        React.createElement("div", { className: "presenter-screen" },
          React.createElement("div", { className: "presenter-avatar" },
            React.createElement("div", { className: "presenter-face" },
              React.createElement("span", { className: "p-eye left" }),
              React.createElement("span", { className: "p-eye right" }),
              React.createElement("span", { className: "p-nose" }),
              React.createElement("span", { className: "p-mouth" }),
              React.createElement("span", { className: "p-eyebrow left" }),
              React.createElement("span", { className: "p-eyebrow right" }),
              React.createElement("span", { className: "p-hair" })
            ),
            React.createElement("div", { className: "presenter-body" },
              React.createElement("span", { className: "p-collar" }),
              React.createElement("span", { className: "p-badge" }, "AI 讲解员")
            )
          )
        ),
        React.createElement("div", { className: "presenter-label" },
          React.createElement(User, { size: 14 }),
          React.createElement("span", null, "专业讲解员"),
          React.createElement("span", { className: "p-onair" }, "直播中")
        )
      ),
      React.createElement("div", { className: "speech-bubble" },
        React.createElement("div", { className: "speech-text" }, "您好！我是您的专属产品讲解员，让我们先了解 4 项重要的安全要点。")
      )
    )
  );
}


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
        }, this.state.error.message + "\n\n" + this.state.error.stack)
      );
    }
    return this.props.children;
  }
}

function OxygenMachine({ mode = "normal" }) {
  const classes = "machine" + (mode === "hero" ? " machine-hero" : "");
  return (
    React.createElement("div", { className: classes },
      React.createElement("div", { className: "machine-body" },
        React.createElement("div", { className: "machine-brand-top" }, "Panasonic"),
        React.createElement("div", { className: "machine-display" },
          React.createElement("div", { className: "display-bg" },
            React.createElement("span", { className: "screen-num" }, "01"),
            React.createElement("div", { className: "indicator-lights" },
              React.createElement("span", { className: "i-light green" }),
              React.createElement("span", { className: "i-light yellow" }),
              React.createElement("span", { className: "i-light red" })
            )
          )
        ),
        React.createElement("div", { className: "machine-controls" },
          React.createElement("button", { className: "ctrl-btn" }, "定时+"),
          React.createElement("button", { className: "ctrl-btn" }, "定时-"),
          React.createElement("button", { className: "ctrl-btn" }, "流量"),
          React.createElement("button", { className: "ctrl-btn" }, "语音"),
          React.createElement("button", { className: "ctrl-btn power-btn" }, "开关")
        ),
        React.createElement("div", { className: "machine-flow" },
          React.createElement(Gauge, { size: 22 }),
          React.createElement("span", null, "1-5 L/min")
        ),
        React.createElement("div", { className: "machine-vents" })
      ),
      React.createElement("div", { className: "machine-wheels" },
        React.createElement("span", { className: "wheel left" }),
        React.createElement("span", { className: "wheel right" })
      )
    )
  );
}

createRoot(document.getElementById("root")).render(React.createElement(ErrorBoundary, null, React.createElement(App)));
