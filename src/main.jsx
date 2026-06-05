import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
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
  Wrench,
} from 'lucide-react';
import QRCode from 'qrcode';
import './styles.css';

window.onerror = function(msg, url, line, col, err) {
  var root = document.getElementById('root');
  if (root) {
    root.innerHTML = '<div style="padding:40px;font-family:sans-serif;color:#c00;"><h2>JS 错误</h2><pre style="background:#fff3cd;padding:16px;border-radius:8px;overflow:auto;">' + (msg || '') + '\n行: ' + line + ':' + col + '\n' + (err && err.stack || '') + '</pre></div>';
  }
};

import { chapters, guideCards, faultCodes, product } from './data.js';


function App() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const [qr, setQr] = useState('');
  const active = chapters.find((chapter) => chapter.id === activeId);

  useEffect(() => {
    // 平滑滚动
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);

  useEffect(() => {
    const target = window.location.href.split('#')[0] || 'index.html';
    QRCode.toDataURL(target, {
      width: 420,
      margin: 1,
      color: { dark: '#14213d', light: '#ffffff' },
    }).then(setQr);
  }, []);

  return (
    <main>
      <section className="cover" id="cover">
        <div className="cover-copy">
          <div className="brand">{product.brand} {product.name}</div>
          <h1>{product.models.join(" / ")} 视频说明书</h1>
          <p>面向{product.audience.join("和")}使用场景，按步骤观看安全、安装、操作和维护保养。</p>
          <div className="cover-actions">
            <a href="#chapters" className="primary-action"><Play size={20} />开始观看</a>
            <a href="#guide" className="secondary-action"><BookOpen size={20} />图文速查</a>
          </div>
        </div>
        <div className="cover-product" aria-label="制氧机示意图">
          <OxygenMachine mode="hero" />
        </div>
        <div className="qr-panel">
          <div className="qr-title"><QrCode size={18} />扫码观看</div>
          {qr ? <img src={qr} alt="本地网页二维码" /> : <div className="qr-loading">生成中</div>}
          <p>第一阶段为本地离线版；同网段手机可扫本机服务二维码，公网部署后替换为线上链接。</p>
          <a className="qr-download" href="assets/qr/phase0-local.png" download>下载二维码</a>
        </div>
      </section>

      <section className="intro">
        <Presenter />
        <div>
          <h2>先记住这 4 件事</h2>
          <div className="safety-strip">
            <span>遵医嘱</span>
            <span>远离烟火</span>
            <span>通风 10cm</span>
            <span>备用供氧</span>
          </div>
        </div>
      </section>

      <section className="chapters" id="chapters">
        <div className="section-head">
          <h2>视频目录</h2>
          <p>每段 30-60 秒，适合手机竖屏观看。</p>
        </div>
        <div className="chapter-layout">
          <nav className="chapter-nav" aria-label="视频目录">
            {chapters.map((chapter) => {
              const Icon = chapter.icon;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className={chapter.id === activeId ? 'chapter-tab active' : 'chapter-tab'}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <Icon size={22} />
                  <span>{chapter.title}</span>
                  <small>{chapter.duration}</small>
                  <ChevronRight size={18} />
                </button>
              );
            })}
          </nav>
          <ChapterDetail chapter={active} />
        </div>
      </section>

      <section className="guide" id="guide">
        <div className="section-head">
          <h2>图文速查</h2>
          <p>适合把普通注意事项、维护保养和故障处理做成老人也能快速看懂的卡片。</p>
        </div>
        <div className="guide-grid">
          {guideCards.map((card) => {
            const Icon = card.icon;
            return (
              <article className="guide-card" key={card.title}>
                <Icon size={30} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="faults">
        <div className="section-head">
          <h2>故障代码</h2>
          <p>出现报警时，先停机确认安全；无法恢复时联系售后。</p>
        </div>
        <div className="fault-table">
          {faultCodes.map(([code, name, action]) => (
            <div className="fault-row" key={code}>
              <strong>{code}</strong>
              <span>{name}</span>
              <p>{action}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="phase0-note">
        <div>
          <h2>验证样机</h2>
          <p>本样机已跑通传统 PDF 说明书到手机网页、三条竖屏视频、SRT 字幕、中文旁白和二维码的最小闭环。当前产品画面为示意动画，后续可替换实拍素材和数字人口播。</p>
          <p style={{marginTop: 10}}>🔍 <a href="review.html" style="color:#00a7b5;font-weight:700;">打开审核台</a> — 确认抽取内容、分镜和安全提示</p>
        </div>
        <div className="tool-fallbacks">
          <span>设计平台不可用：本地 SVG/HTML 海报或国产设计平台替代</span>
          <span>数字人平台不可用：剪映数字人、腾讯智影、硅基智能或卡通讲解员替代</span>
          <span>动画渲染不可用：Canvas + FFmpeg 替代方案</span>
        </div>
      </section>
    </main>
  );
}

function ChapterDetail({ chapter }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (el) el.load();
  }, [chapter.id]);

  return (
    <article className="chapter-detail">
      <div className="phone-frame">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster={chapter.poster}
        >
          <source src={chapter.video} type="video/mp4" />
          <source src={chapter.webm} type="video/webm" />
          <track kind="subtitles" src={chapter.srt} srcLang="zh-CN" label="中文字幕" default />
        </video>
      </div>
      <div className="chapter-copy">
        <div className="tag-row">
          {chapter.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <h3>{chapter.title}</h3>
        <p>{chapter.summary}</p>
        <ol>
          {chapter.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <div className="chapter-notice"><Info size={18} />{chapter.notice}</div>
      </div>
    </article>
  );
}

function Presenter() {
  return (
    <div className="presenter" aria-label="卡通护理讲解员">
      <div className="presenter-head">
        <span className="hair" />
        <span className="eye left" />
        <span className="eye right" />
        <span className="smile" />
      </div>
      <div className="presenter-body">
        <span className="badge">讲解员</span>
        <span className="hand" />
      </div>
      <div className="speech">先安全，再操作</div>
    </div>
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

function OxygenMachine({ mode = 'normal' }) {
  const classes = `machine ${mode === 'hero' ? 'machine-hero' : ''}`;
  return (
    <div className={classes}>
      <div className="machine-top">
        <span>Panasonic</span>
      </div>
      <div className="display">
        <span className="screen">01</span>
        <span className="light green" />
        <span className="light yellow" />
        <span className="light red" />
        <span className="light white" />
      </div>
      <div className="buttons">
        <button>定时+</button>
        <button>定时-</button>
        <button>流量</button>
        <button>语音</button>
        <button>开关</button>
      </div>
      <div className="flow">
        <Gauge size={36} />
        <span>1-5 L/min</span>
      </div>
      <div className="vents" />
      <div className="caster left" />
      <div className="caster right" />
    </div>
  );
}

createRoot(document.getElementById('root')).render(React.createElement(ErrorBoundary, null, React.createElement(App)));
