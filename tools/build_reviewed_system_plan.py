from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUT = "AI视频说明书系统设计_审阅修订版.docx"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_width(cell, width_dxa):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_w = tc_pr.find(qn("w:tcW"))
    if tc_w is None:
        tc_w = OxmlElement("w:tcW")
        tc_pr.append(tc_w)
    tc_w.set(qn("w:w"), str(width_dxa))
    tc_w.set(qn("w:type"), "dxa")


def set_table_borders(table, color="D0D7E2"):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = f"w:{edge}"
        element = borders.find(qn(tag))
        if element is None:
            element = OxmlElement(tag)
            borders.append(element)
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), "6")
        element.set(qn("w:space"), "0")
        element.set(qn("w:color"), color)


def style_run(run, bold=False, color=None, size=None):
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    if size:
        run.font.size = Pt(size)


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(4)
        p.add_run(item)


def add_numbered(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Number")
        p.paragraph_format.space_after = Pt(4)
        p.add_run(item)


def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table)
    hdr = table.rows[0].cells
    for i, header in enumerate(headers):
        hdr[i].text = header
        set_cell_shading(hdr[i], "F2F4F7")
        hdr[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        if widths:
            set_cell_width(hdr[i], widths[i])
        for p in hdr[i].paragraphs:
            for r in p.runs:
                style_run(r, bold=True, color="0B2545")
    for row in rows:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            cells[i].text = value
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if widths:
                set_cell_width(cells[i], widths[i])
            for p in cells[i].paragraphs:
                p.paragraph_format.space_after = Pt(2)
    doc.add_paragraph()
    return table


def add_callout(doc, title, body, fill="F4F6F9", color="0B2545"):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(table, "E2E8F0")
    cell = table.cell(0, 0)
    set_cell_shading(cell, fill)
    p = cell.paragraphs[0]
    r = p.add_run(title)
    style_run(r, bold=True, color=color)
    p.add_run("  " + body)
    doc.add_paragraph()


def setup_styles(doc):
    sec = doc.sections[0]
    sec.top_margin = Inches(1)
    sec.bottom_margin = Inches(1)
    sec.left_margin = Inches(1)
    sec.right_margin = Inches(1)
    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = "Microsoft YaHei"
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.1
    for name, size, color, before, after in [
        ("Heading 1", 16, "2E74B5", 16, 8),
        ("Heading 2", 13, "2E74B5", 12, 6),
        ("Heading 3", 12, "1F4D78", 8, 4),
    ]:
        st = styles[name]
        st.font.name = "Microsoft YaHei"
        st._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")
        st.font.size = Pt(size)
        st.font.color.rgb = RGBColor.from_string(color)
        st.font.bold = True
        st.paragraph_format.space_before = Pt(before)
        st.paragraph_format.space_after = Pt(after)


def main():
    doc = Document()
    setup_styles(doc)

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = title.add_run("AI 视频说明书系统设计审阅与修订方案")
    style_run(r, bold=True, color="0B2545", size=22)
    subtitle = doc.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    sr = subtitle.add_run("面向“产品说明书 PDF → 视频讲解 + 图文展示 + 扫码观看”的可开发系统方案")
    style_run(sr, color="4A5568", size=11)
    meta = doc.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    meta.add_run("审阅对象：AI 视频说明书系统设计.docx；参考样例：松下制氧机说明书 PDF、小米打印机移动帮助页")

    add_callout(
        doc,
        "总体判断：",
        "附件 1 的模块划分方向正确，但方案过度追求“全自动”和“高阶生成模型”，对产品外观准确性、审核闭环、版权、二维码长期有效、开发复杂度和成本控制考虑不足。建议改为“可控生成 + 人工确认 + 模板化渲染 + 可替换素材”的工程路线。",
        fill="E8EEF5",
    )

    doc.add_heading("一、对附件 1 的审阅结论", level=1)
    doc.add_paragraph("附件 1 已覆盖 PDF 解析、分镜、TTS、视频生成、剪辑、二维码分发等核心环节，作为技术调研稿是合格的。但如果直接作为开发蓝图，会出现周期过长、结果不可控、成本不可预估和医学/安全类说明错误风险。")
    add_table(
        doc,
        ["维度", "可保留内容", "需要修改的地方"],
        [
            ["整体架构", "六大模块的边界基本合理。", "应加入项目管理、人工审核、素材资产库、质量检测、版本发布和回滚模块。"],
            ["PDF 解析", "pdfplumber、PaddleOCR、表格解析思路可保留。", "要增加版面坐标、图片裁切、结构树、置信度和页面证据链；扫描件与原生 PDF 分支处理。"],
            ["AI 生成", "用 LLM 生成脚本和分镜是合理的。", "不能默认使用 AI 视频模型还原产品外观；准确操作画面应优先使用原图/实拍/矢量重绘/确定性动画。"],
            ["语音与数字人", "TTS 和字幕同步可行。", "数字人应作为可选层，不应作为主流程强依赖；口型同步只在真人讲解员场景使用。"],
            ["分发", "二维码、对象存储、CDN 的方向正确。", "二维码不能指向易过期签名 URL，应指向永久短链或产品帮助页路由。"],
            ["工程实施", "混合部署方向可行。", "N8N 适合原型，不适合作为高并发核心生产引擎；建议后端任务队列 + 工作流状态机。"],
        ],
        widths=[1800, 3600, 3960],
    )

    doc.add_heading("二、关键修订意见", level=1)
    doc.add_heading("1. 系统目标从“自动生成一个视频”改为“生成一个视频说明书包”", level=2)
    doc.add_paragraph("真实用户扫码后需要的是移动端可导航的说明书页面，而不只是一个长视频。系统应输出：封面、二维码、目录、多个短视频片段、图文步骤、故障速查、维护卡片、字幕文件、旁白稿、源素材和版本记录。")
    add_bullets(doc, [
        "操作步骤、安装、开机、关键功能适合短视频，每段 30-90 秒。",
        "安全警示、禁忌、故障、参数、保修和装箱清单更适合图文卡片或查询表。",
        "页面应支持手机竖屏优先、大字模式、目录跳转、搜索和“下一步”导航。",
    ])

    doc.add_heading("2. 产品准确性优先于生成式美观", level=2)
    doc.add_paragraph("产品说明书不同于营销短片。对制氧机这类医疗器械，面板按键、接口位置、报警代码、操作顺序必须准确。AI 生成视频模型容易虚构产品细节，因此只应在低风险区域使用。")
    add_table(
        doc,
        ["内容类型", "推荐画面策略", "不建议策略"],
        [
            ["产品外观、按键、接口", "说明书图片裁切、实拍素材、矢量重绘、2.5D 动画。", "直接让文生视频模型想象产品。"],
            ["操作步骤", "模板化动画、箭头、高亮、局部放大、手势指引。", "完全自由生成的连续动作视频。"],
            ["家庭场景背景", "AI 生成或素材库背景，弱化细节。", "把背景生成结果作为操作依据。"],
            ["数字人讲解", "开头、安全提示、总结处可选。", "每个镜头都让数字人占主要画面。"],
        ],
        widths=[2200, 3900, 3260],
    )

    doc.add_heading("3. 建立人工确认门，而不是宣称全自动无干预", level=2)
    doc.add_paragraph("产品说明书涉及安全责任，系统必须提供审核界面。推荐在三个节点设置人工确认：内容抽取确认、分镜脚本确认、发布前预览确认。AI 可以自动生成 80% 草稿，但最终上线必须可追溯、可修改、可批准。")

    doc.add_heading("三、参考输入的处理策略：制氧机说明书", level=1)
    doc.add_paragraph("制氧机 PDF 共有 28 页，结构包括目录、安全概要、产品结构、安装使用、维护保养、报警信号、故障排除、保修与装箱清单。它适合作为系统 MVP 的典型样例，因为同时包含步骤图、部件标注、警示信息和故障表。")
    add_table(
        doc,
        ["原说明书章节", "系统处理方式", "推荐输出"],
        [
            ["安全概要", "抽取高风险警示并去重。", "开场安全短视频 + 红色安全卡片。"],
            ["产品结构、面板", "提取部件图和编号说明。", "可交互结构图 + 面板认识视频。"],
            ["安装和使用", "识别连续步骤和条件提示。", "湿化瓶安装、开机吸氧、雾化、定时、关机等短视频。"],
            ["维护保养", "按周期和部件归类。", "每日/每周/100 小时保养卡片。"],
            ["报警信号和故障", "结构化 E1/E2/E3/E4 和处理动作。", "故障速查表 + 报警短视频。"],
            ["保修、装箱清单", "保留为查询信息。", "图文页，不进入主视频流程。"],
        ],
        widths=[2300, 3600, 3460],
    )

    doc.add_heading("四、新版系统总体架构", level=1)
    doc.add_paragraph("新版架构采用“解析层、理解层、制作层、审核层、发布层”五层设计。核心原则是：结构化数据贯穿全流程，画面生成尽量确定性，AI 负责理解、改写和辅助设计，人负责关键确认。")
    add_numbered(doc, [
        "上传与项目管理：接收 PDF、品牌资料、目标语言、输出比例、产品分类和发布目标。",
        "文档解析层：输出带页码、坐标、图片、表格、标题层级和置信度的 ManualJSON。",
        "内容理解层：识别功能、步骤、安全、维护、故障、参数等语义块，生成视频/图文决策。",
        "分镜脚本层：按模板和 LLM 生成分镜、旁白、字幕、画面元素、素材需求清单。",
        "素材与视觉层：管理说明书截图、实拍图、网络授权素材、矢量重绘、数字人和品牌组件。",
        "渲染与后期层：通过 Remotion/HTML Canvas/SVG/Three.js/FFmpeg 合成视频和网页。",
        "审核发布层：提供脚本审阅、视频预览、问题标注、版本发布、二维码生成和访问统计。",
    ])

    doc.add_heading("五、关键模块设计", level=1)
    doc.add_heading("1. PDF 解析与内容提取模块", level=2)
    doc.add_paragraph("该模块输出统一的 ManualJSON，而不是简单文本。每个元素都必须保留来源页码、坐标、类型、置信度和截图证据，方便后续追溯。")
    add_table(
        doc,
        ["任务", "推荐技术", "输出"],
        [
            ["原生 PDF 文本", "PyMuPDF 或 pdfplumber；必要时用 pypdfium2 渲染页图。", "段落、坐标、字体、页码。"],
            ["扫描 PDF OCR", "PaddleOCR PP-OCR + PP-Structure；中文优先。", "文字块、表格、版面区域和置信度。"],
            ["图片与部件图", "PyMuPDF 截图裁切、OpenCV 去背景、SAM/分割模型辅助。", "产品图、接口图、步骤图、可复用素材。"],
            ["表格", "pdfplumber/Camelot/PP-Structure 多路解析，再人工或规则校准。", "故障表、参数表、装箱清单表。"],
            ["结构树", "目录识别 + 版面标题层级 + LLM 分类。", "章节、子章节、步骤、警示、说明。"],
        ],
        widths=[1800, 4100, 3460],
    )

    doc.add_heading("2. 内容规划与分镜脚本模块", level=2)
    doc.add_paragraph("建议采用“规则先行 + LLM 生成 + Schema 校验”的模式。系统先根据产品类别和章节类型决定输出形式，再让 LLM 写讲解文案和分镜。")
    add_bullets(doc, [
        "输入：ManualJSON、产品类别、目标用户、目标时长、品牌语气、输出语言。",
        "输出：StoryboardJSON，包括片段主题、镜头、时长、旁白、字幕、画面元素、素材引用、风险等级。",
        "约束：每条脚本必须引用来源页码；医疗、用电、儿童、火灾等内容必须进入安全审核。",
        "推荐模型：OpenAI/DeepSeek/Qwen 等结构化输出能力强的 LLM；用 JSON Schema 或 Pydantic 校验。",
    ])

    doc.add_heading("3. 语音合成与字幕模块", level=2)
    doc.add_paragraph("MVP 阶段可用 Edge TTS 或系统 TTS 快速生成普通话；生产阶段可接入火山引擎、阿里云、Azure、ElevenLabs、MiniMax、IndexTTS 等。字幕可从分镜直接生成 SRT，不必每次用 Whisper 反转录。Whisper/WhisperX 更适合校验真人配音或外部音频的时间戳。")
    add_table(
        doc,
        ["场景", "推荐方式", "原因"],
        [
            ["快速原型", "Edge TTS / Windows TTS", "成本低、集成快、能满足评审样片。"],
            ["正式中文旁白", "商业 TTS 或真人录音", "语气更自然，适合品牌发布。"],
            ["数字人口播", "HeyGen、D-ID、可灵/剪映数字人等", "只用于开场和重点提醒，降低成本和审美疲劳。"],
            ["字幕同步", "TTS 时间戳或脚本分段时间轴", "可控、稳定、无需二次识别。"],
        ],
        widths=[2100, 3200, 4060],
    )

    doc.add_heading("4. 视频画面生成与合成模块", level=2)
    doc.add_paragraph("建议将视频画面拆成两条路线：确定性教学动画和生成式补充素材。对说明书主流程，确定性动画应占主导。")
    add_bullets(doc, [
        "确定性渲染：React/Remotion、HTML Canvas、SVG、Lottie、Three.js，用于箭头、高亮、步骤动画、面板和网页统一风格。",
        "AI 图像/视频：Runway、通义万相、可灵、Pika、ComfyUI，用于背景、氛围图、非关键演示镜头。",
        "数字人：HeyGen 或本地/云数字人平台，用于开场和安全提醒。",
        "后期：FFmpeg 作为生产级合成主力，MoviePy 用于原型或简单拼接。",
    ])

    doc.add_heading("5. 网页、二维码与分发模块", level=2)
    doc.add_paragraph("二维码应指向稳定的产品帮助页，而不是某个可能过期的视频文件。帮助页再加载视频、图文、版本和统计信息。")
    add_bullets(doc, [
        "静态发布：Vite/React 生成移动端页面，部署到 OSS/S3 + CDN。",
        "动态发布：Next.js/Nuxt 或后端 CMS，支持多产品、多语言、多版本。",
        "二维码：使用永久短链，例如 /m/{productId}/{version}，后台可重定向到最新版。",
        "分析：记录扫码次数、章节点击、视频完成率、故障页访问，反向优化说明书。",
    ])

    doc.add_heading("六、推荐技术栈", level=1)
    add_table(
        doc,
        ["层级", "MVP 推荐", "生产增强"],
        [
            ["文档解析", "PyMuPDF/pdfplumber + PaddleOCR", "PP-Structure、版面模型、人工校对台"],
            ["内容理解", "LLM + JSON Schema + 模板规则", "多模型交叉校验、知识库、风险分类器"],
            ["前端预览", "React/Vite 移动端网页", "多租户 CMS、权限、审阅批注"],
            ["动画生成", "Remotion/Canvas/SVG + FFmpeg", "Three.js、Lottie、实拍素材替换"],
            ["AI 视频", "可选，不进主链路", "Runway/通义万相/可灵，仅用于低风险素材"],
            ["语音", "Edge TTS/系统 TTS", "商业 TTS、真人配音、数字人平台"],
            ["任务编排", "FastAPI + Celery/RQ + Redis", "Temporal/Prefect/Airflow + Kubernetes"],
            ["存储分发", "本地文件 + 静态站点", "OSS/S3 + CDN + 版本化发布"],
        ],
        widths=[1900, 3600, 3860],
    )

    doc.add_heading("七、开发路线建议", level=1)
    add_table(
        doc,
        ["阶段", "目标", "交付物", "验收标准"],
        [
            ["Phase 0：验证样机", "跑通一个产品 PDF 到网页和三条视频。", "本地网页、MP4、SRT、二维码。", "人工确认内容正确，手机可播放。"],
            ["Phase 1：MVP", "支持 1-2 类产品，半自动生成。", "解析器、脚本生成器、模板渲染器、审核界面。", "80% 内容自动生成，关键内容可编辑。"],
            ["Phase 2：生产化", "批量任务和多版本发布。", "任务队列、素材库、发布系统、统计分析。", "可并发处理，失败可恢复。"],
            ["Phase 3：智能增强", "接入数字人、AI 视频和多语言。", "数字人口播、多语言包、素材检索。", "高价值产品可生成更精致版本。"],
        ],
        widths=[1700, 2800, 2700, 2160],
    )

    doc.add_heading("八、实现难点与解决方案", level=1)
    add_table(
        doc,
        ["难点", "风险", "解决方案"],
        [
            ["产品外观必须一致", "生成式模型可能虚构面板和接口。", "以说明书原图、官方图、实拍素材、矢量重绘为主；AI 只做背景。"],
            ["说明书内容有安全责任", "LLM 可能改错禁忌和警告。", "高风险内容只允许摘要不改义；保留来源页码；强制人工审核。"],
            ["网络素材版权", "抓取图片/视频可能侵权。", "优先企业自有素材和官方授权素材；素材库记录来源、许可和到期。"],
            ["视频生成成本高", "全 AI 视频生成慢且贵。", "模板动画 + 局部 AI 增强；按片段复用组件。"],
            ["二维码长期有效", "签名链接或文件路径变化导致失效。", "二维码指向永久路由，由后台映射到当前版本。"],
            ["老人用户可用性", "页面复杂会降低完成率。", "大字、大按钮、少层级、短视频、图文并列、一键返回目录。"],
        ],
        widths=[2100, 3100, 4160],
    )

    doc.add_heading("九、质量评审标准", level=1)
    add_bullets(doc, [
        "内容覆盖率：操作步骤、安全提醒、故障处理是否与说明书一致。",
        "证据链：每条脚本和图文卡是否能追溯到 PDF 页码或人工素材。",
        "视觉一致性：产品外观、按键、接口位置、报警代码是否准确。",
        "移动端体验：竖屏观看、字幕可读、按钮不拥挤、弱网可加载。",
        "音频质量：旁白清晰、语速适中、字幕同步、背景音乐不压人声。",
        "发布可靠性：二维码可长期访问，版本可回滚，旧版链接不失效。",
    ])

    doc.add_heading("十、推荐后的系统边界", level=1)
    add_callout(
        doc,
        "建议边界：",
        "第一版系统不要追求“任何 PDF 全自动生成商用级视频”。更现实的目标是：针对常见产品说明书，在人工确认关键节点的前提下，自动生成 70%-85% 可用素材，并把制作周期从数天缩短到数小时。",
        fill="FFF4D6",
        color="7A5A00",
    )
    add_bullets(doc, [
        "适合优先支持：家电、健康护理设备、消费电子、小工具、简单机械设备。",
        "暂不优先支持：高度定制工业设备、复杂维修手册、法规要求极高且需逐字合规的视频。",
        "后续增强：接入实拍素材库、自动抠图、3D 产品模型、AR 帮助、在线问答。",
    ])

    doc.add_heading("十一、参考资料与依据", level=1)
    add_bullets(doc, [
        "附件 1：AI视频说明书系统设计.docx。",
        "附件 2：制氧机 ZY-5EW/3EW 说明书 PDF，包含安全、结构、安装、维护、报警和故障章节。",
        "小米打印机移动帮助页：https://cnbj1.fds.api.xiaomi.com/hantu-static/mi-print-app/help/htg/index.html#/mobile-home。",
        "PaddleOCR/PP-Structure、FFmpeg、Remotion、MoviePy、Edge TTS、Runway、HeyGen、Manim 等官方或开源生态资料。",
    ])

    doc.core_properties.title = "AI 视频说明书系统设计审阅与修订方案"
    doc.core_properties.subject = "PDF 产品说明书自动转换为视频说明书的系统设计"
    doc.core_properties.author = "Codex"
    doc.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
