# 松下制氧机 ZY-5EW / ZY-3EW 视频说明书

## Phase 0（已完成）
- 本地离线网页、3 条 MP4 样片、TTS 旁白、SRT 字幕、二维码

## Phase 1（已完成 — 2026-06-05）
- 数据驱动化：`src/data.js` 从 storyboard.json / manual_extraction.json 自动生成页面数据
- 审核台：`public/review.html` 三面板审核工具（内容块/分镜/安全审查）
- Remotion 视频引擎：`src/remotion/` 7 段合成，React 动画渲染（替代 SVG+FFmpeg）
- 扩展 4 段视频模板：认识操作面板、定时设置、雾化操作、关机收纳
- 7 张 Remotion 渲染高质量 PNG 海报 + SVG 矢量版
- **Phase 1 补充（2026-06-09）**：所有 7 段 Remotion MP4 确认带 AAC 音轨，补齐 01-07 WebM 回退文件
- Git 仓库已初始化，本地提交完成

## 待完成

### GitHub 推送（需 VPN）
连 VPN 后执行：
```
git push -u origin master
```
（仓库 `mobilewindow/VideoManual` 已存在，GH 已登录认证）

### 数字人讲解视频（国内平台，无需 VPN）
详见 [tools/digital-human-guide.md](tools/digital-human-guide.md)。
推荐 **剪映专业版**（https://www.capcut.cn）→ 图文成片 → 数字人播报。
7 段提示词已写好，逐段粘贴生成即可（文件名 `-digital.mp4`）。
备选：**来画**（https://www.laihua.com）→ Web 端数字人短视频。

## 可用命令
| 命令 | 用途 |
|------|------|
| `npm run serve` | 本地预览主页面 |
| `npm run build` | 构建生产版本 |
| `npm run remotion:studio` | Remotion Studio 预览 |
| `npm run remotion:render:all` | 渲染全部 7 段视频 |
| `npm run phase0:verify` | Phase 0 验证 |
