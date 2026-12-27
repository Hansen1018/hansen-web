'use client'

import { useState } from 'react'
import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

/**
 * ProjectsSection — curated project cards.
 * Cards are shadcn Cards now: bordered surface, no hue gradients, no glass.
 */
export default function ProjectsSection() {
  const [failedLogos, setFailedLogos] = useState<Set<string>>(new Set())

  if (profile.projects.length === 0) {
    return (
      <SectionShell id="projects" index="02" eyebrow="Selected Work" title="精选项目">
        <div className="rounded-4xl border border-dashed border-border p-12 text-center text-sm leading-[normal] text-muted-foreground">
          暂无项目。请到{' '}
          <code className="rounded-lg bg-muted px-1.5 py-0.5 font-mono text-xs leading-[normal] text-foreground">
            src/data/profile/projects.ts
          </code>{' '}
          的 <code>projects</code> 数组添加。
        </div>
      </SectionShell>
    )
  }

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
        {profile.projects.map((p) => {
          const showLogo = p.logo && !failedLogos.has(p.logo)
          const bannerCover = p.logoFit === 'contain'
          return (
            <Card
              key={p.title}
              className={[
                'group relative gap-0 overflow-hidden p-0 transition-colors duration-200',
                'hover:ring-muted-foreground/40',
                p.featured ? 'col-span-2 max-[720px]:col-span-1' : '',
              ].join(' ')}
            >
              <a
                href={p.link || p.repo || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-inherit no-underline"
              >
                <div
                  className={[
                    'relative grid place-items-center overflow-hidden bg-muted',
                    bannerCover
                      ? 'aspect-[3/1]'
                      : p.featured
                        ? 'aspect-[21/9] max-[720px]:aspect-[16/9]'
                        : 'aspect-[16/9]',
                  ].join(' ')}
                >
                  {showLogo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.logo}
                      alt={`${p.title} preview`}
                      className={
                        p.logoFit === 'cover'
                          ? 'absolute inset-0 z-[1] block h-full w-full rounded-none bg-transparent object-cover object-top'
                          : bannerCover
                            ? 'absolute inset-0 z-[1] block h-full w-full rounded-none bg-transparent object-contain'
                            : 'relative z-[1] h-[82%] w-auto max-h-[280px] max-w-[90%] rounded-3xl bg-background p-2.5 object-contain'
                      }
                      loading="lazy"
                      onError={() => p.logo && markFailed(p.logo)}
                    />
                  ) : (
                    <span className="text-[length:clamp(72px,12vw,140px)] leading-none font-bold tracking-[-0.04em] text-muted-foreground/60">
                      {p.title.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <CardHeader className="gap-2 p-[22px_24px_4px]">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] leading-[normal] tracking-[0.12em] text-muted-foreground uppercase">
                    {p.year && <span>{p.year}</span>}
                    {p.featured && <Badge variant="secondary">Featured</Badge>}
                  </div>
                  <CardTitle
                    className={
                      p.featured
                        ? 'text-[26px] leading-[normal] max-[720px]:text-xl'
                        : 'text-xl leading-[normal]'
                    }
                  >
                    {p.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 px-6 pt-1 pb-6">
                  <CardDescription className="text-sm leading-[1.6]">{p.desc}</CardDescription>
                  {p.tags && p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <Badge key={t} variant="outline" className="font-mono text-[11px] font-normal text-muted-foreground">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </a>
            </Card>
          )
        })}
      </div>
    </SectionShell>
  )
}
