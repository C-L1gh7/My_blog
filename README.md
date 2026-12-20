# C_L1gh7 的个人博客

[www.cl1gh7.top](https://www.cl1gh7.top/) 是一个用 Astro 7、React 19 和 Tailwind CSS 4 构建的中文静态博客。Markdown 文件保存在 GitHub 仓库里，Cloudflare Pages 负责构建和发布网站。

## 在电脑上预览

本地和 Cloudflare Pages 使用 `.node-version` 指定的 Node.js 24.18.0。在项目根目录打开终端。首次使用或 `package-lock.json` 有变化时运行 `npm ci`，然后运行 `npm run dev`。浏览器打开终端提示的地址，默认是 [localhost:4321](http://localhost:4321/)。保存文章后即可预览，按 `Ctrl+C` 停止服务。

| 命令 | 用途 |
| --- | --- |
| `npm ci` | 按锁定版本安装依赖 |
| `npm run dev` 或 `npm start` | 启动开发服务器 |
| `npm run build` | 构建静态网站和站点地图，输出到 `dist/` |
| `npm run preview` | 在本机预览上一次构建的结果 |

检查导航栏的图片折射时，用 [127.0.0.1:4321](http://127.0.0.1:4321/posts/) 或 [localhost:4321](http://localhost:4321/posts/) 预览。图床的跨域授权包含端口。换到未授权的端口后，页面仍能显示图片，但导航栏无法读取图片像素。

## 写文章和笔记

在对应文件夹新建 `.md` 文件。文件开头的两行 `---` 之间填写标题、日期等信息，第二行 `---` 之后写正文。日期用引号包住，建议使用 `YYYY-MM-DD` 格式。文章和课程笔记的网址由文件名生成，修改已发布内容时保留原文件名。

| 内容 | 目录 | 除 `title`、`date` 外的字段 |
| --- | --- | --- |
| 博客文章 | `src/content/posts/` | 建议填写 `excerpt` 摘要，可选 `tag` 分类和 `image` 封面 |
| 随手记 | `src/content/notes/` | 可选 `status` 状态和 `file` 附件地址 |
| 课程笔记 | `src/content/studies/` | 必填 `course` 课程名，可选 `image` 分享图 |
| 项目 | `src/content/projects/` | 必填 `technologies` 技术列表，可选 `image`、`codeUrl`、`docsUrl`、`videoUrl`、`description` |

### 更新日期

`date` 记录首次发布日期，决定文章的排序。重要修订时可以在文件开头另写一行 `updated: '2026-12-14'`，日期用引号包住并采用 `YYYY-MM-DD` 格式。后续修改时记得同步更新这个字段，或删去它以恢复自动判断。

Cloudflare Pages 构建时遇到浅克隆，会先尝试补全当前版本的 Git 提交历史。四类内容都优先采用 `updated`。省略时使用该文件最近一次可靠的 Git 提交日期。缺少历史、只拿到浅克隆的边界提交，或提交日期早于发布日期时，使用 `date`。首页和列表页取所展示内容的最近更新日期，关于页取自身文件的 Git 日期。站点地图的 `lastmod` 和页面结构化数据的 `dateModified` 共用这个结果。

### 文章示例

```markdown
---
title: '如何管理 Anaconda 虚拟环境'
date: '2026-04-18'
tag: '技术分享'
excerpt: '用几条常用命令查看、创建和切换 Python 虚拟环境。'
---

## 查看环境

运行 `conda env list`，查看这台电脑上的所有虚拟环境。
```

`tag` 默认为 `GENERAL`。`excerpt` 会显示在文章卡片、搜索结果和分享描述中。首页按日期展示最近 3 篇文章和 2 个项目。所有文章都会参与正式构建，包括只有标题的文章。

日常写作使用 Markdown（`.md`），可以插入图片、链接、代码块和数学公式。项目也配置了 `@astrojs/mdx`。需要在正文中导入 Astro 或 React 组件时，可以使用 `.mdx` 文件并显式导入组件。

### 随手记示例

```markdown
---
title: '整理实验记录'
date: '2026-09-02'
status: in-progress
---

核对本周的实验记录，补上测量条件。
```

| `status` | 收据上显示的文字 | 含义 |
| --- | --- | --- |
| `todo` | TODO | 待处理，默认值 |
| `in-progress` | IN PROGRESS | 进行中 |
| `done` | COMPLETED | 已完成 |
| `archived` | ARCHIVED | 已归档 |

### 项目、图片和附件

- 项目介绍写在 Markdown 正文中。技术列表写作 `technologies: ["Python", "NumPy"]`。填写代码、文档或视频地址后，卡片会显示对应按钮。
- 项目页会把形如 `赛事（奖项）-项目名` 的标题拆成日期旁的赛事标注和下方的项目名。首页和搜索保留完整标题。
- 在 `src/content/projects/` 添加 Markdown 即可发布项目。项目页按日期从新到旧自动编号，默认展开最新一项，收起时仍显示技术列表和资料链接。`image` 可省略，有照片时再填写，点按照片可放大。
- 博客图片主要托管在 Cloudflare R2。封面可以写作 `image: 'https://img.cl1gh7.top/PicGo/文件名.jpg'`，正文用 `![图片说明](图片地址)`。
- 本地 PDF 放在 `public/docs/`，例如 `docsUrl: '/docs/尖端放电教学微视频.pdf'`。其他本地资源也通过 `public/` 下的相对路径从网站根目录访问。
- 数学公式使用 `$...$` 或 `$$...$$`，构建时由 `remark-math` 和 `rehype-katex` 处理。

## 视觉设计

**现代的排版，复古的工业设计语言，真实的物理交互。**

博客的 NASA 朋克气质取自二十世纪七八十年代的航天工业设计、光学仪器、技术手册和印刷品。读者先看到文章、项目和作者，细看时还能发现唱片纹路、纸张肌理和仪器上的标记。

### 版式与细节

- **纸张和层次**　暖白底色配轻微噪点，正文用深色。用对齐、留白、字重和细分隔线组织内容。减少整块黑框、硬阴影、倾斜贴纸和重复的卡片底板。随手记的纸边和投影服务于收据的形态，可以保留。
- **标志和色彩**　保留光谱唱片、打字机字标和钢笔签名。唱片上的黄、橙、朱红三道光带可以用在栏目标题或重点标记上。签名留给作者落款。
- **文字和标注**　中文标题与摘要优先保证可读性，等宽字用于日期、编号、参数和状态。栏目名可以保留英文，同一信息只标一次。文章数、年份范围和收据编号取自实际内容，不添加虚构坐标、仪表读数或无意义的条形码。
- **专业素材**　优先选用作者自己的光路图、实验照片、工程制图与项目资料。图注和技术标记应当帮助读者理解内容。
- **文章封面**　首页和归档共用原有的胶片效果。鼠标悬停在文章条目上时，封面在原位放大至 108%，逐渐提亮、加深色彩，叠加青橙色漏光。移开鼠标后恢复原图。触屏上保留直接点按阅读，开启减少动态效果时关闭缩放。
- **交互**　液态玻璃集中在导航、搜索、分类等控件。透镜随操作移动，松手后回到安静的选中状态。给键盘焦点和触屏操作明确反馈，减少动态效果或缺少 WebGL 时仍能完成操作。

### 各页方向

下表记录设计方向。各页分别试排、预览和确认，保留已有内容与访问路径。

| 页面 | 参考物件 | 重点 |
| --- | --- | --- |
| HOME | 科研人员的工作台 | 作者简介、最近动态和新发布的内容，沿用时间线 |
| POSTS | 技术期刊索引 | 日期和分类靠左，标题与摘要对齐，封面靠右。手机上把日期和分类移到标题上方 |
| PROJECTS | 工程项目档案、实验报告 | 明确项目目标、作者贡献和成果，便于找到代码、文档与视频 |
| NOTES | 热敏打印收据 | 保留纸边、编号、日期、状态和展开手感 |
| STUDIES | 课程讲义目录 | 按课程组织笔记，突出标题和日期，方便查阅 |
| ABOUT | 个人履历 | 用作者自己的话介绍经历、兴趣和专业方向，保留手写落款 |

## 修改网站

| 修改目标 | 文件 |
| --- | --- |
| 首页、手机端个人信息 | `src/pages/index.astro` |
| 桌面端资料和最近动态 | `src/components/ProfileCard.tsx` |
| 导航栏 | `src/components/Navbar.tsx` |
| 站内搜索与静态索引 | `src/components/SiteSearch.tsx`、`src/pages/search.json.ts` |
| 首页文章卡片 | `src/components/PostList.tsx`、`src/components/PostCard.tsx` |
| 首页与归档共用的封面胶片效果 | `src/styles/post-card.css` 中的 `.post-link` 和 `.post-cover` |
| 文章归档、分类、排序和随机推荐 | `src/pages/posts/index.astro`、`src/components/PostHub.tsx`、`src/styles/post-archive.css` |
| 文章归档与详情共用的标题换行规则 | `src/styles/post-title.css`，按可用宽度排版，不给单篇文章指定换行点 |
| 文章归档页眉 | `src/styles/archive-heading.css` |
| 首页项目卡片 | `src/components/ProjectCard.astro` |
| 项目档案与资料链接 | `src/components/ProjectRecord.astro`、`src/styles/project-links.css` |
| 项目页排版、档案展开和照片预览 | `src/pages/projects.astro`、`src/styles/projects.css` |
| 文章和课程笔记的通用版式 | `src/layouts/ArticleLayout.astro`、`src/styles/article.css` |
| 文章图片预览、缩放和拖动 | `src/components/ImageLightbox.astro` |
| 随手记收据 | `src/components/NoteCard.astro` |
| 关于页 | `src/pages/about.astro`，可通过 `/about/` 直接访问 |
| 网站标志 | 修改 `src/assets/logo.svg` 一处，构建时生成 `/favicon.svg` 和 `/logo.svg` |
| 全局布局、分享信息、样式 | `src/layouts/BaseLayout.astro`、`src/styles/global.css`、`tailwind.config.mjs` |
| 内容字段、排序和摘要 | `src/content.config.ts`、`src/utils/content.ts` |
| 站点地址、站点地图和 Markdown 插件 | `astro.config.mjs` |

## 发布到 Cloudflare Pages

先运行 `npm run build`，再用 `npm run preview` 检查需要发布的页面。将准备好的源码提交推送到 GitHub 的 `main` 分支后，Cloudflare Pages 项目 `cl1gh7` 自动运行 `npm run build` 并发布 `dist/`。构建状态可以在 GitHub 提交的 Cloudflare Pages 检查记录中查看。

线上使用根路径 `/`，站点地图入口为 [sitemap-index.xml](https://www.cl1gh7.top/sitemap-index.xml)。
