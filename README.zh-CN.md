# Hansen Web · 个人主页

> [English](./README.md) · 中文

基于 **Next.js 16 App Router + React 19 + TypeScript** 的个人主页，使用 **Tailwind CSS v4 + shadcn/ui** 和一套中性色设计令牌。静态导出、浅色/深色主题、滚动监听导航、打字机 Hero、实时拉取 Hugo 博客文章，以及精选项目网格。

**在线访问**：https://hansendong.top

---

## 预览

| 桌面端 | 移动端 |
| --- | --- |
| ![桌面端整页](./screenshots/desktop-full.png) | ![移动端整页](./screenshots/mobile-full.png) |

桌面端 Hero（首屏）：

![桌面端 Hero](./screenshots/desktop-hero.png)

精选项目：

![精选项目](./screenshots/desktop-projects.png)

移动端菜单抽屉：

![移动端菜单打开](./screenshots/mobile-menu-open.png)

---

## 功能

- **Next.js App Router**，`output: 'export'` —— 纯静态站点，零运行时成本
- **React 19**，默认为服务端组件；只有需要交互的地方才下发客户端 JS
- **TypeScript strict** —— 数据、hooks 和组件全量类型安全
- **Tailwind CSS v4 + shadcn/ui** —— `new-york` 风格、neutral 基色、`data-slot` 基础组件（`Button`、`Card`、`Badge`、`Separator`、`Sheet`、`Tooltip`），Radix UI、`class-variance-authority`、lucide 图标
- **设计令牌** —— `tokens.json` 是唯一来源；`scripts/build-tokens.mjs` 生成 `src/styles/tokens.generated.css` 与 `src/styles/tailwind-theme.generated.css`；`npm run check:tokens` 在生成物过期时报错。配色与博客主题 **[hugo-theme-quire](https://github.com/Hansen1018/hugo-theme-quire)** 保持一致
- **浅色 / 深色主题** —— `:root` 是默认深色，`[data-theme="light"]` 覆盖它。`layout.tsx` 里的内联脚本在首屏绘制前根据 `localStorage`（或系统偏好）写入 `data-theme`；`ThemeToggle` 负责持久化选择。浅色模式页面画布用 `--muted`，顶部 480px 渐隐回 `--background`
- **滚动监听（scroll-spy）** —— 一个 `IntersectionObserver` 通过 `NavController` 同时驱动 `SideNav`（桌面端）和 `MobileMenu`（移动端）
- **Hero 打字机** —— `type → pause → delete` 状态机，带 `prefers-reduced-motion` 保护
- **实时博客流** —— 客户端 `fetch()` `https://blog.hansendong.top/index.json`（`cache: "no-store"`），每 5 分钟轮询并在 `visibilitychange` 时刷新；构建期不做同步
- **精选项目** —— 数据来自 `src/data/profile/projects.ts`；featured 卡片占满整行，封面加载失败时回退到项目首字母。当前条目：`celadon-theme`、`hugo-theme-quire`、`hugo-theme-lumenveil`、`hansen-web`
- **Open Graph + JSON-LD** —— metadata API、`Person` + `WebSite` + `WebPage` 结构化数据、canonical、sitemap、robots 与 `llms.txt`
- **响应式** —— 移动端抽屉、流式布局、reduced-motion 支持

## 技术栈

| 层 | 工具 | 版本 |
| --- | --- | --- |
| 框架 | Next.js（App Router，`output: 'export'`） | 16.x |
| UI | React + react-dom | 19.x |
| 语言 | TypeScript（strict） | — |
| 样式 | Tailwind CSS v4 + shadcn/ui（new-york，neutral） | 4.x |
| 基础组件 | radix-ui、class-variance-authority、lucide-react | — |
| 令牌 | `tokens.json` → `scripts/build-tokens.mjs` | — |
| OG 图 | `sharp`（SVG → PNG） | — |
| 博客数据 | Hugo `index.json`（实时拉取，CORS 已开） | — |
| 测试 | Vitest + @testing-library/react + jsdom | 5.x / 16.x |
| 部署 | `deploy.sh` 通过 `rsync` → `/var/www/hansen-web/` | — |

## 快速开始

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # 静态导出到 out/
npm test             # vitest run（123 个测试）
npm run type-check   # tsc --noEmit
npm run check:tokens # 生成的令牌 CSS 过期时失败
```

`npm run build` 之前会先跑一个 prebuild：

```
prebuild
└── scripts/gen-og.mjs          # public/og.svg → public/og.png（1200×630）
```

## 目录结构

```text
hansen-web/
├── package.json
├── next.config.mjs            # output: 'export' + images.unoptimized
├── tsconfig.json              # strict 模式，@/* 路径别名
├── components.json            # shadcn/ui 配置（new-york，neutral）
├── tokens.json                # 与 hugo-theme-quire 共用的设计令牌
├── vitest.config.ts           # jsdom 环境，@ → ./src，setup 文件
├── deploy.sh                  # 原子替换 + 健康检查 + 博客交接
├── public/                    # favicon、og.svg / og.png、llms.txt、robots、sitemap
├── screenshots/               # README 预览图
├── scripts/
│   ├── build-tokens.mjs       # tokens.json → 生成的 CSS（+ --check）
│   ├── gen-og.mjs             # SVG → PNG（prebuild hook）
│   ├── capture-previews.mjs
│   └── verify-*.mjs / audit-*.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx         # metadata、JSON-LD、绘制前主题脚本
│   │   ├── page.tsx           # 页面装配
│   │   └── globals.css        # Tailwind v4 分层 + 令牌导入 + 基础规则
│   ├── components/
│   │   ├── NavController.tsx          # client —— 滚动监听中枢
│   │   ├── SideNav.tsx                # server —— 展示型
│   │   ├── MobileMenu.tsx             # client —— Sheet 抽屉
│   │   ├── SectionShell.tsx           # client —— IntersectionObserver 淡入
│   │   ├── BackgroundLayer.tsx        # server —— 明暗画布与顶部渐隐
│   │   ├── HeroSection.tsx            # client —— 打字机 + 滚动提示
│   │   ├── PageContent.tsx            # client —— 滚动状态 + 区块组装
│   │   ├── AboutSection.tsx           # server
│   │   ├── ProjectsSection.tsx        # client —— 封面错误回退
│   │   ├── SkillsSection.tsx          # server
│   │   ├── BlogSection.tsx            # client —— 实时拉取
│   │   ├── TimelineSection.tsx        # server
│   │   ├── SideHustleSection.tsx      # server
│   │   ├── ContactSection.tsx         # server
│   │   ├── ThemeToggle.tsx            # client —— data-theme + localStorage
│   │   ├── socialIcons.ts             # 共用 SVG 路径
│   │   └── ui/                        # shadcn/ui 基础组件
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       └── tooltip.tsx
│   ├── data/
│   │   └── profile/                   # 内容按区块拆分
│   │       ├── index.ts               # 接口、身份、社交链接、navSections
│   │       ├── about.ts
│   │       ├── projects.ts
│   │       ├── skills.ts
│   │       ├── side-hustles.ts
│   │       ├── blog.ts
│   │       └── timeline.ts
│   ├── hooks/
│   │   └── useActiveSection.ts        # 滚动监听状态
│   ├── lib/
│   │   └── hue.ts
│   └── styles/
│       ├── motion.css                 # Tailwind utilities 用的关键帧
│       ├── tokens.generated.css       # 生成物 —— 不要手改
│       └── tailwind-theme.generated.css
└── tests/
    ├── setup.ts
    ├── components/
    │   ├── BlogSection.test.tsx
    │   ├── ContactSection.test.tsx
    │   ├── HeroSection.test.tsx
    │   ├── PageContent.test.tsx
    │   └── SectionShell.test.tsx
    ├── deploy/
    │   ├── blog-handover.test.ts
    │   ├── csp-assert.test.ts
    │   └── csp-escape.test.ts
    └── lib/
        └── hue.test.ts
```

## 架构

### 服务端 / 客户端组件

App Router 默认使用 React 服务端组件。页面在 `src/app/page.tsx` 里组装：

```
BackgroundLayer → NavController → ThemeToggle → PageContent（Hero、关于、项目、技能、博客、经历、副业、联系）
```

| 组件 | 类型 | 原因 |
| --- | --- | --- |
| `BackgroundLayer` | Server | 纯 CSS 背景，零 JS |
| `AboutSection` / `SkillsSection` / `TimelineSection` / `SideHustleSection` / `ContactSection` | Server | 纯展示 |
| `SideNav` | Server | 纯展示，props 来自 controller |
| `HeroSection` | Client | 打字机状态机 |
| `ProjectsSection` | Client | 封面 `onError` 回退 |
| `BlogSection` | Client | 实时拉取 + 轮询 |
| `SectionShell` | Client | IntersectionObserver 淡入 |
| `NavController` | Client | 两套导航共用滚动监听 |
| `MobileMenu` | Client | Sheet 开合 + 锁定 body 滚动 |
| `PageContent` | Client | 滚动状态与区块组装 |
| `ThemeToggle` | Client | `data-theme` + localStorage |
| `ui/separator`、`ui/sheet`、`ui/tooltip` | Client | Radix 交互组件 |

交互层（滚动监听、打字机、抽屉、实时博客、主题切换）是唯一下发到客户端的 JS。

### 设计令牌与主题

```bash
node scripts/build-tokens.mjs         # 写入 src/styles/{tokens,tailwind-theme}.generated.css
node scripts/build-tokens.mjs --check # 生成物过期时失败
```

`tokens.json` 包含深/浅两套 shadcn/ui 中性色语义令牌、圆角刻度和字体栈。语义值要与博客主题的 `tokens.json`（[`hugo-theme-quire`](https://github.com/Hansen1018/hugo-theme-quire)）保持同步；只有博客需要的令牌放在主题那一侧的 `themeOnly`。

`:root` 是默认深色，`[data-theme="light"]` 覆盖它。`ThemeToggle` 写入 `localStorage.theme`；`layout.tsx` 的内联脚本会在首屏绘制前应用已保存（或系统）主题，`viewport.themeColor` 也跟着主题走。

### 滚动监听

`src/hooks/useActiveSection.ts` 里的 `useActiveSection`：

1. 取 `rect.top <= 0.3 × innerHeight` 且 `rect.top` 最大的 section
2. 最后一个 section 完全在视口内时，优先选它
3. 一个都没命中时，取触发线下方最近的一个

`NavController` 只调用一次这个 hook，把 `active` + `scrollTo` 同时交给 `SideNav`（桌面）和 `MobileMenu`（移动端）。

### 实时博客流

`BlogSection` 在 mount 时用 `cache: "no-store"` 拉取 `https://blog.hansendong.top/index.json`，每 5 分钟轮询，并在 `visibilitychange` 时刷新。构建期不做同步，所以主页永远展示最新的 Hugo 文章。

## 部署

```bash
bash deploy.sh
```

`deploy.sh` 会构建静态导出、原子替换 `/var/www/hansen-web`（博客交接步骤会保留 `blog/feed.json`），然后跑部署后的健康检查。缓存策略：带 hash 的 CSS/JS 分片不可变，HTML 每小时 revalidate。Cloudflare 通过 NPM 挂在前面。

`deploy.sh` 里的安全头检查会在宿主 nginx/Caddy 缺少 `cdn.jsdelivr.net` 的 `connect-src` / `font-src` 时报告 mismatch；建议的配置片段在 `deploy/nginx-security-headers.conf`。

## 许可

MIT —— 见 [LICENSE](./LICENSE)。
