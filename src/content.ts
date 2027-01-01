import {
  Sparkles,
  BookOpen,
  Flame,
  Layers3,
  GraduationCap,
  Wrench,
  Gamepad2,
} from "lucide-astro";
export const profile = {
  name: "ClearIce00",
  github: "https://github.com/ClearIce00",
  bio: "分享 AI 工具、编程实践与个人知识管理。",
};
export const topics = [
  { name: "技术文档", icon: BookOpen, detail: "开发资料与工程实践", tone: "blue" },
  { name: "AI 技术", icon: Sparkles, detail: "模型、工具与应用", tone: "green" },
  { name: "热门项目推荐", icon: Flame, detail: "精选开源与实用项目", tone: "orange" },
  { name: "问题复盘", icon: Layers3, detail: "排查记录与总结", tone: "purple" },
];
export type Note = {
  title: string;
  topic: number;
  intro: string;
  date?: string;
  icon: string;
  slug?: string;
  url?: string;
  image?: string;
  sections?: string[][];
};
// 在这里添加飞书公开文章，栏目编号从 0 开始，顺序同上。只添加允许公开的 https 链接。
const feishu: Note[] = [
  // { title:'我的第一篇笔记', topic:3, intro:'一句话摘要', date:'2026-12-24', icon:'book', url:'在这里粘贴飞书分享链接' },
];
const local: Note[] = [
  {
    title: "10｜Agent Sprite Forge：让编程助手制作可导入引擎的 2D 游戏素材",
    topic: 2,
    icon: "github",
    date: "2027-01-02",
    slug: "gh-agent-sprite-forge",
    image: "/covers/agent-sprite-forge-readme.webp",
    intro: "用编程助手制作角色、动画与地图，并导出到游戏引擎。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/0x0funky/agent-sprite-forge 。游戏角色的概念图好看，不代表能直接做成动画。这套技能让编程助手先确认角色外观，再把它做成带时序的帧图、精灵表或地图。\n1. 热度：截至 2027-01-02，仓库有 16,538 Star、1,344 Fork；GitHub Trending 显示本周新增 8,531 Star。\n2. 仓库由 0x0funky 账号发布，主语言是 Python，采用 MIT 许可证，最近推送于 2027-01-01。\n3. 本地工具依赖 NumPy、Pillow 和 SciPy。README 列出的宿主包括 Codex、Grok、Antigravity 和 Claude Code；按项目说明，Claude Code 负责指导与检查，出图仍需搭配前三者之一。",
      ],
      [
        "亮点一：先定角色原图，再选择动画路径",
        "　　先确认角色的比例、朝向与画风，再做待机、跑动和攻击，比生成完一批动作后才发现角色画错更容易返工。README 还用同一场战斗展示八种画风；这些是样例，而不是固定模板。\n1. 从文字设计动作：用 $generate2dsprite 描述蓄力、出手、收势，让图像模型先设计关键姿势及中间帧，不必先录视频或搭骨骼。\n2. 从片段参考动作：README 也展示了用 $video2dsprite 等技能配合，从短片选取动作参考，再按角色原有的像素网格绘制。可以先看选帧，确认动作节奏再继续。\n3. 导出前检查背景、像素网格、尺寸和时序。脚底滑动或个别帧走样时，先定位问题帧，不必把整套动作重画一遍。",
      ],
      [
        "亮点二：区分引擎素材和浏览器试玩",
        "　　预览里的跑动看起来顺畅，并不意味着素材能直接接入游戏。这个项目把带时序的精灵帧、带碰撞的地图和可试玩的单页分别作为交付物，方便按开发阶段选择。\n1. 做角色时，可输出 PNG 帧和带时序的精灵表，也可面向 Aseprite 或 Godot 4 导出。不妨先在目标项目验证一套待机或跑动，再批量生产。\n2. 做地图时，文档列出了 Tiled、Godot 4 和 LDtk 的地图与碰撞支持。导入后可以先验证一道墙能否挡住角色，避免只凭截图判断地图可用。\n3. 需要分享试玩时，可生成单个 HTML 文件。README 展示了会起风、流水或亮灯的地图；这类页面不等同于可编辑的游戏引擎工程。",
      ],
      [
        "快速上手",
        "　　仓库的 skills/ 放置各项技能，tools/install_skills.py 负责把技能装进选定宿主的目录，requirements.txt 列出 Python 依赖。以下是 README 给出的 Codex 手动安装路径。\n1. 运行 git clone https://github.com/0x0funky/agent-sprite-forge.git ，再用 cd agent-sprite-forge 进入仓库。\n2. 运行 python -m pip install -r requirements.txt，再执行下方命令安装技能。\n3. 打开一个新会话，在已登录的 Codex 中用 $generate2dsprite 描述角色、视角与朝向，请它先展示候选原图；挑中一张后，再让它制作动作并导出到 Godot。",
        "python tools/install_skills.py --apply --host codex",
      ],
      [
        "适合谁 / 注意事项",
        "　　它适合做独立游戏原型或参加 Game Jam 的开发者：先用一个角色和一小块地图验证玩法，再决定哪些素材值得继续打磨。首轮只做一套动作，更容易看清生成和修帧的成本。\n1. README 指出，自动检查无法判断手部和脸部画得是否正确。逐帧看关键姿势，再按游戏速度预览，检查握持、脚底接触和角色轮廓。\n2. 按 README，处理视频片段需要 ffmpeg 5.1 或更新版本；HD-2D 战斗和横版卷轴场景需要 Blender 4.2 或更新版本。\n3. 可试玩页面只在一台 Windows 电脑上的 Chrome 和 Edge 测试过。若要给移动端玩家使用，先在目标设备验证画面和操作。",
      ],
    ],
  },
  {
    title: "09｜UI UX Pro Max Skill：让编程助手先定设计规则再写界面",
    topic: 2,
    icon: "github",
    date: "2027-01-01",
    slug: "gh-ui-ux-pro-max-skill",
    image: "/covers/ui-ux-pro-max-skill-readme.png",
    intro: "为编程助手检索设计规则，生成可复用的界面设计方案。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill 。当需求只有「做个好看的落地页」时，编程助手容易直接套用熟悉的布局。这个技能先按产品类型检索设计规则，再给出布局、配色、字体和交互建议。\n1. 热度：截至 2027-01-01，仓库有 177,219 Star、18,296 Fork；GitHub Trending 显示本周新增 8,594 Star。\n2. 仓库由 nextlevelbuilder 账号发布，主语言是 Python，采用 MIT 许可证，最近推送于 2026-12-29。\n3. README 列出 194 条行业规则、80 种可搜索风格和 22 套技术栈指南，覆盖 Vue、Astro、React 及 Flutter 等。",
      ],
      [
        "亮点一：按产品目标筛选设计，而不是先挑风格",
        "　　README 用美容预约页举例：首屏给出预约入口，再用服务与评价建立信任，随后重复入口。先让访客知道能预约什么、为什么可信，再判断配色与字体是否适合这个页面。\n1. 分域检索：分别查产品类型、界面风格、配色、落地页结构与字体搭配，再用 BM25 排序及行业规则筛选，而不是只按风格名称匹配。\n2. 指出反例：方案会写出应避免的元素；例如预约页示例排除了刺眼霓虹色与生硬动效，开发者可结合品牌约束复核取舍。\n3. 区分可搜索与默认推荐：80 种风格中有 51 种参与常规推荐，另有 29 种主要在明确搜索对应风格或变体时返回。",
      ],
      [
        "亮点二：把全站规则和页面例外分别保存",
        "　　聊天里的设计决定不容易在下一页继续沿用。生成器可以把全局规则保存到项目目录，同时保留页面覆盖文件。比如全站统一字体与色板，仪表盘仍可采用不同于营销页的信息密度。\n1. 全局基线：使用 --persist 写出 MASTER.md，让后续页面能查到同一套配色、排版和组件建议。\n2. 页面覆盖：通过 --page 生成页面规则；存在对应文件时以页面规则为先，没有则按全局基线处理。\n3. 对照产物：可用 --preview 生成静态预览，也能用 --tokens 导出 DTCG JSON 或 CSS 变量，便于在写组件前核对设计值。",
      ],
      [
        "快速上手",
        "　　源码集中在 src/ui-ux-pro-max/，数据、脚本和模板都在这里；cli/ 负责安装，search.py 是检索入口。第一次试用可以只挑一个页面，先看生成的规则是否符合需求，再让助手实现。\n1. 准备 Node.js 与 Python 3，运行 npm install -g ui-ux-pro-max-cli 安装命令行工具。\n2. 进入目标项目，按实际使用的助手初始化。例如 Qoder 用 uipro init --ai qoder，Claude Code 用 uipro init --ai claude。\n3. 给助手描述产品、页面任务和技术栈。如果用 Claude Code，也可运行下面的 README 示例，直接查看设计方案。",
        "python3 .claude/skills/ui-ux-pro-max/scripts/search.py \"fintech banking\" --design-system -f markdown",
      ],
      [
        "适合谁 / 注意事项",
        "　　它适合需要从零搭建原型、营销页或后台界面的开发者。已有组件库的团队也可以把它当参考，但优先沿用已有组件和设计变量，不必为了新建议重做全站。\n1. 检索结果不会自动改写应用。可以先审核页面结构和变量，再让助手实现一个关键页面，避免一次改动太多。\n2. 清单不是验收结果。上线前用键盘检查焦点，用窄屏和浏览器缩放检查长标题、标签换行，并验证对比度与减少动效设置。\n3. 中文页面要用真实文案核对字体、字号和折行，别仅凭英文示例判断；对表单和弹窗，还要实际走一遍错误修正和取消操作。",
      ],
    ],
  },
  {
    title: "08｜MinerU：把复杂 PDF 和办公文档转成可检索的数据",
    topic: 2,
    icon: "github",
    date: "2026-12-31",
    slug: "gh-mineru",
    image: "/covers/mineru-readme.png",
    intro: "把 PDF、扫描件和办公文档转成 Markdown 与结构化数据。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/opendatalab/MinerU 。MinerU 由 OpenDataLab 发布，用于把复杂文档转成 Markdown 和结构化数据。它适合放在知识库入库之前，先整理文本、表格、公式和插图，再交给下游工具。\n1. 热度：截至 2026-12-31，仓库有 89,517 Star、7,215 Fork；GitHub Trending 显示今日新增 487 Star、本周新增 3,455 Star。\n2. 技术与更新：仓库主语言为 Python，最近推送于 2026-12-30；README 的版本亮点介绍了 MinerU 4.5。\n3. 许可证：README 说明仓库采用基于 Apache 2.0 并附加条件的 MinerU Open Source License，不能直接当作标准 Apache 2.0 使用。",
        "Make complex documents AI-ready",
      ],
      [
        "亮点一：不只提取文字，还还原文档结构",
        "　　从 PDF 复制文字时，双栏论文可能读错顺序，跨页表格也容易断开。MinerU 在 README 的示意图里展示了跨页拼接正文和表格，并从同一份 PDF 中提取插图和公式。\n1. 扫描件处理：对扫描件和文档图片运行 OCR；4.5 还支持自动纠正扫描和拍摄造成的倾斜与透视变形。\n2. 原生格式解析：Microsoft Office、WPS Office、OpenDocument 和 Apple iWork 文件无须先转成 PDF，也支持 EPUB、LaTeX 和网页文档。\n3. 按用途选择产物：Markdown 适合先人工查看，结构化 JSON 更便于程序接入。准备检索数据时，可先比对表格和公式，再决定如何切分内容。",
      ],
      [
        "亮点二：一次转换与持续查阅分开",
        "　　只想把一份 PDF 转成 Markdown，不需要先搭建文档库服务。要反复查阅一批资料时，则可以使用本地文档库 Doclib，利用缓存和搜索定位原文，再按页查看。\n1. 一次性转换：mineru-kit parse 默认处理 PDF 全部页面，可以直接导出 Markdown，也支持导出 middle_json。\n2. 分页阅读：文档库命令 mineru parse 默认请求 PDF 前 10 页；后续可根据返回的页范围与游标继续读取。\n3. 跨文档检索：Doclib 支持搜索已索引的内容，也可以读取已缓存的位置，适合让助手先查条款，再引用对应页码或段落。",
      ],
      [
        "快速上手",
        "　　仓库的 pyproject.toml 将 mineru 命令指向 mineru.cli.main:main，README 则用 mineru-kit 演示单文件转换。第一次试用可以选一份同时含正文与表格的公开 PDF，检查导出结果是否容易复核。\n1. 准备环境：项目支持 Python 3.11 至 3.14；README 示例先运行 pip install uv，再用 uv venv .mineru --python 3.12 创建虚拟环境。\n2. 安装工具：激活虚拟环境后，运行 uv pip install -U \"mineru>=4.0,<5\" 安装稳定的 4.x 版本。\n3. 运行转换：执行 mineru-kit parse document.pdf -o document.md --tier standard，再对照原文件检查段落顺序、表头和公式。首次运行可能下载模型。",
        "mineru-kit parse document.pdf -o document.md --tier standard",
      ],
      [
        "适合谁 / 注意事项",
        "　　MinerU 适合处理论文、扫描档案或混合办公格式的开发者，尤其是需要把同一批原始材料送入全文检索、知识库或问答系统的团队。它解决的是解析环节，不替代对原文的核验。\n1. 评估档位：项目提供 flash、basic、standard 和 advanced。选型时用自己的样本比较质量、耗时与资源占用，不必一开始就选择最高档。\n2. 区分本地与在线：基础包支持本地 CPU 推理；在线演示适合用公开样本试效果，内部合同和报告应优先留在获授权的本地环境。\n3. 先抽查再批量入库：优先核对低清扫描件、跨页表格与公式，确认输出没有错列、漏项或读序颠倒，再扩展到整批文件。",
      ],
    ],
  },
  {
    title: "07｜NOCA：在隔离环境中编排桌面、浏览器与终端代理",
    topic: 2,
    icon: "github",
    date: "2026-12-30",
    slug: "gh-noca",
    image: "/covers/noca-readme.png",
    intro: "NVIDIA 开源的计算机使用代理实验工具，支持隔离环境与多桌面任务编排。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/NVIDIA/NOCA。NOCA 是 NVIDIA 面向研究者开源的计算机使用代理实验工具，覆盖桌面应用、浏览器和终端。它把任务放进隔离目标机，研究者可以配置模型、查看工具审批、回放动作并检查结果。\n1. 技术与许可：仓库主语言为 Python，CLI 使用 Go，采用 Apache-2.0 许可证；项目主页为 https://docs.nvidia.com/noca/docs/overview。\n2. 热度数据：截至 2026-12-30，仓库有 14,374 Star、1,292 Fork、134 个开放 Issue；GitHub Trending 显示本周新增 7,304 Star，最近推送于 2026-12-29。\n3. 研究范围：README 将重点归纳为安全控制、规划与执行、模型配置、任务分析四类，仓库还提供架构说明、CLI 文档和可重复实验案例。",
        "Run AI agents across multiple desktops from one terminal.",
      ],
      [
        "亮点一：把代理沙箱与目标机器分开",
        "　　NOCA 的核心设计是把代理运行环境和被操作的目标机器拆开。代理运行在 NVIDIA OpenShell 沙箱中，桌面、浏览器和终端控制器则位于目标机，双方通过 HTTPS 工具服务连接。\n1. 权限边界：OpenShell 负责文件系统与网络访问策略，代理沙箱不直接等同于目标桌面；研究者可以单独观察并调整两侧的权限。\n2. 凭证隔离：CLI 路由模型请求，把供应商凭证留在沙箱之外，避免把模型密钥直接交给代理运行环境。\n3. 可审计过程：任务状态、执行事件、工具审批和输入请求都会保存，运行中可以查看日志、回复代理请求或控制任务继续执行。",
        "The target machine is separate from the agent sandbox.",
      ],
      [
        "亮点二：一套实验流程覆盖多种模型与任务",
        "　　NOCA 把规划、执行和评估拆成不同角色。规划器提出步骤，执行器调用 computer、browser 或 terminal 工具，评估器根据任务要求检查结果，便于研究不同模型配置下的行为差异。\n1. 多模型配置：规划与执行角色可以使用不同的 OpenAI 兼容端点，评估器沿用规划模型配置，仓库不捆绑模型权重。\n2. 直接控制模式：除了让模型决定下一步，还可以连接 MCP 服务，或使用 Lite mode 发送不经过模型的控制请求。\n3. 重复实验：examples/demos/ 中提供任务提示、输入文件、环境设置、模型设置和预期结果，适合把一次演示扩展成可重复的评估流程。\n4. 结果参照：README 收录 OSWorld、WebArena-Verified、MyPCBench 和 WeaveBench 的运行结果，并明确标注模型、任务数量和指标。",
        "The code, setup guides and example runs support experimentation and evaluation.",
      ],
      [
        "快速上手",
        "　　仓库按运行职责组织：CLI 文档位于 docs/cli，Python 代理位于 agent/，目标机服务负责桌面、浏览器和终端控制，hosted_docs/ 保存文档站内容，examples/demos/ 提供可重复实验。\n1. 先读快速开始：从仓库 README 的 quickstart 进入环境配置，完成 NOCA、OpenShell 和目标机之间的连接。\n2. 运行首个任务：按 quickstart 执行一个桌面观察任务，随后查看代理回答、事件日志和记录的动作。\n3. 选择示例：进入 examples/demos/README.md，挑选照片调色、网页订票、CAD 重建或其他任务，按案例说明准备输入和模型设置。\n4. 检查结果：在任务结束后查看保存的结果、事件与审计记录；若要研究代理行为，可进一步阅读 agent/docs/architecture.md、预算与审计指南以及 CLI 协议说明。",
        "Start with the quickstart to set up NOCA, run your first task, and inspect its answer and recorded actions.",
      ],
      [
        "适合谁 / 注意事项",
        "　　NOCA 适合研究计算机使用代理的开发者、需要比较模型行为的评估团队，以及希望把桌面、浏览器和终端任务放进可审计隔离环境的实验者。\n1. 实验性质：README 将 NOCA 定位为 experimental toolkit，使用者应把示例结果视作特定模型、任务和环境下的记录，不能直接推断所有场景的成功率。\n2. 环境门槛：完整流程依赖 OpenShell、目标机服务、虚拟机或 SSH 连接，部署前需要理解沙箱策略、凭证存储和网络访问配置。\n3. 权限边界：任务可能操作真实桌面、浏览器和终端，必须使用专门的测试环境、最小权限账号与可回滚数据，并在运行前审查工具审批策略。\n4. 结果核验：代理动作、模型判断与目标机状态都应查看记录后再接受结果，涉及文件修改、外部提交或账号操作时尤其需要人工确认。",
        "NOCA is an experimental toolkit for researchers studying secure computer use by AI agents.",
      ],
    ],
  },
  {
    title: "06｜Horizon：用 AI 聚合信息并生成个性化每日简报",
    topic: 2,
    icon: "github",
    date: "2026-12-29",
    slug: "gh-horizon",
    image: "/covers/horizon-readme.png",
    intro: "聚合多类信息源，按个人画像筛选去重并生成多语言新闻简报。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/Thysrael/Horizon。Horizon 是一个个人 AI 新闻雷达，把 RSS、社区、社交平台和 GitHub 等来源聚合起来，按兴趣筛选、整理上下文，再通过简报或通知送到用户常用的地方。它希望减少信息噪声，让每天阅读更贴合个人关注点。\n1. 技术与许可：主语言为 Python，采用 MIT 许可证；仓库创建于 2026-02-20，最近推送于 2026-12-29。\n2. 热度数据：截至 2026-12-29，仓库共获得 22,928 Star、2,987 Fork；GitHub Trending 显示今日新增 1,853 Star、本周新增 6,163 Star。\n3. 项目版本与主页：README 最新更新列出 v2.1.0，新增 Bluesky、GitHub Trending 与企业微信投递；项目主页为 https://www.horizon1123.top。",
        "Enjoy the News itself. Leave others to Horizon",
      ],
      [
        "亮点一：不同内容使用不同编辑画像",
        "　　Horizon 的 Processing Profiles 把「收什么」和「怎么写」拆成可复用的编辑规则。科技新闻可以补背景与影响，工程文章可以提炼方案和可迁移经验，财经内容则可按自己的关注点组织摘要。\n1. 自定义评分：画像可定义 0–10 分的评分标准，并单独设置入选阈值；同一主题的重复报道还能按画像合并。\n2. 自定义输出：通过 Markdown 提示词与 JSON 区块定义摘要、背景、解决方案或行动要点，不需要为了改编辑标准去改 Python 代码。\n3. 灵活分配：可以把画像固定给某个来源，也可以交给 AI 自动匹配；还可设置总条数、分类或画像配额，减少高频主题挤占整份简报。",
        "Profiles define what belongs, what's worth keeping, and what to write.",
      ],
      [
        "亮点二：多源采集后再补充上下文",
        "　　项目覆盖 RSS / Atom、Hacker News、Reddit、Telegram、X、Bluesky、Mastodon、GitHub、OpenBB、GDELT 和 Google News 等来源。不同来源各有取数方式，例如 X 支持通过 Apify 或 Playwright 获取用户时间线，而关键词搜索使用 Apify。\n1. 过滤与去重：候选内容进入画像评分、阈值过滤、主题去重和配额平衡流程，再按画像生成本地化内容区块。\n2. 补充信息：处理阶段可以搜索过往简报、查找网页背景或纳入社区讨论，让重要条目不只停留在标题摘要。\n3. 多种投递：结果可保存为 Markdown、发布到 GitHub Pages，也可通过邮件、微信或 webhook 推送到飞书、钉钉、Slack、Discord 等渠道。",
        "Each collected item routes to one profile, goes through scoring, threshold filtering, topic deduplication, and quota balancing.",
      ],
      [
        "快速上手",
        "　　仓库主要目录包括 src/（程序实现）、profiles/（编辑画像）、data/（配置与简报状态）、docs/（文档）和 tests/（测试）。CLI 工作流适合先本地配置数据源，再按需运行；也可以安装 Agent Skill，让编程助手协助配置与运行。\n1. 准备环境：CLI 需要 Python 3.11.5 及以上，README 推荐使用 uv 管理依赖。\n2. 安装项目：执行 git clone https://github.com/Thysrael/Horizon.git，进入 Horizon 目录后运行 uv sync。\n3. 生成配置：运行 uv run horizon-wizard，按交互问题填写兴趣，向导会生成 data/config.json。\n4. 生成简报：运行 uv run horizon；默认读取最近 24 小时内容，结果写入 data/summaries/。也可用 npx skills add Thysrael/Horizon --skill horizon -g 将技能装入支持的 AI 助手。",
        "uv run horizon-wizard\nuv run horizon",
      ],
      [
        "适合谁 / 注意事项",
        "　　Horizon 适合想把多个订阅源汇总到每日简报的开发者、研究者和内容创作者，也适合希望用自然语言维护筛选标准、并把结果发送到现有阅读渠道的个人用户。\n1. 需要准备 AI 配置：项目提供多种 AI 供应商与模型配置方式；API Key 应放在环境变量或本地 .env 中，配置文件可引用变量名，不要把真实密钥提交到仓库。符合条件的 ChatGPT 订阅用户也可按文档选择 openai-chatgpt 登录方式。\n2. 部分来源依赖额外条件：例如 X 的 Playwright 时间线需要浏览器和系统依赖，OpenBB 需安装可选 extra；不同来源的访问方式与限制应按配置指南确认。\n3. 定时任务需自行配置：README 提供 GitHub Actions 日报工作流模板，默认文件名带 .disabled 后缀；要启用自动运行，需要按说明改名并完成配置。\n4. 输出仍需核对：评分、摘要和背景由所选模型及画像规则共同影响，金融或研究类内容应回到原始来源核验，不能把自动生成简报当作事实来源。",
      ],
    ],
  },
  {
    title: "05｜reverse-api-engineer：把没有 API 的网站变成可运行客户端",
    topic: 2,
    icon: "github",
    date: "2026-12-28",
    slug: "gh-reverse-api-engineer",
    image: "/covers/reverse-api-engineer-readme.png",
    intro: "说出想要的数据，把没有公开 API 的网站逆向成可运行的 API 客户端。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/kalil0321/reverse-api-engineer。reverse-api-engineer（命令行名 rae）是一个把没有公开 API 的网站逆向成可运行 API 客户端的工具。\n　　你只需说出想要的数据，自己在浏览器里操作一遍或让代理代劳，rae 会读取网页背后的请求，生成对应语言的客户端代码并实际运行验证。\n1. 技术与许可：主语言为 Python，需要 Python 3.11 及以上，采用 MIT 许可证；PyPI 当前版本 0.19.0，官网为 https://reverseapi.dev。\n2. 热度数据：截至 2026-12-28 约 13,716 Star、1,267 Fork，本周新增 6,164 Star；创建于 2025-12-23，最近推送于 2026-12-27。\n3. 作者与生态：由 GitHub 用户 kalil0321 维护，账号 2021 年 10 月加入，现有 16 个公开仓库、409 名关注者；项目可配合 Claude Code、Codex、Cursor、OpenCode、Copilot 等编程代理使用。",
        "Say what you want from a website that has no API. Browse it yourself, or let an agent do it.",
      ],
      [
        "亮点一：先录请求再写代码，交付可运行的客户端",
        "　　rae 不靠解析页面 HTML 猜数据，而是观察页面真正发出的网络请求，找到承载数据的接口后用你选择的语言写出客户端，并当场请求网站验证结果。\n　　最终交付的是一个包含客户端与 README 的文件夹，代码可以直接导入、提交或继续修改。\n1. 三种模式：agent 模式由代理自主浏览，支持 --headless；manual 模式由你在 Chrome 里亲手操作，适合需要登录或路径精确的站点；engineer 模式不重新浏览，直接基于已有录制修改或重写客户端。\n2. 十种输出语言：支持 Python、JavaScript、TypeScript、Go、Java、C#、PHP、Ruby、C 与 PowerShell，默认生成 api_client.py；其中 Python、JavaScript、TypeScript 还可额外生成 CLI 或 MCP 服务端。\n3. 附带边界说明：每个客户端的 README 会写明权限与 robots.txt、请求节奏与停止条件、User-Agent 及写操作、结果中的个人信息，提醒使用者在运行前自行确认站点条款。",
        "rae reads the recording, writes the client and tries it.",
      ],
      [
        "亮点二：可复现的录制历史与可选隔离沙箱",
        "　　每次生成都会保存录制与历史，后续可以接着改需求，或者不重新抓包就把客户端换成另一种语言。针对隐私和权限敏感的场景，项目还提供沙箱与纯本地生成两条路径。\n1. 录制与复跑：manual 模式和启用记录的 agent 模式会把流量保存为 HAR（位于 ~/.reverse-api/runs/har/<run_id>/recording.har），用 /history 查看每次运行的 ID、费用与文件，再用 engineer 基于同一份录制加字段或换语言。\n2. 客户端体检：check 命令把首次非空结果保存为基线，之后再跑同一客户端时比对条目数量、字段消失或变空等变化，可用 --json 输出给脚本；batch 则能对一组地址并发执行同一需求并共享预算。\n3. 沙箱限制：--sandbox 把生成阶段限制在本次运行的文件夹与公开站点，支持 Claude 与 OpenCode；Linux 需要 bubblewrap 和 socat，Windows 需在 WSL 中使用。\n4. 隔离运行：--isolated 只允许 engineer 从本地 Ollama 生成客户端，不启用代理工具、不执行生成的代码，并且只向本地回环地址发请求，默认拒绝远程地址与云端模型。",
        "Use rae on sites you are allowed to use this way, and read the code it writes before you put it to work.",
      ],
      [
        "快速上手",
        "　　仓库主体在 src/reverse_api 下：cli 存放 agent、batch、check、engineer 等命令，browser 负责 Chrome 启动、录制与 HAR 处理。\n　　engines 对接各家编程代理，isolation 实现隔离运行，checks 负责客户端体检与密钥扫描；examples 提供 apple、ashby、autoscout24、ikea 等案例，skills 目录附带代理技能说明。\n1. 安装：先安装 uv，执行 uv tool install reverse-api-engineer，再运行 reverse-api-engineer 启动交互会话；也可使用 pip install reverse-api-engineer。\n2. 连接代理：默认使用 Claude，可沿用 Claude Code 登录态或设置 ANTHROPIC_API_KEY；使用 Codex、Copilot、Antigravity 时需要安装对应扩展，例如 uv tool install 'reverse-api-engineer[codex]'，然后在 /settings 中选择。\n3. 准备浏览器：manual 模式要求本机安装 Google Chrome，也可改用 Playwright 的 Chromium；agent 模式需要 Node.js 20.19 及以上与 npm，加 --headless 即可免配置使用空白浏览器。\n4. 一次最小流程：运行 reverse-api-engineer 后输入需求，例如 List the products at https://example.com/catalog with their prices and currencies.；按 Shift+Tab 切到 manual 手动完成搜索、翻页和打开详情，关闭窗口后即可得到客户端目录。\n5. 非交互调用：agent 模式可在命令行直接给出起点与需求，先用 --dry-run 检查环境，或加 --json 让脚本读取结构化结果。",
        "reverse-api-engineer agent --headless -u https://example.com/jobs -p \"All the open jobs, with title, team and location\"",
      ],
      [
        "适合谁 / 注意事项",
        "　　适合需要定期从没有 API 的招聘站、商店、赛程表或内部看板取数的开发者，也适合希望让编程代理完成接口逆向的团队。\n1. 系统与状态：支持 Apple 芯片 macOS、Linux 与 64 位 Windows，不支持 Intel Mac 和 32 位 Windows；项目在 PyPI 标注为 Beta 阶段，接口与默认行为可能调整。\n2. 模型费用：生成过程依赖 Claude、Codex 等模型，可用 --max-cost 或 --max-total-cost 控制单次与批量预算，但实际花费仍受任务复杂度影响。\n3. 合规与隐私：官方要求只对允许这种用法的站点使用 rae，并在投入生产前阅读生成的代码；录制包含 cookies 与输入内容且会交给模型读取，重要站点建议用测试账号或改用隔离运行。\n4. 运行限制：C 语言客户端需要带 libcurl 头文件的 POSIX 工具链；sandbox 只在生成阶段生效，后续 run 与 check 都在沙箱外执行。",
        "rae runs on your machine with the agents you already use: Claude, Codex, Cursor, Copilot, OpenCode and others.",
      ],
    ],
  },
  {
    title: "01｜workbuddy2api-panel：华为云 Flexus L 部署记录",
    topic: 0,
    icon: "book",
    date: "2026-12-27",
    slug: "huawei-flexus-workbuddy2api",
    intro: "从零在华为云 Flexus L 上用 Docker 部署 workbuddy2api-panel，含宝塔、安全组、SSH 隧道与 API Key 配置。",
    sections: [
      [
        "项目与目标",
        "　　项目地址：https://github.com/misakano7545/workbuddy2api-panel，把腾讯 WorkBuddy / CodeBuddy 账号包装成 OpenAI / Anthropic 兼容 API，自带 Web 管理面板（/panel/），支持 /v1/chat/completions、/v1/models 等接口。\n　　这个项目是非官方网关，定位是个人授权账号、私有环境自用，不要公开给陌生人用或对外售卖额度。\n1. 部署形态：单个 Go 编译的二进制，用 Docker Compose 运行 ghcr.io/misakano7545/workbuddy2api-panel:latest，不依赖外置数据库，2 核 2G 的 Flexus L 实例足够。\n2. 持久化目录：/app/auths 保存 WorkBuddy 账号凭证，/app/data 保存状态与日志，/app/config.json 保存包括 api_key 在内的配置；容器以 uid 10001 运行，宿主机对应目录必须属主一致且可写。\n3. 关键网络参数：容器内监听 0.0.0.0:7863（WB2A_LISTEN），健康检查接口 /healthz；compose 默认端口映射 7863:7863，建议部署时改成 127.0.0.1:7863:7863，只通过 SSH 隧道或加密通道访问。\n4. 鉴权模型：只有一个 api_key，面板管理接口和 /v1/* 共用，请求头为 Authorization: Bearer <api_key>；面板静态页 /panel/ 本身公开，但接口都校验 Key，留空 api_key 等于完全不鉴权。",
        "https://github.com/misakano7545/workbuddy2api-panel",
      ],
      [
        "准备服务器与安全组",
        "　　以华为云 Flexus 应用服务器 L 实例为例，区域选就近购买（如 cn-north-4 北京），镜像用 Baota-V8.0.5-x86-ubuntu，即 Ubuntu 24.04 x86_64 带宝塔面板。\n1. 重置 root 密码：Flexus L 实例没有初始密码，在实例列表的操作里点「重置密码」设置 root 密码。\n2. 安全组放行 22：实例详情 →「安全组」（旧版叫「防火墙」）→ 入方向规则，确认 TCP 22 放行。\n3. 宝塔面板 8888：默认地址为 https://203.0.113.10:8888/<随机入口>，登录后在终端执行 bt default 查看地址、用户名和初始密码，bt 5 可以改密码；安全组里 8888 的来源地址优先填自己的公网 IP（可用 curl https://api.ipify.org 查询），不要长期对 0.0.0.0/0 开放，家宽 IP 变化后再更新规则。\n4. 登录方式：控制台「远程登录 → CloudShell 登录」或用本地终端 ssh root@203.0.113.10；宝塔是浏览器访问的 Web 管理面板，不是 CloudShell 里的图形界面，检查完安全组后用浏览器打开宝塔地址即可。",
        "bt default     # 查看宝塔面板地址与初始账号",
      ],
      [
        "安装 Docker",
        "　　Ubuntu 24.04 直接跑官方脚本 curl https://get.docker.com | sh 时，下载阶段容易遇到 Connection reset by peer，导致 docker 命令不存在、docker.service 也不存在。\n　　改用 Ubuntu 官方软件源自带的 docker.io 与 docker-compose-v2 即可：\n1. 更新源并装基础工具：apt-get update && apt-get install -y curl ca-certificates git。\n2. 安装 Docker 与 Compose 插件：apt-get install -y docker.io docker-compose-v2。\n3. 设为开机自启并立即启动：systemctl enable --now docker。\n4. 验证输出：docker --version、docker compose version、systemctl is-active docker 应分别显示 Docker 29.x、Compose v2.40.x、active。",
        "apt-get install -y docker.io docker-compose-v2 && systemctl enable --now docker",
      ],
      [
        "拉取项目与生成配置",
        "　　项目固定放在 /opt/wb2a，后续更新、备份、排错都围绕这个目录。\n1. 拉取代码：mkdir -p /opt/wb2a && cd /opt/wb2a && git clone https://github.com/misakano7545/workbuddy2api-panel.git .，其中 . 表示直接克隆到当前目录。\n2. 复制配置模板：cp config.example.json config.json。\n3. 替换 api_key：用 sed 把模板里的占位值替换成自己的 Key，可以先生成随机值 KEY=$(openssl rand -hex 24)；需要指定 Key 时同样改写 config.json 里的 api_key 字段。\n4. 准备可写目录：mkdir -p auths data && chown -R 10001:10001 auths data config.json，属主不对会在写入 auths/*.json.tmp 时报权限拒绝。",
        "mkdir -p /opt/wb2a && cd /opt/wb2a && git clone https://github.com/misakano7545/workbuddy2api-panel.git .",
      ],
      [
        "端口绑定与服务启动",
        "　　docker-compose.yml 里控制宿主机端口映射，按访问方式二选一。\n1. SSH 隧道模式（推荐，最安全）：把 7863 只绑定在 127.0.0.1，公网不暴露业务端口，端口映射写成 127.0.0.1:7863:7863。\n2. IP 直连模式：端口映射写成 7863:7863，同时需要在安全组放行 TCP 7863，属于明文 HTTP，只适合临时或受控来源 IP 使用。\n3. 启动顺序：docker compose pull → docker compose up -d → docker compose ps 确认容器 Up；compose 里已配置 restart: unless-stopped、TZ=Asia/Shanghai 和 /healthz。\n4. 自检命令：curl -s http://127.0.0.1:7863/healthz 应返回正常状态；ss -lntp | grep 7863 用于确认监听在 127.0.0.1 还是 0.0.0.0；排错看 docker compose logs -f --tail 100。",
        "docker compose pull && docker compose up -d && curl -s http://127.0.0.1:7863/healthz",
      ],
      [
        "访问面板与接口",
        "　　浏览器打开面板后输入 config.json 里的 api_key 登录，静态页 /panel/ 本身可以不鉴权打开，但所有管理接口都会用 Authorization: Bearer <api_key> 校验。\n1. 方式 A（SSH 隧道，推荐）：在本地电脑执行 ssh -N -L 7863:127.0.0.1:7863 root@203.0.113.10 并保持窗口不关，然后浏览器访问 http://127.0.0.1:7863/panel/。含义是把本地 7863 端口的流量经加密 SSH 转发到服务器的 127.0.0.1:7863，服务器安全组不需要开放 7863。\n2. 本地端口冲突：若本地也运行着 wb2api 占用 7863，把命令左边换成其他本地端口，例如 -L 17863:127.0.0.1:7863，再访问 http://127.0.0.1:17863/panel/。\n3. 方式 B（IP 直连）：安全组入方向放行 TCP 7863，浏览器访问 http://203.0.113.10:7863/panel/，客户端 Base URL 填 http://203.0.113.10:7863/v1；注意这是明文 HTTP，Key 与对话内容可能被中间链路看到。\n4. 验证模型列表：curl http://127.0.0.1:7863/v1/models -H \"Authorization: Bearer <API_KEY>\"；客户端（Cherry Studio、Chatbox 等）的 API Key 同样填服务器 config.json 里的 api_key。",
        "ssh -N -L 7863:127.0.0.1:7863 root@203.0.113.10",
      ],
      [
        "添加账号与验证",
        "　　服务启动后还需要把 WorkBuddy / CodeBuddy 账号接入账号池。\n1. 添加账号：打开面板 →「添加账号」→ 按页面提示在浏览器完成 OAuth 设备授权，成功后凭证写入 auths/ 目录并自动进入账号池。\n2. 避免双实例冲突：同一个 WorkBuddy 账号不要同时在本地和云服务器两个实例运行，否则 token 刷新会互相顶掉，也可能出现任务重复。\n3. 验证对话：先用 /v1/models 确认模型列表可返回，再用任意 OpenAI 兼容客户端发一条测试消息，确认账号池可用、日志无报错。\n4. 面板热修改：后续改 api_key 也可以在面板「配置」页保存，保存即生效，无需重启容器；改完后浏览器需要重新输入新 Key。",
        "面板 →「添加账号」→ 浏览器完成 OAuth 设备授权",
      ],
      [
        "修改 API Key 与安全注意",
        "　　如果 Key 曾经出现在聊天记录、截图或浏览器明文请求里，建议尽快更换。\n1. 命令行修改：在 /opt/wb2a 下把 config.json 的 api_key 字段替换成新值，然后执行 docker compose restart 使配置重新加载。\n2. 确认修改：用 grep 取出 api_key 并只保留前 8 位再打码，避免把完整 Key 打印到终端历史或日志里。\n3. 生成强随机 Key：推荐 openssl rand -hex 24，不要长期沿用示例值或出现在聊天里的 Key；api_key 也不要留空。\n4. 宝塔密码：若宝塔初始密码在聊天或截图里出现过，执行 bt 5 修改，并在不需要时关闭 8888 的安全组放行规则。",
        "openssl rand -hex 24     # 生成随机 API Key",
      ],
      [
        "HTTPS 与加密访问",
        "　　项目本身只提供 HTTP，要实现不明文传输有三条路，仍处于待配置状态。\n1. 域名 + Caddy 自动 HTTPS（标准做法）：购买域名并把 A 记录解析到服务器 IP；国内服务器用域名在 80/443 提供网站一般需要 ICP 备案；compose 端口改回 127.0.0.1:7863:7863，Caddyfile 写「example.com { reverse_proxy 127.0.0.1:7863 }」，安全组只开 80/443，访问 https://example.com/panel/，Base URL 用 https://example.com/v1，还可在反代层单独屏蔽 /panel/。\n2. 组网加密（不用域名、不用备案）：服务器和两台电脑都装 Tailscale / ZeroTier / 自建 WireGuard，加入同一虚拟内网；Docker 端口绑定虚拟网卡 IP 或用 tailscale serve 提供 HTTPS，两台电脑用虚拟内网地址访问，公网不暴露 7863。\n3. 裸 IP 自签证书不推荐：浏览器会报证书警告，OpenAI SDK 默认证书校验会直接失败，只适合临时调试。\n4. 选择顺序：长期自用优先 SSH 隧道或组网加密；需要给固定客户端提供稳定地址时再做域名 + HTTPS 反代。",
        "example.com { reverse_proxy 127.0.0.1:7863 }",
      ],
      [
        "日常维护与备份",
        "　　所有操作都在 /opt/wb2a 目录下执行。\n1. 更新镜像：docker compose pull && docker compose up -d；docker compose restart 用于重启服务。\n2. 查看日志：docker compose logs -f --tail 100。\n3. 数据备份：tar czf ~/wb2a-backup-$(date +%F).tar.gz auths data config.json；其中 auths 是账号凭证、data 是状态和日志、config.json 是配置，都属于敏感数据，备份文件注意保管不要提交到公开仓库。\n4. 服务器加固：root 密码改强、安全组按最小范围开放、定期 apt-get update && apt-get upgrade -y；宝塔面板只是辅助管理工具，本项目运行不依赖宝塔，不需要时可以停用并关闭 8888 规则。",
        "tar czf ~/wb2a-backup-$(date +%F).tar.gz auths data config.json",
      ],
      [
        "项目更新与部署同步",
        "　　服务器上的部署直接从 GitHub 拉源码和 GHCR 镜像，不依赖本地电脑上的项目目录；本地代码只用于自己开发。更新前先备份，auths/、data/、config.json 都持久化在宿主机，更新不会丢。\n　　上游项目发布新版本（最常见）：\n1. 先备份：cd /opt/wb2a && tar czf ~/wb2a-backup-$(date +%F).tar.gz auths data config.json。\n2. 拉取新镜像并重建容器：docker compose pull && docker compose up -d，不需要重新执行初始安装。\n3. 检查：docker compose ps 确认容器 Up，curl -s http://127.0.0.1:7863/healthz 返回正常，排错看 docker compose logs -f --tail 100。\n4. 同步源码（可选，上游改了配置项或挂载时做）：cd /opt/wb2a 后先 git checkout -- docker-compose.yml 还原本地端口修改，避免冲突；git pull --ff-only；SSH 隧道/反代模式再执行 sed -i 's#\"7863:7863\"#\"127.0.0.1:7863:7863\"#' docker-compose.yml，IP 直连模式保持默认即可，最后 docker compose up -d。\n5. 检查新配置项：diff -u config.example.json config.json，只把新增字段补进 config.json，不要覆盖已有 api_key，然后 docker compose restart。\n6. 固定版本与回滚：把 compose 里的镜像改为具体 tag（如 ghcr.io/misakano7545/workbuddy2api-panel:2026.11.1.905）可避免 latest 突变；回滚时改回上一个可用 tag 后执行 docker compose up -d，auths/ 和 config.json 不受影响。",
        "tar czf ~/wb2a-backup-$(date +%F).tar.gz auths data config.json",
      ],
      [
        "自己改了本地代码怎么部署",
        "　　不要直接在服务器上改源码，否则下次 git pull 会冲突。推荐把本地改动 commit 并 push 到自己的 GitHub fork，再让服务器从 fork 构建。\n1. 方式 A（推荐）：本地推送到自己的 fork 后，在服务器 /opt/wb2a 执行 git remote add fork https://github.com/yourname/workbuddy2api-panel.git（只需一次）、git fetch fork、git checkout -B deploy fork/main。\n2. 开启源码构建：编辑 docker-compose.yml，注释掉 image: ghcr.io/... 一行，取消 build: 段注释（context: .），然后执行 docker compose up -d --build。\n3. 后续更新自己的代码：git pull fork main && docker compose up -d --build。\n4. 方式 B（本地构建镜像再传服务器）：本地执行 docker build -t workbuddy2api-panel:local --build-arg APP_VERSION=dev .，docker save workbuddy2api-panel:local | gzip > wb2a-local.tar.gz，scp wb2a-local.tar.gz root@203.0.113.10:/opt/wb2a/；服务器在 /opt/wb2a 执行 gunzip -c wb2a-local.tar.gz | docker load，把 compose 的 image 改为 workbuddy2api-panel:local，再 docker compose up -d --no-build。\n5. 更新后验证：docker compose ps 与 curl -s http://127.0.0.1:7863/healthz；异常时看 docker compose logs --tail 200 或回滚镜像标签。",
        "docker compose pull && docker compose up -d",
      ],
      [
        "常见问题",
        "　　记录部署时实际遇到的几个坑和排查思路。\n1. 宝塔 8888 打不开：安全组没有放行 8888，或来源地址已经不是当前公网 IP，回控制台检查入方向规则。\n2. curl https://get.docker.com 报 Connection reset：当前网络访问该脚本不稳定，改用 Ubuntu 源 apt 安装 docker.io 与 docker-compose-v2。\n3. docker compose pull 卡在 ghcr.io：服务器直连 GitHub 容器仓库不稳定，可以重试或检查网络；仍不行时退回 GitHub Releases 的 linux-amd64.zip 二进制，用 systemd 托管运行。\n4. 面板提示「密钥无效或未填写」（401）：Key 填错或刚改过，填当前 /opt/wb2a/config.json 里的 api_key。\n5. 本地访问 127.0.0.1:7863 进的是旧实例：本地也跑着 wb2api，先退出本地实例，或把隧道本地端口换成 17863。\n6. IP 直连 7863 不通：依次检查 docker-compose.yml 是否为 7863:7863、是否重新执行 docker compose up -d、安全组是否放行 7863、ss -lntp | grep 7863 是否监听在 0.0.0.0。\n7. 容器写 auths/*.json.tmp 权限拒绝：宿主机 auths/、data/、config.json 的属主需要是 10001:10001。",
      ],
      [
        "安全清单",
        "　　这个项目的安全边界主要靠使用者自己守住。\n1. 仅限自己授权账号使用：不公开给陌生人、不做对外中转或售卖额度，避免上游风控封号，也符合项目作者的使用约定。\n2. 管理一个 Key 即全部权限：面板管理接口和 /v1/* 共用一个 api_key，拿到 Key 就能管理账号凭证，不要写进公开仓库、截图或聊天记录。\n3. 端口最小暴露：7863 与 8888 尽量不对 0.0.0.0/0 开放，公网访问优先 SSH 隧道或组网加密，其次才是 HTTPS 反代。\n4. 泄露后立即轮换：宝塔密码用 bt 5 改，API Key 改 config.json 后重启并重新验证客户端。",
        "凡是出现在聊天、截图里的密码和 Key，都当作已经泄露处理",
      ],
    ],
  },
  {
    title: "04｜GNM：Google 开源的高保真 3D 参数化人体模型",
    topic: 2,
    icon: "github",
    date: "2026-12-27",
    slug: "gh-gnm",
    image: "/covers/gnm-readme.png",
    intro: "Google 开源的 3D 参数化人体模型，支持头身建模与单目视频拟合。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/google/GNM。GNM 是 Google 开源的 3D 参数化人体模型生态，全称 Generative aNthropometric Model，发音同 genome。\n　　它的目标是最准确、最完整的参数化人体模型，把头部、全身统计形状模型与感知工具放进同一生态，服务计算机视觉、图形学与生成式 AI。\n1. 作者与许可：由 Google 官方发布，主语言为 Python，采用 Apache-2.0 许可证，商用与非商用均可。\n2. 热度数据：截至 2026-12-27 约 10,099 Star、933 Fork，本周新增 7,767 Star；最近推送于 2026-12-21。\n3. 生态组成：当前开源 GNM Head、GNM Body 预览与 GNM Prediction；2026-12-17 上线预测套件，2026-12-21 放出全身预览。",
        "GNM - pronounced as genome (/ˈdʒiː.noʊm/) in reference to the human genome - strives to be the most accurate and complete 3D parametric human model.",
      ],
      [
        "亮点一：单套网格覆盖皮肤、眼球、牙齿与舌头",
        "　　GNM Head 从大规模 3D 扫描数据学习而来，用同一套 17,821 顶点拓扑覆盖面部皮肤、眼球、上下牙弓与可动舌头，并把身份、表情和姿态拆成互不干扰的维度。\n1. 身份与表情：253 个身份分量（头 170、眼球 3、牙齿 80）与 383 个表情分量（左右眼各 100、下半脸 150、舌头 32、虹膜 1）解耦控制。\n2. 骨骼驱动：颈部、头部与双眼共 4 个关节的线性混合蒙皮骨架，可控制转头、转眼与面部动画。\n3. 语义采样：预训练的 ExpressionSampler 与 IdentitySampler 支持按 happy、surprise 等表情或性别、族裔属性生成参数。\n4. 多框架：提供 NumPy、JAX、PyTorch、TensorFlow 原生后端，并带 UDIM 贴图布局。",
        "GNM Head is an anatomically grounded 3D parametric statistical model learned from a large dataset of 3D scans, engineered for fine-grained, disentangled control over facial identity, expression, and articulated pose.",
      ],
      [
        "亮点二：全身预览与单目视频拟合的感知栈",
        "　　2026 年 12 月新增的 GNM Body 把身体、头部和双手统一进一个模型，GNM Prediction 则把单目图像和视频转成带表情的 3D 头部网格。\n1. 全身预览：GNM Body 采用 37,105 顶点拓扑，352 维身份参数分 61 个骨骼比例与 291 个表面模式，复用 383 维表情并配 64 个控制关节，当前为不含姿态修正层的纯线性模型。\n2. 关键点与拟合：GNM Landmarks Regressor 预测 729 个 2D 关键点及不确定度；GNM Mesh Regressor 前馈预测初始参数，JAX 版 Fitter 再结合重投影、解剖约束与时间平滑精修。\n3. 模型体积：关键点模型有 vit_large（约 1.6GB）和轻量 edge_xxs（约 33MB）两档预设，网格回归模型约 1.9GB，覆盖单图、多图与视频。\n4. 驱动 XR：OpenXR Mapper 用约 2.7MB 的 TFLite 模型把 383 维表情映射为 68 个标准 OpenXR blendshape，可直接驱动 XR 运行时与 3D 绑定。",
        "GNM Prediction is an open-source inference and optimization suite for the GNM Ecosystem. It converts unconstrained RGB images and monocular video into expressive 3D GNM Head meshes.",
      ],
      [
        "快速上手",
        "　　仓库分为 gnm/shape 与 gnm/prediction 两个包：前者存放形状模型、变形骨架与语义采样，后者包含 models、predictors、fitter 与 conversion。\n　　核心文件包括 gnm_numpy.py（主实现）、gnm_pytorch.py、gnm_jax.py、gnm_tensorflow.py 与 semantic_sampler.py，官方还提供多个 demo 笔记本。\n1. 准备环境：需要 Python 3.12+，建议运行 mamba create -n gnm python=3.12 创建并激活虚拟环境。\n2. 安装：克隆仓库后运行 pip install -e \".[all]\" 安装完整生态，只做预测可用 \".[predict-all]\"。\n3. 依赖：Mitsuba 渲染需要 LLVM（Windows 可装 libllvm-c19），视频示例需 ffmpeg；模型权重首次使用时自动下载并缓存。\n4. 示例：官方提供 gnm_head_demo.ipynb、semantic_gnm_demo.ipynb 与可在线运行的 gnm_prediction_demo.ipynb，官网还有交互式演示。",
        "pip install -e \".[all]\"",
      ],
      [
        "适合谁 / 注意事项",
        "　　GNM 适合数字人、虚拟形象、面部动捕与 XR 角色开发者，也适合计算机视觉与生成式 AI 研究者。\n1. 预览状态：GNM Body 仍为预览版且不含姿态修正层，GNM Prediction 的技术报告标注即将发布，接口与权重后续可能调整。\n2. 资源门槛：默认 vit_large 权重约 1.6GB 与 1.9GB，加上 LLVM、Mitsuba 配置，对磁盘和内存有一定要求；轻量场景可改用 edge_xxs。\n3. 许可与隐私：Apache-2.0 允许商用，学术用途需按 README 引用；官方仅用经同意或合成数据，预测参数不是唯一身份标识。\n4. 社区状态：仓库有 77 个开放 Issue，仍处早期；权重依赖外部 CDN，离线需手动下载后通过 from_custom_file 加载。",
        "The ecosystem is released under the Apache 2.0 permissive license suitable for both non-commercial and commercial applications.",
      ],
    ],
  },
  {
    title: "03｜cinetic：让编程代理制作电影级产品动效",
    topic: 2,
    icon: "github",
    date: "2026-12-26",
    slug: "gh-cinetic",
    image: "/covers/cinetic-readme.png",
    intro: "面向编程代理的动效设计技能，可制作并交付可编辑的产品影片。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/Leonxlnx/cinetic。Cinetic 是一套供 coding agent 使用的 motion design skill，用户给出发布、功能演示、产品更新或解释类影片的需求，代理可借助 Cinetic Studio 编写脚本、制作动画、剪辑并检查导出，最后交付影片和可修改的代码。\n　　它把动效设计从手工逐帧制作转成可由代理协助完成的代码工作流，同时保留项目源文件，方便团队继续调整。\n1. 技术与许可：仓库主语言为 TypeScript，采用 MIT 许可证；主题包括 agent skills、launch video 与 Remotion。\n2. 热度与活跃度：截至 2026-12-26，仓库有 12,738 Star、793 Fork，本周新增 9,476 Star；创建于 2026-09-28，最近推送于 2026-12-19。\n3. 项目版本：README 介绍的是 Cinetic v3，并提供 Studio 技能、示例剪辑和现场指南入口。",
        "Cinematic launch films and motion design from code, directed by your coding agent.",
      ],
      [
        "亮点一：从创意简报到可编辑影片",
        "　　Cinetic Studio 不只输出一段成片，也把脚本、动画与剪辑组织成可继续编辑的代码项目。README 展示的示例覆盖产品发布、功能说明和概念解释，使用者可以通过自然语言简报指定时长、画幅和表达重点。\n1. 先明确叙事：代理可根据简报写脚本，也能先排练旁白节奏，帮助判断画面何时切换、哪些文字需要停留。\n2. 用代码表达动效：项目提供排版、运动和合成效果的指导与可运行示例，包含基线、轮廓、间距、遮罩和时间控制等制作细节。\n3. 交付源文件：成片之外还保留代码，适合后续改文案、换配色或调整镜头，而不必把每次修改都当作一次不可编辑的导出。",
        "You get the film and the code to change it.",
      ],
      [
        "亮点二：把节奏与合成检查纳入流程",
        "　　动效是否清楚，往往取决于镜头节奏、文字可读性和声音层次。Cinetic 的 Studio 资料把这些判断拆成可检查的制作步骤，并提供本地工具配合渲染与复核。\n1. 视觉组织：方向指南覆盖标题排版与运动，以及镜头之间如何通过八种合成效果衔接；效果参考包含示例、遮罩和时间参数。\n2. 节奏复核：工具可以排练文字、比较两个时刻、检查较弱的片段，并在单张画面上试听音乐与音效的响度关系。\n3. 导出检查：README 提到对交付文件进行复核，贡献测试也覆盖合成器、文字、音频比较、编码和导出检查。具体成片仍需按项目需求判断，工具不会替代创作者的审美取舍。",
        "A local listening room for matching levels, switching tracks and checking effects alone.",
      ],
      [
        "快速上手",
        "　　仓库将技能、文档和示例分开：skills/cinetic-studio/ 是 Studio 技能及参考资料，docs/ 提供设置与现场指南，examples/ 展示可研究或继续编辑的剪辑。README 也给出了独立技能与代理插件两种接入方式。\n1. 独立安装：在终端运行 npx skills add Leonxlnx/cinetic --skill cinetic-studio，将 Studio 技能加入支持的代理环境。\n2. Codex CLI：依次运行 codex plugin marketplace add Leonxlnx/cinetic 和 codex plugin add cinetic@cinetic。\n3. 本地渲染：项目内置工具需要 Python 3.10+，并要求 FFmpeg 带 libx264 与 ffprobe；完整工具依赖可用 python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless 安装。\n4. 试跑效果：安装可选依赖后，可运行 python skills/cinetic-studio/scripts/fx_preview.py --sheet out/FX.png --movie out/FX.mp4 生成静音预览与联系表，再用 tempo.py 分析节奏。",
        "npx skills add Leonxlnx/cinetic --skill cinetic-studio",
      ],
      [
        "适合谁 / 注意事项",
        "　　Cinetic 适合需要频繁制作产品发布片、功能演示或解释动画的开发者与设计团队，也适合希望让编程代理参与动效制作、同时保留源码可编辑性的用户。\n1. 环境要求：仅安装 Studio 技能与运行本地渲染工具是两件事；本地工具需要 Python 3.10+、FFmpeg 及相应 Python 包。\n2. \n3. 版权留意：README 提醒 Studio 声音目录链接到各自条款下的录音，使用时需要逐项检查许可，并按要求署名；展示影片和第三方素材也与技能包许可分开。",
      ],
    ],
  },
  {
    title: "02｜Argus：用 Rust 与 GPUI 打造的现代 Windows 任务管理器",
    topic: 2,
    icon: "github",
    date: "2026-12-25",
    slug: "gh-argus",
    image: "/covers/argus-readme.png",
    intro: "Rust 与 GPUI 打造的现代 Windows 任务管理器，比系统版更快更全。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/Ray-lea/Argus。Argus 是一个面向 Windows 10/11 的现代开源任务管理器，用 Rust 直接调用 Windows 原生接口采集数据，界面基于 GPUI Kit 原生组件构建。\n　　它主要解决系统任务管理器切换页面与排序偏慢、历史曲线只能看最近 60 秒、缺少 CPU 温度与磁盘健康等硬件信息，以及排查文件占用和端口连接还要另开资源监视器的问题。\n1. 技术栈与许可：主语言为 Rust，采用 AGPL-3.0-or-later 许可证，Cargo.toml 中工作区版本为 0.9.2。\n2. 热度数据：截至 2026-12-25，仓库共获得 35,891 Star、1,168 Fork，GitHub Trending 本周新增 11,651 Star；创建于 2026-10-12，最近推送时间为 2026-12-24，官网为 https://argustask.com。\n3. 作者与认可：项目由 GitHub 用户 Raylea（@Ray-lea）发起和维护，其 2022 年 3 月加入 GitHub，目前有 6 个公开仓库、223 名关注者；README 以 Argus 贡献者名义署名并致谢 LINUX DO 社区，项目入选 GPUI Kit 官方精选应用与阮一峰《科技爱好者周刊》第 422 期。",
        "Argus 采用 Rust 直接调用 Windows 原生接口，基于 GPUI Kit 原生组件构建界面，图表曲线随屏幕刷新率连续流动。项目名称取自希腊神话中的百眼巨人阿尔戈斯（Argus Panoptes）。",
      ],
      [
        "亮点一：原生 GPU 界面与 30 天历史回溯",
        "　　和系统任务管理器只能看最近 60 秒性能曲线不同，Argus 默认保留 30 天的资源占用历史。\n　　在历史页选定时间范围后，单击曲线上任意时刻就能看到当时最忙的进程，适合事后排查「昨天下午电脑为什么变卡」。\n1. 响应更快：README 给出的空闲电脑实测中，页面切换与排序耗时 28–52 ms（系统任务管理器为 127–871 ms），冷启动 739 ms（系统任务管理器为 2970 ms）；电脑繁忙时系统任务管理器排序要等 2.5 秒，Argus 仍在 100 ms 以内。\n2. 流畅实现：采样线程按前台、最小化或托盘状态选择间隔，产出不可变的 Arc<Snapshot> 交给界面层；视图模型用零拷贝索引组织进程分组与树结构，曲线按采样时间戳和显示节拍绘制并复用缓存纹理。\n3. 进程管理：进程页支持按应用、进程树、列表或分布四种视图查看，可多选批量结束进程树、调整优先级与 CPU 核心、检查进程的句柄、模块与线程，并在名称旁标出 32 位、未签名、未响应与疑似资源泄漏的程序。",
        "表中耗时为空闲电脑上从单击（冷启动从启动程序）到窗口完整显示目标画面的中位数。电脑繁忙时差距更大：系统任务管理器排序要等 2.5 秒，Argus 仍在 100 ms 以内。",
      ],
      [
        "亮点二：一体化排查与本地 AI 只读访问",
        "　　Argus 把平时分散在多个 Windows 工具里的排查能力收进了一个窗口。\n1. 占用与连接：把文件或文件夹拖进窗口就能列出占用它的进程；连接页可按端口搜索监听与连接中的进程并直接断开。\n2. 系统管理：进程右键可设置优先级、开启效率模式，或添加每次启动自动生效的规则；服务与启动项页可启停服务、修改启动类型、禁用启动项，并列出非系统计划任务。\n3. 硬件与签名：通过可选特权服务和固定的 PawnIO 签名驱动读取 CPU 温度与功耗，提供磁盘健康与 SMART 属性；更新包使用 ML-DSA-65 后量子签名校验。\n4. 替换任务管理器：可通过 IFEO 机制替换系统任务管理器并响应 Ctrl+Shift+Esc，但仅在发布版且特权服务已授权给当前账户时开放，检测到已有调试器配置会拒绝启用并保留原生回退。\n5. 本地 AI 访问：本机 AI 客户端可通过 MCP 只读查询进程、性能、历史记录、服务与启动项，该功能默认关闭；配合桌面监控、任务栏监控与托盘 CPU 占用图标，让 AI 基于本机真实数据回答资源占用问题。",
        "本机的 AI 客户端可通过 MCP 只读查询进程、性能、历史记录、服务与启动项，默认关闭",
      ],
      [
        "快速上手",
        "　　仓库按职责拆成多个 crate 与工具。\n1. 核心 crate：crates/argus-core 负责领域模型、Windows 原生采集、历史记录与系统操作；crates/argus-service 承载可选特权服务、固定传感器模块与任务管理器辅助程序。\n2. 界面与支撑：crates/argus-app 负责采样调度、设置、界面偏好与任务启动等编排；crates/argus-view-logic 存放不依赖 GPUI 与系统接口的纯界面逻辑；crates/argus-update-signature 与 crates/argus-plugin 分别处理更新签名和语言插件格式。\n3. 桌面端与资源：桌面界面位于 src-gpui，入口与核心文件包括 src-gpui/src/main.rs、sampler.rs、hotkey.rs、settings.rs 和 updater.rs；resources 存放应用元数据、图标、主题与硬件指标定义，tools 提供窗口捕获探针、发布签名工具和插件命令行。\n4. 安装与构建：普通用户可直接从 GitHub Releases 或官网下载安装版或免安装版；想从源码构建，需要 Rust stable MSVC 工具链 1.100.0 及以上、Node.js 26.15.0 及以上的 26.x 或 24.24.0 及以上的 24.x LTS、pnpm 12.30.1，以及勾选「使用 C++ 的桌面开发」工作负载的 Visual Studio Build Tools，随后在仓库根目录用 PowerShell 运行开发模式或发布构建命令。\n5. 常用快捷键：Ctrl+Alt+Esc 显示或隐藏窗口、Ctrl+1 到 Ctrl+9 切换页面、Ctrl+F 搜索当前页面，以及 Alt+E 或 Delete 结束进程。",
        ".\\start.bat build     # 发布构建：生成 target\\release\\argus.exe",
      ],
      [
        "适合谁 / 注意事项",
        "　　Argus 适合对系统响应速度和监控信息有要求的 Windows 10/11 用户、需要排查资源占用、端口占用或文件占用问题的开发者，以及希望让本地 AI 客户端通过 MCP 查询本机性能与历史数据的用户。\n1. 系统要求：只支持 Windows 10 22H2（内部版本 19045）及以上版本（含 Windows 11）的 x64 与 ARM64 架构，并要求支持 DirectX 11 的图形设备与驱动。\n2. 许可与权限：项目采用 AGPL-3.0-or-later 许可证，如需在自有产品中集成要留意开源协议义务；替换系统任务管理器需要管理员授权且仅限发布版，开启前会校验 IFEO 注册表项。\n3. 硬件覆盖：CPU 温度、功耗等内核传感器读数依赖可选的 PawnIO 签名驱动与特权服务，当前硬件覆盖范围仍在扩展。\n4. 迭代状态：项目仍处于 0.9.x 快速迭代阶段，仓库现有 213 个开放 Issue，路线图还列出硬件传感器扩展与快捷键扩展两项待办。\n5. 隐私：进程、硬件、网络连接与历史数据均在本机处理，设置、历史记录和诊断日志保存在本机，不含使用行为遥测、广告追踪或自动崩溃上报。",
        "**操作系统**：Windows 10 22H2（内部版本 19045）及以上版本（含 Windows 11），支持 x64 与 ARM64 架构",
      ],
    ],
  },
  {
    title: "01｜Freefall：可用任意模型驱动的开源语音与屏幕代理",
    topic: 2,
    icon: "github",
    date: "2026-12-24",
    slug: "gh-freefall",
    image: "/covers/freefall-readme.png",
    intro: "开源桌面语音与屏幕代理，说话即可让 AI 自动操作电脑。",
    sections: [
      [
        "项目速览",
        "　　仓库地址：https://github.com/walidboulanouar/freefall。Freefall 是一个运行在桌面的开源语音与屏幕代理，定位为 OpenAI Skydive 的开源替代：你开口说出想做的事，它一边观察屏幕，一边自己移动鼠标、敲键盘完成操作。\n　　它解决的是桌面操作需要手动逐步点击，而现有 computer-use 工具又常被单一模型厂商绑定的问题。\n1. 技术栈与许可：主语言为 Python，macOS 端使用 Swift 与 SwiftUI 构建原生菜单栏应用，Windows 与 Linux 客户端使用 Rust，采用 MIT 许可证。\n2. 热度数据：截至 2026-12-24，仓库共获得 42,362 Star、7,069 Fork，创建于 2026-12-15，最近推送时间为 2026-12-24。\n3. 作者信息：Walid Boulanouar（GitHub @walidboulanouar）常驻法国巴黎，个人简介写着「Building agents more than you can count」，目前有 381 个公开仓库、1,528 名关注者，2020 年加入 GitHub，个人站点为 ayautomate.com。",
        "The #1 open-source alternative to OpenAI Skydive. Talk, it clicks.",
      ],
      [
        "亮点一：边听边做的流式执行架构",
        "　　和常见的「先截图、等完整计划、再批量执行」的 computer-use 代理不同，Freefall 把一次任务拆成了边听边做的流式管线。\n1. 逐行执行：屏幕流只在画面变化时发送并附带时间戳，语音在说话过程中就被逐段识别；规划模型每写出一行命令（click、type、press、drag、scroll 等）就立刻交给执行器运行，而不是等整段计划生成完再动手。\n2. 快速决策模型：单独拆出一个快速决策模型，负责「这句话是不是对我说的、这一步完成了吗、这个动作有没有风险、计划是否过期」这类高频判断，让大模型只专注规划；安全闸门在每条命令到达时同步检查风险，因此确认流程不会卡住流式执行。\n3. 本地即时命令：滚动、切换标签、缩放、点击、输入、打开 Safari 等高频动作内置无需调用模型的即时命令，约 1 毫秒即可执行，超出命令语法的请求才交给模型。\n　　这套「流式逐行执行 + 快速决策模型 + 本地即时命令」的组合，是它区别于多数先截图后规划工具的关键。",
        "Commands run as they stream. The planner writes one command per line (click, type, press, drag, scroll, ...) and each line runs the moment it is complete.",
      ],
      [
        "亮点二：任意模型接入与本地优先的安全边界",
        "　　第二个核心特色是彻底的模型无关架构与本地优先的安全边界。\n1. 任意模型：不绑定任何模型厂商，用一条 vendor:model 字符串就能指定规划模型，支持 OpenAI、Anthropic、Google Gemini、OpenRouter、DeepSeek、Ollama、LM Studio、vLLM 以及任何 OpenAI 兼容服务；如果已经登录 Codex CLI，还可以直接用 chatgpt: 走 ChatGPT 套餐而无需 API Key，所有适配器都是轻量的 HTTP 客户端而不是厂商 SDK。\n2. 本地语音：使用 --stt whisper-local 或在设置中开启「Voice stays on this Mac」后，语音转文字会在 127.0.0.1 的本地 Whisper 服务上完成，其他主机、重定向和代理请求都会被拒绝。\n3. 隐私确认：发送任何画面之前会明确列出哪些托管服务会看到屏幕与语音并征得同意，密码框内容永远不读取。\n4. 安全闸门：每条动作都必须经过同一条安全闸门，发送、删除、支付或输入密码前征求确认；默认以后台模式运行，一秒内连按两次 Esc 可随时停止，命令行不加 --live 时始终保持演练模式。\n5. MCP 接入：提供 freefall mcp，让 Claude Code、Codex、Cursor 等其他代理通过同一套安全闸门观察屏幕和下发指令。",
        "One vendor:model string picks the planner: OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio, vLLM or any OpenAI-compatible server. Or your ChatGPT plan, with no API key, through the Codex CLI you already signed in with. No vendor SDKs; every adapter is a thin HTTP client.",
      ],
      [
        "快速上手",
        "　　仓库按大脑、客户端与协议分层。\n1. Python brain：src/freefall/ 是 Python 编写的 brain，包含 CLI 入口 cli.py、规划循环 brain/loop.py 与提示词 brain/prompt.py、决策模型 decide/、模型适配器 providers/、屏幕采集 capture/、语音输入 audio/、安全闸门 safety/gate.py、动作执行器 act/executor.py、本地 WebSocket 服务 server/session.py 与 MCP 服务 mcp/。\n2. macOS 客户端：app/ 是 macOS 菜单栏应用与无界面客户端（Swift/SwiftUI，核心状态在 Sources/FreefallApp/AppState.swift）。\n3. 跨平台协议：clients/ 是 Rust 实现的跨平台客户端与共享协议层（核心执行逻辑在 clients/core/src/runner.rs），protocol/ 存放 WebSocket 协议规范，tests/ 覆盖离线测试。\n　　macOS 一行安装命令如下（脚本会先校验 SHA-256 且无需 sudo）；也可从源码构建：先执行 git clone https://github.com/walidboulanouar/freefall && cd freefall，再执行 make app（会在 .venv 中装好 Python brain 并生成 Freefall.app）和 open app/build/Freefall.app。\n　　首次运行与接入模型：\n1. 首次启动可以先点「See it work first」运行无需模型和密钥的演练，或终端执行 make demo 做离线演练、make doctor 检查缺失的权限与配置。\n2. 想接入真实模型时，在弹窗里选模型并粘贴 Key（保存在登录钥匙串），或先用 freefall run --dry-run --text \"search for Jev in the browser\" --provider openrouter:anthropic/claude-haiku-5.5 --decider openai:gpt-6-luna 在终端预览它准备执行的步骤。",
        "curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh",
      ],
      [
        "适合谁 / 注意事项",
        "　　Freefall 适合希望让 AI 直接代操作桌面、又不愿被单一模型厂商绑定的用户，也适合想通过 MCP 让 Claude Code、Codex、Cursor 等代理获得屏幕观察与操作能力的开发者。\n1. 版本与平台：截至 2026-12-24 最新版本为 0.3.1（0.3.0 的修复版）；macOS 端要求 macOS 14 及以上且仅支持 Apple Silicon，Intel Mac 不受支持。\n2. macOS 签名：macOS 应用尚未使用 Apple Developer ID 签名，首次从 DMG 打开需在「系统设置 → 隐私与安全性」里点击「仍要打开」；一行安装脚本会先校验 SHA-256 并清除隔离标记来跳过这一步。\n3. Windows 与 Linux：Windows 的 MSI 安装包尚未签名，Windows 与 Linux 目前均为预览版。\n4. Live 模式：Live 模式仍是预览功能，README 说明 OpenAI Realtime 后端尚未对真实 API 运行验证；开启 Live 模式会把语音和整块屏幕持续发送给实时模型，敏感场景建议关闭或改用 Private 模式。\n5. 安全默认值：应用默认以后台模式运行，只在发送、删除、支付或输入密码前征求确认，一秒内连按两次 Esc 可随时停止，命令行不加 --live 时始终保持演练模式。",
        "The app acts in Background mode by default and asks only before sending, deleting, paying or entering a password. Esc twice stops everything. The command line stays dry-run unless you pass --live.",
      ],
    ],
  },
];
export const notes = [...feishu, ...local].sort((a, b) =>
  (b.date || "").localeCompare(a.date || ""),
);
export function link(n: Note) {
  if (n.url && new URL(n.url).protocol === "https:") return n.url;
  if (n.slug) return `/notes/${n.slug}/`;
  throw Error(`请检查文章链接：${n.title}`);
}
export const siteTopics = [
  { name: "学习", icon: GraduationCap, tone: "blue" },
  { name: "工具", icon: Wrench, tone: "green" },
  { name: "有趣", icon: Gamepad2, tone: "orange" },
];
export type Site = {
  name: string;
  desc: string;
  url: string;
  topic: number;
  icon?: string;
};
export const sites: Site[] = [
  {
    name: "小林coding",
    desc: "从图解计算机到后端面试全攻略",
    url: "https://xiaolincoding.com/",
    topic: 0,
  },
  {
    name: "CS-Notes",
    desc: "技术面试必备的计算机基础知识，涵盖算法、操作系统、网络与数据库",
    url: "https://www.cyc2018.xyz/#/",
    topic: 0,
  },
  {
    name: "前端森林",
    desc: "前端开发资源导航，收录常用工具、开源项目与学习站点",
    url: "https://fesites.netlify.app/",
    topic: 0,
  },
  {
    name: "前端进阶之旅",
    desc: "前端求职面试刷题宝典，覆盖基础、进阶、高频、手写题与面经",
    url: "https://interview.poetries.top/",
    topic: 0,
  },
  {
    name: "The Useless Web",
    desc: "随机跳转到一个无用但有趣的网站",
    url: "https://theuselessweb.com/",
    topic: 2,
  },
  {
    name: "This Person Does Not Exist",
    desc: "每次打开生成一张不存在的 AI 人脸",
    url: "https://thispersondoesnotexist.com/",
    topic: 2,
  },
  {
    name: "Earth Nullschool",
    desc: "实时查看全球风场、洋流与空气质量",
    url: "https://earth.nullschool.net/",
    topic: 2,
  },
  {
    name: "A Soft Murmur",
    desc: "自由混合雨声、雷声等环境音",
    url: "https://asoftmurmur.com/",
    topic: 2,
  },
];
