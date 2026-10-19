# NASA-punk 首页实验

实验分支：`codex/nasa-punk-home`。仅用于本地设计预览，不合并到 `main`，不部署。

## 预览

```sh
npm run dev -- --host 127.0.0.1
```

打开终端输出的本地地址，默认 `http://127.0.0.1:4321/`。

## 范围

- 首页入口：`src/pages/index.astro`。
- 页面与内容：`src/components/experimental/NasaHome.astro`。
- 轨道刻线图：`src/components/experimental/OrbitDiagram.astro`，原生 SVG。
- 独立样式：`src/styles/nasa-home.css`，用 `.nasa-home` 限定作用范围。
- 沿用现有首页 description、内容集合、CDN 头像、站内路由与社交链接。
- 未修改共享导航、共享布局、其他页面、内容源、依赖和部署配置。

## 设计

底色 `#ECE5D6`，设备面板 `#F3EEE4`。细线、接缝、螺钉、方向标签、黑白警示斜纹、轻微划痕与手写批注组成设备感。四色识别条使用 `#4C5A68`、`#7A7F4E`、`#D2A85E`、`#A8432F`；鲜红 `#D63A2C` 用于主要入口和关键标记。

中文标题使用粗体无衬线，英文编号使用 JetBrains Mono。没有新增字体依赖、图片处理或客户端脚本。项目通过原生 `details` 展开正文；窄屏使用两行导航和单列内容，提供键盘焦点与减少动画支持。

## 验证

```sh
npm run build
```

本机若 npm 不在 PATH，可使用已有 Node 直接运行等效构建：

```sh
node node_modules/astro/astro.js build
```

切回正式主题前，先保存实验分支上的改动，再执行 `git switch main`。
