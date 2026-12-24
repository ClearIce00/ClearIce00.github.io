import { Sparkles, CodeXml, BookOpen, Layers3 } from "lucide-astro";
export const profile = {
  name: "ClearIce00",
  github: "https://github.com/ClearIce00",
  bio: "分享 AI 工具、编程实践与个人知识管理。",
};
export const topics = [
  { name: "AI 工具", icon: Sparkles, detail: "模型探索与应用", tone: "green" },
  { name: "AI 编程", icon: CodeXml, detail: "开发经验与技巧", tone: "blue" },
  { name: "实用教程", icon: BookOpen, detail: "从入门到实践", tone: "orange" },
  { name: "知识管理", icon: Layers3, detail: "笔记与效率方法", tone: "purple" },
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
    topic: 3,
    intro: "设置只读访问，确认哪些页面会随知识库一起开放。",
    icon: "book",
    url: "https://www.feishu.cn/hc/zh-CN/articles/328843312369-对外分享知识库整体",
  },
];
const local: Note[] = [
  {
    title: "ChatGPT Plus 安卓订阅指南：从绑卡到开通",
    topic: 2,
    icon: "openai",
    date: "2026-12-24",
    slug: "chatgpt-plus",
    intro: "招行万事达卡、Google Play 地区设置与支付失败排查。",
    sections: [
      [
        "先看所在地区",
        "中国大陆目前不在 OpenAI 支持地区内。以下流程只适用于身处支持地区、Google Play 账号和支付方式均符合当地要求的人。万事达标志本身不能保证付款成功。",
      ],
      [
        "准备银行卡",
        "以招商银行万事达卡为例：先向网点咨询是否支持境外线上支付和按月扣款，再问清年费与所需材料。预约后携带本人身份证和银行要求的其他材料申请，获批后按银行提示激活。已有合适的卡可跳过这一步。",
      ],
      [
        "核对 Google Play 地区",
        "在安卓手机上打开 Play 商店，点头像 → 设置 → 常规 → 账号和设备偏好设置 → 国家/地区和个人资料。核对实际所在地与支付资料。变更地区要求人在当地并有当地可用的付款方式，地区资料更新最多可能需要 48 小时。",
      ],
      [
        "绑卡并订阅",
        "回到头像 → 付款和订阅 → 付款方式 → 添加付款方式，填写真实的银行卡和账单信息。打开 ChatGPT 官方应用，核对账号，选择升级到 Plus。在 Google Play 结算页确认月费、币种、续费日期，再完成验证。",
      ],
      [
        "扣款后怎么确认？",
        "在 Play 商店 → 付款和订阅 → 订阅中查看 ChatGPT。若已扣款但仍显示免费版，先核对登录邮箱，别重复购买。电脑和 Codex 可登录同一 ChatGPT 账号，具体模型及额度以账号显示为准。",
      ],
    ],
  },
  {
    title: "用 Codex 接手一个陌生项目",
    topic: 1,
    icon: "codex-color",
    date: "2026-12-24",
    slug: "codex-first-task",
    intro: "从读懂目录到验证第一次改动，附三条可以直接用的提示词。",
    sections: [
      [
        "先画出入口",
        "把项目目录交给 Codex，第一轮只需要一张地图。给它一个具体功能，比要求解释整个项目更容易看出文件之间的关系。",
        "请先只读项目。从点击搜索按钮开始，追踪到结果渲染结束，按顺序列出关键文件、函数和数据来源。标出还无法确定的地方。",
      ],
      [
        "把改动缩到一个场景",
        "把复现条件和验收标准写在同一段话里。例如搜索不到文章时，读者需要一个能恢复列表的入口。",
        "搜索无结果时显示「清空搜索」，点击后恢复全部文章，并把焦点移回输入框。沿用现有组件和样式，只改与这个行为有关的代码。",
      ],
      [
        "让验证可复现",
        "最后看一次差异，确认没有额外依赖和意外的格式变化。",
        "请运行项目已有的检查，并分别验证空关键词、无匹配和清空恢复。列出执行过的命令、结果和未验证的场景。",
      ],
    ],
  },
  {
    title: "让 AI 帮你读论文：先定位原文，再做摘要",
    topic: 0,
    icon: "claude-color",
    date: "2026-12-24",
    slug: "paper-reading",
    intro: "把一篇长文拆成问题、证据和局限，保留可以回查的页码。",
    sections: [
      [
        "带着问题阅读",
        "先写出你想判断的事。例如：在同样的数据集上，方法 A 的提升是否值得额外的计算成本？上传可分享的论文，要求模型先标注证据位置。",
        "只根据附件回答。列出实验条件、基线、结果、额外成本，每项标出章节或表号。原文没有给出的信息写「未报告」。",
      ],
      [
        "对照表格复核",
        "回到原文检查表头、单位和脚注。某项准确率从 80% 到 82%，是增加 2 个百分点，相对提升 2.5%。把两种表达分开，可以避免夸大结论。",
      ],
      [
        "留下一条可用的笔记",
        "最后用自己的话写三句：它回答了什么问题？最有力的证据在哪里？换一个场景，哪些条件可能不成立？保存论文链接和表号，下一次引用可以直接回查。",
      ],
    ],
  },
  {
    title: "飞书知识库怎么分层，才能找回一年前的笔记？",
    topic: 3,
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
