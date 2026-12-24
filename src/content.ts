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
        "　　仓库地址：https://github.com/walidboulanouar/freefall，Freefall 是一个运行在桌面的开源语音与屏幕代理，定位为 OpenAI Skydive 的开源替代：你开口说出想做的事，它一边观察屏幕，一边自己移动鼠标、敲键盘完成操作，解决的是桌面操作需要手动逐步点击、而现有 computer-use 工具又常被单一模型厂商绑定的问题。项目主语言为 Python，macOS 端使用 Swift 与 SwiftUI 构建原生菜单栏应用，Windows 与 Linux 客户端使用 Rust，采用 MIT 许可证；截至 2026-12-24，仓库共获得 42,362 Star、7,069 Fork，创建于 2026-12-15，最近推送时间为 2026-12-24。作者 Walid Boulanouar（GitHub @walidboulanouar）常驻法国巴黎，个人简介写着「Building agents more than you can count」，目前有 381 个公开仓库、1,528 名关注者，2020 年加入 GitHub，个人站点为 ayautomate.com。",
        "The #1 open-source alternative to OpenAI Skydive. Talk, it clicks.",
      ],
      [
        "亮点一：边听边做的流式执行架构",
        "　　和常见的「先截图、等完整计划、再批量执行」的 computer-use 代理不同，Freefall 把一次任务拆成了边听边做的流式管线：屏幕流只在画面变化时发送并附带时间戳，语音在说话过程中就被逐段识别，规划模型每写出一行命令（click、type、press、drag、scroll 等）就立刻交给执行器运行，而不是等整段计划生成完再动手。它还单独拆出一个快速决策模型，负责「这句话是不是对我说的、这一步完成了吗、这个动作有没有风险、计划是否过期」这类高频判断，让大模型只专注规划；安全闸门在每条命令到达时同步检查风险，因此确认流程不会卡住流式执行。对于滚动、切换标签、缩放、点击、输入、打开 Safari 等高频动作，Freefall 内置了无需调用模型的即时命令，约 1 毫秒即可执行，超出命令语法的请求才交给模型——这套「流式逐行执行 + 快速决策模型 + 本地即时命令」的组合，是它区别于多数先截图后规划工具的关键。",
        "Commands run as they stream. The planner writes one command per line (click, type, press, drag, scroll, ...) and each line runs the moment it is complete.",
      ],
      [
        "亮点二：任意模型接入与本地优先的安全边界",
        "　　第二个核心特色是彻底的模型无关架构与本地优先的安全边界：Freefall 不绑定任何模型厂商，用一条 vendor:model 字符串就能指定规划模型，支持 OpenAI、Anthropic、Google Gemini、OpenRouter、DeepSeek、Ollama、LM Studio、vLLM 以及任何 OpenAI 兼容服务；如果已经登录 Codex CLI，还可以直接用 chatgpt: 走 ChatGPT 套餐而无需 API Key，所有适配器都是轻量的 HTTP 客户端而不是厂商 SDK。隐私方面，使用 --stt whisper-local 或在设置中开启「Voice stays on this Mac」后，语音转文字会在 127.0.0.1 的本地 Whisper 服务上完成，其他主机、重定向和代理请求都会被拒绝；它会在发送任何画面之前明确列出哪些托管服务会看到屏幕与语音并征得同意，密码框内容永远不读取。此外，每条动作都必须经过同一条安全闸门：发送、删除、支付或输入密码前征求确认，默认以后台模式运行，一秒内连按两次 Esc 可随时停止，命令行不加 --live 时始终保持演练模式；它还提供 freefall mcp，让 Claude Code、Codex、Cursor 等其他代理通过同一套安全闸门观察屏幕和下发指令。",
        "One vendor:model string picks the planner: OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio, vLLM or any OpenAI-compatible server. Or your ChatGPT plan, with no API key, through the Codex CLI you already signed in with. No vendor SDKs; every adapter is a thin HTTP client.",
      ],
      [
        "快速上手",
        "　　仓库按大脑、客户端与协议分层：src/freefall/ 是 Python 编写的 brain，包含 CLI 入口 cli.py、规划循环 brain/loop.py 与提示词 brain/prompt.py、决策模型 decide/、模型适配器 providers/、屏幕采集 capture/、语音输入 audio/、安全闸门 safety/gate.py、动作执行器 act/executor.py、本地 WebSocket 服务 server/session.py 与 MCP 服务 mcp/；app/ 是 macOS 菜单栏应用与无界面客户端（Swift/SwiftUI，核心状态在 Sources/FreefallApp/AppState.swift），clients/ 是 Rust 实现的跨平台客户端与共享协议层（核心执行逻辑在 clients/core/src/runner.rs），protocol/ 存放 WebSocket 协议规范，tests/ 覆盖离线测试。README 给出的 macOS 一行安装命令如下，脚本会先校验 SHA-256 且无需 sudo；也可以从源码构建：先执行 git clone https://github.com/walidboulanouar/freefall && cd freefall，再执行 make app（会在 .venv 中装好 Python brain 并生成 Freefall.app）和 open app/build/Freefall.app。首次启动可以先点「See it work first」运行无需模型和密钥的演练，或终端执行 make demo 做离线演练、make doctor 检查缺失的权限与配置；想接入真实模型时，在弹窗里选模型并粘贴 Key（保存在登录钥匙串），或先用 freefall run --dry-run --text \"search for Jev in the browser\" --provider openrouter:anthropic/claude-haiku-5.5 --decider openai:gpt-6-luna 在终端预览它准备执行的步骤。",
        "curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh",
      ],
      [
        "适合谁 / 注意事项",
        "　　Freefall 适合希望让 AI 直接代操作桌面、又不愿被单一模型厂商绑定的用户，也适合想通过 MCP 让 Claude Code、Codex、Cursor 等代理获得屏幕观察与操作能力的开发者。需要注意：截至 2026-12-24 最新版本为 0.3.1（0.3.0 的修复版），macOS 端要求 macOS 14 及以上且仅支持 Apple Silicon，Intel Mac 不受支持；macOS 应用尚未使用 Apple Developer ID 签名，首次从 DMG 打开需在「系统设置 → 隐私与安全性」里点击「仍要打开」，而一行安装脚本会先校验 SHA-256 并清除隔离标记来跳过这一步。Windows 的 MSI 安装包尚未签名，Windows 与 Linux 目前均为预览版；Live 模式也仍是预览功能，README 说明 OpenAI Realtime 后端尚未对真实 API 运行验证。安全上，应用默认以后台模式运行，只在发送、删除、支付或输入密码前征求确认，一秒内连按两次 Esc 可随时停止，命令行不加 --live 时始终保持演练模式；开启 Live 模式会把语音和整块屏幕持续发送给实时模型，敏感场景建议关闭或改用 Private 模式。",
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
    name: "ChatGPT",
    desc: "对话、写作与研究",
    url: "https://chatgpt.com/",
    topic: 0,
    icon: "openai",
  },
  {
    name: "Claude",
    desc: "长文阅读与分析",
    url: "https://claude.ai/",
    topic: 0,
    icon: "claude-color",
  },
  {
    name: "Gemini",
    desc: "多模态 AI 助手",
    url: "https://gemini.google.com/",
    topic: 0,
    icon: "gemini-color",
  },
  {
    name: "DeepSeek",
    desc: "推理与问答",
    url: "https://chat.deepseek.com/",
    topic: 0,
    icon: "deepseek-color",
  },
  {
    name: "Cursor",
    desc: "AI 代码编辑器",
    url: "https://cursor.com/",
    topic: 1,
    icon: "cursor",
  },
  {
    name: "Codex",
    desc: "编程智能体",
    url: "https://chatgpt.com/codex",
    topic: 1,
    icon: "codex-color",
  },
  {
    name: "GitHub",
    desc: "开源项目与代码协作",
    url: "https://github.com/",
    topic: 1,
    icon: "github",
  },
  {
    name: "飞书知识库",
    desc: "文档整理与团队协作",
    url: "https://www.feishu.cn/product/wiki",
    topic: 1,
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
