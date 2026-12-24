import { Sparkles, BookOpen, Flame, Layers3 } from "lucide-astro";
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
  {
    title: "飞书官方指南：如何对外分享知识库",
    topic: 1,
    intro: "设置只读访问，确认哪些页面会随知识库一起开放。",
    icon: "book",
    url: "https://www.feishu.cn/hc/zh-CN/articles/328843312369-对外分享知识库整体",
  },
];
const local: Note[] = [
  {
    title: "Freefall：可用任意模型驱动的开源语音与屏幕代理",
    topic: 2,
    icon: "github",
    date: "2026-12-24",
    slug: "gh-freefall",
    image: "/covers/freefall-readme.png",
    intro: "开源桌面语音与屏幕代理，说话即可让 AI 自动操作电脑。",
    sections: [
      [
        "项目速览",
        "Freefall 是一个运行在桌面的开源语音与屏幕代理，定位为 OpenAI Skydive 的开源替代：你开口说出想做的事，它一边观察屏幕，一边自己移动鼠标、敲键盘完成操作。项目主语言为 Python，macOS 端用 Swift 与 SwiftUI 构建原生菜单栏应用，采用 MIT 许可证，支持 macOS、Windows 和 Linux（后两者为预览版）。截至 2026-12-24，仓库共获得 42,328 Star、7,068 Fork，创建于 2026-12-15，最近推送时间为 2026-12-24，迭代非常活跃。仓库地址：https://github.com/walidboulanouar/freefall",
        "The #1 open-source alternative to OpenAI Skydive. Talk, it clicks.",
      ],
      [
        "亮点一：边听边做的流式执行架构",
        "Freefall 同时接入屏幕画面和语音两路输入：屏幕流只在画面变化时发送并附带时间戳，语音在说话过程中就会被逐段识别，请求一说完代理立即开始行动。规划模型每写出一行命令（如 click、type、press、drag、scroll）就立刻交给执行器运行，而不是等整段计划生成完毕。至于「这句话是不是对我说的、这一步完成了吗、这个动作有没有风险、计划是否过期」这类快速判断，会交给一个专门的决策模型处理，让大模型只专注于规划。",
        "The planner writes one command per line (click, type, press, drag, scroll, ...) and each line runs the moment it is complete.",
      ],
      [
        "亮点二：任意模型接入与本地语音",
        "它不绑定任何一家模型厂商：用一条 vendor:model 字符串就能指定规划模型，支持 OpenAI、Anthropic、Google Gemini、OpenRouter、Ollama、LM Studio、vLLM 以及任何 OpenAI 兼容服务，也可以用已登录的 Codex CLI 直接走 ChatGPT 套餐而无需 API Key，所有适配器都只是轻量的 HTTP 客户端。隐私方面，开启 --stt whisper-local 后语音转文字在 127.0.0.1 的本地 Whisper 服务上完成，其他主机、重定向和代理请求都会被拒绝。此外，滚动、切换标签、缩放、点击、输入、打开 Safari 等高频指令无需调用模型，约 1 毫秒内即可执行。",
        "One vendor:model string picks the planner: OpenAI, Anthropic, Gemini, OpenRouter, Ollama, LM Studio, vLLM or any OpenAI-compatible server.",
      ],
      [
        "快速上手",
        "Mac 用户可以在终端执行一行官方安装命令，脚本会先校验 SHA-256 再安装且无需 sudo；也可以从源码构建，需要命令行工具、Python 3.11+ 或 uv。首次运行可先选 Demo 模型做无密钥演练，再接上自己的模型并授予屏幕录制、辅助功能和麦克风权限，默认按住 Control 加空格说话。想自己编译或调试命令行，可先跑 freefall doctor 检查权限与模型配置，再用 dry-run 模式预览每一步会触发的操作。",
        "curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh",
      ],
      [
        "适合谁与注意事项",
        "Freefall 适合希望让 AI 直接代操作桌面、又不愿被单一模型厂商绑定的用户。需要注意：当前 0.3.0 正式版要求 macOS 14 及以上且仅支持 Apple Silicon，Intel Mac 不受支持，Windows 的 MSI 安装包尚未签名，Windows 与 Linux 均处于预览阶段。安全上，应用默认以后台模式运行，只在发送、删除、支付或输入密码前征求确认，一秒内连按两次 Esc 可随时停止，命令行不加 --live 时始终保持演练模式；它还提供 MCP 服务，让 Claude Code、Codex、Cursor 等其他代理通过同一套安全闸门查看屏幕和下发指令。",
        "freefall mcp lets other agents (Claude Code, Codex, Cursor) watch the screen, start tasks and send commands through the same safety gate.",
      ],
    ],
  },
  {
    title: "飞书知识库怎么分层，才能找回一年前的笔记？",
    topic: 1,
    icon: "book",
    date: "2026-12-24",
    slug: "feishu-index",
    intro: "用一个收件箱、几个专题和一张索引页管理长期笔记。",
    sections: [
      [
        "把收集和整理分开",
        "手机上遇到一篇好文章，先放进「收件箱」，给它补一句收藏理由，例如「下次安卓支付失败时检查地区资料」。这句话往往比原文标题更容易搜到。",
      ],
      [
        "按要做的事组织专题",
        "把「ChatGPT」「Google Play」「万事达卡」三个文件夹合成「订阅与账单」专题。同一篇文章只存一份，在其他专题用链接引用。",
      ],
      [
        "把入口做短",
        "专题首页只保留起步指南、常见问题和最近更新。每周整理一次收件箱，失效内容移入归档。需要对外分享时，先检查子页面权限，再用未登录窗口测试。",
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
export const tools = [
  ["ChatGPT", "对话、写作与研究", "openai", "https://chatgpt.com/"],
  ["Claude", "长文阅读与分析", "claude-color", "https://claude.ai/"],
  ["Gemini", "多模态 AI 助手", "gemini-color", "https://gemini.google.com/"],
  ["Cursor", "AI 代码编辑器", "cursor", "https://cursor.com/"],
  ["DeepSeek", "推理与问答", "deepseek-color", "https://chat.deepseek.com/"],
  ["Codex", "编程智能体", "codex-color", "https://chatgpt.com/codex"],
  ["GitHub", "开源项目与代码协作", "github", "https://github.com/"],
  [
    "飞书知识库",
    "文档整理与团队协作",
    "book",
    "https://www.feishu.cn/product/wiki",
  ],
];
