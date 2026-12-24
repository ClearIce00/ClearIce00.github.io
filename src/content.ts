import { Sparkles, CodeXml, BookOpen, Layers3 } from "lucide-astro";
export const profile = {
  name: "ClearIce00",
  github: "https://github.com/ClearIce00",
  bio: "分享 AI 工具、编程实践与个人知识管理。",
};
export const topics = [
  { name: "前端技术", icon: CodeXml, detail: "页面、交互与工程化", tone: "blue" },
  { name: "AI 技术", icon: Sparkles, detail: "模型、工具与应用", tone: "green" },
  { name: "AI 教程", icon: BookOpen, detail: "从入门到实践", tone: "orange" },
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
  sections?: string[][];
};
// 在这里添加飞书公开文章，栏目编号从 0 开始，顺序同上。只添加允许公开的 https 链接。
const feishu: Note[] = [
  // { title:'我的第一篇笔记', topic:3, intro:'一句话摘要', date:'2026-12-24', icon:'book', url:'在这里粘贴飞书分享链接' },
  {
    title: "飞书官方指南：如何对外分享知识库",
    topic: 2,
    intro: "设置只读访问，确认哪些页面会随知识库一起开放。",
    icon: "book",
    url: "https://www.feishu.cn/hc/zh-CN/articles/328843312369-对外分享知识库整体",
  },
];
const local: Note[] = [
  {
    title: "飞书知识库怎么分层，才能找回一年前的笔记？",
    topic: 2,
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
