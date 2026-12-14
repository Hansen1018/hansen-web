'use client'

import { useState } from 'react'
import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { hashHue } from '@/lib/hue'

/**
 * ProjectsSection — curated project card grid.
 * hashHue generates a stable hue for each card; cards with logos use logo thumbnails,
 * cards without logos (or where logo 404s) use the first letter.
 * 'use client' is because <img onError> is a browser-side event.
 */
export default function ProjectsSection() {
  // Local error state per-card would be cleaner with a Map, but a single set of
  // failed URLs works fine for the small project list.
  const [failedLogos, setFailedLogos] = useState<Set<string>>(new Set())

  if (profile.projects.length === 0) {
    return (
      <SectionShell id="projects" index="02" eyebrow="Selected Work" title="精选项目">
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--line-strong)] p-12 text-center text-sm leading-[normal] text-[var(--ink-3)]">
          暂无项目。请到{' '}
          <code className="rounded-[4px] bg-[var(--glass-bg)] px-1.5 py-0.5 font-mono text-xs leading-[normal] text-[var(--ink-1)] [[data-theme=light]_&]:border [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]">
            src/data/profile/projects.ts
          </code>{' '}
          的 <code>projects</code> 数组添加。
        </div>
      </SectionShell>
    )
  }

  const list = profile.projects.map((p, i) => ({
    ...p,
    hue: (hashHue(p.title) + i * 47) % 360,
  }))

  const markFailed = (url: string) => {
    setFailedLogos((prev) => {
      if (prev.has(url)) return prev
      const next = new Set(prev)
      next.add(url)
      return next
    })
  }

  return (
    <SectionShell id="projects" index="02" eyebrow="Selected Work" title="精选项目">
      <div className="grid grid-cols-2 gap-5 max-[720px]:grid-cols-1">
        {list.map((p) => {
          const showLogo = p.logo && !failedLogos.has(p.logo)
          return (
            <a
              key={p.title}
              className={[
                'group relative isolate flex flex-col overflow-hidden rounded-[var(--radius-lg)]',
                'border border-[var(--line)] bg-[var(--glass-bg)] text-inherit no-underline',
                'transition-[transform,border-color,background] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                'hover:-translate-y-1 hover:border-[var(--line-strong)] hover:bg-[var(--glass-bg-hover)]',
                p.featured ? 'col-span-2 max-[720px]:col-span-1' : '',
              ].join(' ')}
              href={p.link || p.repo || '#'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className={[
                  'relative grid aspect-[16/9] place-items-center overflow-hidden',
                  p.featured ? 'aspect-[21/9] max-[720px]:aspect-[16/9]' : '',
                ].join(' ')}
                style={{
                  background: `linear-gradient(135deg, hsl(${p.hue} 70% 55% / 0.85), hsl(${(p.hue + 60) % 360} 70% 45% / 0.85))`,
                }}
              >
                {showLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.logo}
                    alt={`${p.title} preview`}
                    className={
                      p.logoFit === 'cover'
                        ? 'absolute inset-0 z-[1] block h-full w-full rounded-none bg-transparent object-cover object-top p-0 shadow-none'
                        : [
                            'relative z-[1] h-[82%] w-auto max-h-[280px] max-w-[90%] rounded-[18px] bg-white/[0.92] p-2.5 object-contain',
                            'shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_16px_40px_-8px_rgba(0,0,0,0.5)]',
                            'transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                            'group-hover:scale-[1.08] group-hover:-rotate-3',
                            p.featured ? 'h-[86%] max-h-[380px]' : '',
                          ].join(' ')
                    }
                    loading="lazy"
                    onError={() => p.logo && markFailed(p.logo)}
                  />
                ) : (
                  <span className="text-[length:clamp(72px,12vw,140px)] leading-none font-bold tracking-[-0.04em] text-[var(--ink-1)] [text-shadow:0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                    {p.title.charAt(0).toUpperCase()}
                  </span>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(180deg,transparent_0%,#000_60%)]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-[22px_24px_24px]">
                <div className="flex items-center gap-2.5 font-mono text-[11px] leading-[normal] tracking-[0.12em] text-[var(--ink-3)] uppercase">
                  {p.year && <span>{p.year}</span>}
                  {p.featured && (
                    <span className="rounded-full border border-[rgba(124,92,255,0.3)] bg-[image:var(--accent-grad-soft)] px-2 py-0.5 text-[10px] leading-[normal] text-[var(--accent-1-soft)] [[data-theme=light]_&]:text-[var(--accent-1)]">
                      Featured
                    </span>
                  )}
                </div>

                <h3
                  className={[
                    'm-0 mt-0.5 font-semibold tracking-[-0.01em] text-[var(--ink-1)]',
                    p.featured ? 'text-[26px] leading-[normal] max-[720px]:text-xl' : 'text-xl leading-[normal]',
                  ].join(' ')}
                >
                  {p.title}
                </h3>
                <p className="m-0 text-sm leading-[1.6] text-[var(--ink-2)]">{p.desc}</p>

                {p.tags && p.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-[3px] font-mono text-[11px] leading-[normal] text-[var(--ink-2)] [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <span
                aria-hidden="true"
                className="absolute top-[18px] right-[18px] grid size-9 translate-x-[-4px] translate-y-1 place-items-center rounded-full bg-black/30 text-white opacity-0 backdrop-blur-[8px] transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 17 17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          )
        })}
      </div>
    </SectionShell>
  )
}
