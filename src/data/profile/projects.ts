/**
 * ============================================================
 *  Projects section data
 *  Export: profileProjects — Project[]
 *  Types: imported from ./index (type-only)
 * ============================================================
 */

import type { Project } from './index'

export const profileProjects: Project[] = [
  {
    title:    'celadon-theme',
    desc:     '自己写的 Komari & Nezha 状态页主题：本地 shadcn/ui 风格组件（Radix UI + Tailwind CSS v4）+ Recharts 3，浅色/深色、四语言，节点负载 / 延迟 / 在线图表，MIT。',
    tags:     ['Komari', 'Nezha', 'shadcn UI', 'Tailwind', 'MIT'],
    link:     'https://github.com/Hansen1018/celadon-theme',
    repo:     'https://github.com/Hansen1018/celadon-theme',
    logo:     'https://raw.githubusercontent.com/Hansen1018/celadon-theme/v0.2.0/docs/brand/banner.png',
    logoFit:  'contain',
    year:     2026,
    featured: true,
  },
  {
    title:    'hugo-theme-quire',
    desc:     '自己写的 Hugo 主题，本站正在用：shadcn UI 组件库、浅色/深色、归档页与娱乐页、搜索、相册，GPL-3.0。',
    tags:     ['Hugo', 'Theme', 'shadcn', 'CSS', 'GPL-3.0'],
    link:     'https://github.com/Hansen1018/hugo-theme-quire',
    repo:     'https://github.com/Hansen1018/hugo-theme-quire',
    logo:     'https://raw.githubusercontent.com/Hansen1018/hugo-theme-quire/main/docs/brand/banner.png',
    logoFit:  'contain',
    year:     2026,
    featured: true,
  },
  {
    title:    'hugo-theme-lumenveil',
    desc:     'A luminous Hugo theme with glass surfaces, aurora ambience, light and dark modes, search, taxonomies, and a reading-first experience.',
    tags:     ['Hugo', 'Theme', 'CSS', 'Glassmorphism', 'GPL-3.0'],
    link:     'https://github.com/Hansen1018/hugo-theme-lumenveil',
    repo:     'https://github.com/Hansen1018/hugo-theme-lumenveil',
    logo:     'https://raw.githubusercontent.com/Hansen1018/hugo-theme-lumenveil/main/docs/screenshots/home-219.png',
    logoFit:  'cover',
    year:     2026,
    featured: true,
  },
  {
    // This entry describes the currently-deployed personal site — the
    // Next.js codebase in this repo (Hansen1018/hansen-web), served at
    // https://hansendong.top.
    title:    'hansen-web',
    desc:     '本站源码 · 你正在浏览的网站。Next.js 16 App Router + React + TypeScript，Tailwind CSS v4 + shadcn UI、浅色/深色、scroll-spy 导航、打字机 hero、实时 Hugo 博客 feed、完整 SEO + JSON-LD，静态导出零运行时成本。',
    tags:     ['Next.js', 'React', 'TypeScript', 'shadcn UI', 'MIT'],
    link:     'https://github.com/Hansen1018/hansen-web',
    repo:     'https://github.com/Hansen1018/hansen-web',
    logo:     'https://hansendong.top/og.png?v=2',
    logoFit:  'cover',
    year:     2026,
    featured: true,
  },
]
