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
    title:    'hugo-theme-quire',
    desc:     '自己写的 Hugo 主题，本站正在用：shadcn UI 组件库、浅色/深色、归档页与娱乐页、搜索、相册，GPL-3.0。',
    tags:     ['Hugo', 'Theme', 'shadcn', 'CSS', 'GPL-3.0'],
    link:     'https://github.com/Hansen1018/hugo-theme-quire',
    repo:     'https://github.com/Hansen1018/hugo-theme-quire',
    logo:     'https://raw.githubusercontent.com/Hansen1018/hugo-theme-quire/main/static/og.png',
    logoFit:  'cover',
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
    desc:     '本站源码 · 你正在浏览的网站。Next.js 16 App Router + React + TypeScript，Glassmorphism 设计、极光氛围背景、scroll-spy 导航、打字机 hero、live Hugo 博客 feed、完整 SEO + JSON-LD 结构化数据、SSR/SSG 静态导出零运行时成本。',
    tags:     ['Next.js', 'React', 'TypeScript', 'Glassmorphism', 'MIT'],
    link:     'https://github.com/Hansen1018/hansen-web',
    repo:     'https://github.com/Hansen1018/hansen-web',
    logo:     'https://hansendong.top/og.png',
    logoFit:  'cover',
    year:     2026,
    featured: true,
  },
]
