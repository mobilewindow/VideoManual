import json
from datetime import datetime
from pathlib import Path

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
PDF = Path(r"C:\Users\gmcc\OneDrive\Desktop\视频说明书\制氧机ZY-5EW_3EW（3L5L通用）.pdf")
OUT = ROOT / "phase0"


def page_text(reader, page_no):
    text = reader.pages[page_no - 1].extract_text() or ""
    return text.replace("\u0000", "").strip()


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def main():
    OUT.mkdir(exist_ok=True)
    reader = PdfReader(str(PDF))
    page_count = len(reader.pages)

    manual = {
        "schema": "ManualJSON.phase0.v1",
        "source_pdf": str(PDF),
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "product": {
            "brand": "Panasonic",
            "name": "小型医用制氧机",
            "models": ["ZY-5EW", "ZY-3EW"],
            "manual_pages": page_count,
            "audience": ["普通家庭用户", "老人", "护理人员"],
        },
        "document_outline": [
            {"section": "安全概要", "pages": [3, 4, 5], "output_type": "video_opening + safety_cards"},
            {"section": "产品名称、型号及技术指标", "pages": [6], "output_type": "reference_card"},
            {"section": "产品结构、适用范围、禁忌症", "pages": [7, 8], "output_type": "interactive_image + video"},
            {"section": "安装和使用", "pages": [9, 10, 11, 12, 13, 14], "output_type": "short_videos"},
            {"section": "维护和保养", "pages": [15, 16, 17], "output_type": "maintenance_cards"},
            {"section": "报警信号", "pages": [18, 19], "output_type": "fault_cards + short_video"},
            {"section": "常见故障排除方法", "pages": [24], "output_type": "fault_lookup_table"},
            {"section": "装箱清单", "pages": [27], "output_type": "reference_card"},
        ],
        "content_blocks": [
            {
                "id": "safety-core",
                "type": "safety",
                "source_pages": [3, 4, 21],
                "risk_level": "high",
                "facts": [
                    "急需用氧者及重症病人必须配置备用供氧装置。",
                    "本设备适用于氧气补充，不作为生命支持或生命延续设备。",
                    "吸氧时间及流量调节大小请遵医嘱。",
                    "氧气是助燃气体，使用时禁止吸烟并远离明火。",
                    "制氧机四周应保持通风，距墙壁、家具等类似物 10 cm 以上。",
                ],
                "phase0_output": "网页安全卡片，后续可扩展为开场提醒视频。",
            },
            {
                "id": "humidifier-installation",
                "type": "procedure",
                "source_pages": [9, 10],
                "risk_level": "medium",
                "facts": [
                    "打开主机后部湿化瓶舱盖，取出湿化瓶。",
                    "打开湿化瓶盖，加入纯净水至最高水位线以下。",
                    "将湿化瓶装回湿化瓶舱室。",
                    "使用时必须安装湿化瓶，无论瓶内有水与否。",
                ],
                "phase0_output": "01-humidifier.mp4 + 01-humidifier.srt",
            },
            {
                "id": "oxygen-start",
                "type": "procedure",
                "source_pages": [10, 11, 12],
                "risk_level": "high",
                "facts": [
                    "接入电源。",
                    "打开总电源开关。",
                    "按前面板制氧开关开机制氧。",
                    "调节氧气流量，吸氧时间及流量请遵医嘱。",
                    "连接鼻氧管开始吸氧，管路不能堵塞或扭结。",
                    "初始开机约 30 分钟后氧浓度达到稳定值。",
                ],
                "phase0_output": "02-oxygen-start.mp4 + 02-oxygen-start.srt",
            },
            {
                "id": "alarm-lookup",
                "type": "fault",
                "source_pages": [18, 19, 24],
                "risk_level": "high",
                "facts": [
                    "绿色指示灯表示系统完好，氧浓度正常。",
                    "黄色指示灯表示氧浓度低警告。",
                    "红色指示灯表示断电、低氧流量、低氧浓度、压缩机或通讯故障等报警。",
                    "E1 表示压缩机故障报警。",
                    "E2 表示低氧流量报警。",
                    "E3 表示低氧浓度故障报警。",
                    "E4 表示传感器通讯故障。",
                ],
                "phase0_output": "03-alarm.mp4 + 03-alarm.srt + 网页故障速查表",
            },
            {
                "id": "maintenance",
                "type": "maintenance",
                "source_pages": [15, 16, 17],
                "risk_level": "medium",
                "facts": [
                    "维护保养前应首先切断电源。",
                    "机壳外部每月至少擦拭清洁一次。",
                    "过滤网脏了应及时清洗并干透后安装。",
                    "过滤毛毡不可清洗，建议 100 小时更换一次。",
                    "湿化瓶中的水应每天更换，每周清洗一次。",
                ],
                "phase0_output": "网页图文保养卡片。",
            },
        ],
        "page_text_samples": {
            "page_2_toc": page_text(reader, 2)[:1200],
            "page_10_humidifier": page_text(reader, 10)[:1200],
            "page_11_oxygen": page_text(reader, 11)[:1200],
            "page_18_alarm": page_text(reader, 18)[:1200],
            "page_24_faults": page_text(reader, 24)[:1200],
        },
    }

    storyboard = {
        "schema": "StoryboardJSON.phase0.v1",
        "product": manual["product"],
        "render_policy": {
            "video_format": "MP4 H.264 + AAC",
            "mobile_ratio": "9:16",
            "resolution": "720x1280",
            "style": "说明书级示意动画 + 大字幕 + 箭头高亮",
            "accuracy_policy": "产品外观和操作部件以说明书结构图为依据，正式版替换实拍素材。",
        },
        "clips": [
            {
                "id": "01-humidifier",
                "title": "安装湿化瓶",
                "duration_seconds": 45,
                "source_pages": [9, 10],
                "video": "public/assets/videos/01-humidifier.mp4",
                "subtitle": "public/assets/subtitles/01-humidifier.srt",
                "audio_source": "public/assets/audio/01-humidifier.wav",
                "narration": [
                    "打开主机后部湿化瓶舱盖，取出湿化瓶。",
                    "旋开湿化瓶盖，加入纯净水，水位不要超过最高水位线。",
                    "将湿化瓶盖拧紧，装回湿化瓶舱室。",
                    "无论瓶内是否加水，使用时都必须安装湿化瓶。",
                    "本片为说明书级示意动画，具体以实物为准。",
                ],
                "visual_beats": [
                    "后部湿化瓶舱盖高亮",
                    "湿化瓶取出并显示最高水位线",
                    "纯净水注入动画",
                    "湿化瓶装回并显示必须安装提示",
                ],
            },
            {
                "id": "02-oxygen-start",
                "title": "开机吸氧",
                "duration_seconds": 50,
                "source_pages": [10, 11, 12],
                "video": "public/assets/videos/02-oxygen-start.mp4",
                "subtitle": "public/assets/subtitles/02-oxygen-start.srt",
                "audio_source": "public/assets/audio/02-oxygen-start.wav",
                "narration": [
                    "接入电源，确认插头和插座接触牢固。",
                    "打开后部总电源，再按前面板制氧开关。",
                    "连接鼻氧管，确认管路没有折瘪或堵塞。",
                    "按流量键调节流量，吸氧时间和流量请遵医嘱。",
                    "初始开机约三十分钟后，氧浓度进入更稳定状态。",
                ],
                "visual_beats": [
                    "接入 220V 电源提示",
                    "后部总电源与前面板开关键高亮",
                    "鼻氧管路径示意",
                    "流量键和遵医嘱提示",
                    "30 分钟稳定提示卡片",
                ],
            },
            {
                "id": "03-alarm",
                "title": "报警故障速查",
                "duration_seconds": 40,
                "source_pages": [18, 19, 24],
                "video": "public/assets/videos/03-alarm.mp4",
                "subtitle": "public/assets/subtitles/03-alarm.srt",
                "audio_source": "public/assets/audio/03-alarm.wav",
                "narration": [
                    "绿灯表示系统完好，设备正常运行。",
                    "黄灯表示氧浓度低警告，可先关机重启观察。",
                    "红灯闪烁或显示 E 一、E 二、E 三、E 四时，请先停机确认安全。",
                    "E 一表示压缩机故障，E 二表示低氧流量，E 三表示低氧浓度，E 四表示通讯故障。",
                    "无法恢复时，请联系 Panasonic 客服或专业维修人员。",
                ],
                "visual_beats": [
                    "绿黄红指示灯状态卡",
                    "E1/E2/E3/E4 代码轮播",
                    "停机确认安全提示",
                    "联系售后提示",
                ],
            },
        ],
    }

    content_plan = """# Phase 0 内容计划

## 目标

用制氧机 ZY-5EW / ZY-3EW 传统 PDF 说明书跑通最小闭环：PDF 解析、内容选择、三条短视频、字幕、配音、移动端网页、二维码、本地预览。

## 本阶段已实现

- 从说明书中抽取目录、安全、安装、吸氧、报警、维护、故障等关键内容。
- 选择最适合做视频的三段：安装湿化瓶、开机吸氧、报警故障速查。
- 将维护、安全、故障、售后等内容放入图文卡和速查表。
- 生成三条 9:16 MP4 样片，带中文普通话旁白和 SRT 字幕。
- 生成手机网页，包含封面、二维码、视频目录、图文速查、故障代码。

## 人工确认点

- 当前产品画面为说明书级示意动画，后续正式版应替换实拍产品素材。
- 医疗/安全类文字只做压缩和转述，不改变原说明书含义。
- 正式发布前需要由产品、售后或法规人员确认故障和安全提示。
"""

    acceptance = """# Phase 0 验收清单

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| PDF 输入 | 已完成 | 来源为制氧机 ZY-5EW / ZY-3EW 说明书 PDF。 |
| 结构化解析 | 已完成 | 输出 `manual_extraction.json`，保留章节、页码、关键事实和样本文本。 |
| 分镜脚本 | 已完成 | 输出 `storyboard.json`，三条视频均含来源页码、旁白、画面节奏。 |
| MP4 视频 | 已完成 | 三条 720x1280 竖屏 MP4，H.264 视频 + AAC 音频。 |
| SRT 字幕 | 已完成 | 每条视频对应一份中文字幕。 |
| 普通话旁白 | 已完成 | 使用 Windows 中文 TTS 女声生成，正式版可替换真人配音。 |
| 移动端网页 | 已完成 | React/Vite 静态网页，含目录、视频、图文卡、故障速查。 |
| 二维码 | 已完成 | 网页内动态二维码 + 可打印二维码文件。 |
| 手机播放 | 待最终验证 | 构建后用本地服务和 Playwright 检查视频元数据。 |

## 后续 Phase 1 建议

1. 做一个审核台，让用户确认抽取内容、分镜和安全提示。
2. 增加产品实拍素材上传和替换功能。
3. 将当前硬编码内容迁移为由 ManualJSON / StoryboardJSON 驱动。
4. 增加更多视频模板：认识面板、雾化操作、定时设置、关机收纳。
"""

    write_json(OUT / "manual_extraction.json", manual)
    write_json(OUT / "storyboard.json", storyboard)
    (OUT / "content_plan.md").write_text(content_plan, encoding="utf-8")
    (OUT / "acceptance_report.md").write_text(acceptance, encoding="utf-8")
    print(f"Wrote Phase 0 artifacts to {OUT}")


if __name__ == "__main__":
    main()
