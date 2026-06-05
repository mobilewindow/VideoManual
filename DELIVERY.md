# 松下制氧机 ZY-5EW / ZY-3EW 视频说明书原型

第一阶段交付内容：

- 本地离线网页：`index.html`
- Phase 0 结构化产物：`phase0/manual_extraction.json`、`phase0/storyboard.json`、`phase0/content_plan.md`、`phase0/acceptance_report.md`
- 三条手机竖屏 MP4 样片：`public/assets/videos/`
- 三条中文普通话旁白音频：已合成进 MP4，源 WAV 在 `public/assets/audio/`
- 三条 WebM 备份样片：`public/assets/videos/`
- 三条字幕文件：`public/assets/subtitles/`
- 三张竖屏海报：`public/assets/posters/`
- 动画渲染页：`public/renderer.html`
- 视频生成脚本：`tools/render-videos.mjs`、`tools/render-mp4-from-frames.mjs`
- 配音合成脚本：`tools/generate-narration.ps1`
- 二维码生成脚本：`tools/generate_phase0_qr.mjs`
- 验证脚本：`tools/verify_phase0.mjs`

样片列表：

| 文件 | 主题 | 时长 |
| --- | --- | --- |
| `01-humidifier.mp4` | 安装湿化瓶 | 约 45 秒 |
| `02-oxygen-start.mp4` | 开机吸氧 | 约 50 秒 |
| `03-alarm.mp4` | 报警故障速查 | 约 40 秒 |

说明：

- 当前产品画面为说明书级示意动画，正式版可替换为实拍素材。
- 当前旁白使用 Windows 中文 TTS 女声 `Microsoft Huihui Desktop` 生成，正式版可替换为真人配音或数字人平台音频。
- 二维码第一阶段指向本地网页入口；部署公网后替换为线上 URL 即可。
- 旁白文本已体现在 `.srt` 字幕文件中，可作为后续数字人配音稿。
- Canva / HeyGen / Remotion 插件若不可用，Phase 0 使用本地 SVG/HTML、Windows TTS、Canvas/FFmpeg 完成；Phase 1 可替换为国产设计平台、剪映数字人、腾讯智影、硅基智能、可灵/即梦等工具。

本地预览：

```powershell
npm run serve
```

重新生成 MP4：

```powershell
npm run render:mp4
```

重新生成并合成旁白：

```powershell
pwsh -ExecutionPolicy Bypass -File tools\generate-narration.ps1
```

生成 Phase 0 数据包、二维码和验证报告：

```powershell
npm run phase0:qr
npm run phase0:verify
```
