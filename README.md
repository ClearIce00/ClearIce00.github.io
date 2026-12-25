# ClearIce 的个人 AI 知识库

[打开网站](https://clearice00.github.io/) · [编辑文章和网站](https://github.com/ClearIce00/ClearIce00.github.io/edit/main/src/content.ts) · [查看发布进度](https://github.com/ClearIce00/ClearIce00.github.io/actions)

## 添加飞书笔记

1. 在飞书打开要分享的文档，设置为互联网获得链接的人可阅读，用无痕窗口确认公开范围。只把计划公开的文档链接放进仓库。
2. 打开 `src/content.ts`，在 `const feishu` 数组开头添加一条记录，把下方示例的地址替换为公开分享链接：

```ts
{
  title: '我的学习笔记',
  topic: 1,
  intro: '整理常用的知识管理方法。',
  date: '2026-12-24',
  icon: 'book',
  url: 'https://示例域名/wiki/示例页面',
},
```

3. 栏目编号：0 是技术文档，1 是 AI 技术，2 是热门项目推荐，3 是问题复盘。日期格式为年-月-日，按日期倒序显示，首页展示前四条，未填日期的条目排在最后。每个栏目内按列表顺序从 01 开始独立编号。
4. 保存并提交到 `main` 后，GitHub Actions 会自动构建和发布。内容页在飞书打开，修改飞书正文无需重新发布博客；更新站内标题、摘要、日期或链接需再次提交。搜索范围是站内标题、摘要、分类和宝藏网站描述。

## 站内文章与开发

站内文章在 `src/content.ts` 的 `local` 数组中，每篇设置唯一的 `slug`，`sections` 中每段按「小标题、正文、可选引用」填写；正文可用 `\n` 拆成多个小段，连续以 `1. ` 开头的行会渲染为有序列表，便于把长段落拆成短段或编号要点。`image` 为可选配图路径（放在 `public/` 下），会用于首页推荐位、文章页正文顶部（「项目速览」上方）以及文章列表缩略图；没有配图的文章显示默认图标封面。推荐项目优先截取 README 首屏或下载 README 中最上面的图片作为 `image`。`siteTopics` 定义宝藏网站的三个分类（学习、工具、有趣），`sites` 数组维护各分类的网站条目（名称、描述、链接、分类序号和可选图标），首页侧栏展示每个分类前两条。主题和页面样式在 `src/style.css`。首页「最新笔记」上方的推荐位自动展示「热门项目推荐」栏目最新一期及配图；该栏目文章标题使用「序号｜仓库名：一句话定位」，正文按「项目速览、亮点一、亮点二、快速上手、适合谁 / 注意事项」五段整理。

本地使用 Node.js 22.22 或更新的 22.x，执行 `npm ci` 后运行 `npm run dev`。`npm run build` 输出静态网站至 `dist/`，`npm run preview` 用于预览构建结果。仓库 Settings → Pages → Source 使用 GitHub Actions。

网站使用 Astro、Lucide 和 [Lobe Icons](https://github.com/lobehub/lobe-icons) 提供的品牌图标。商标归相应权利人所有。
