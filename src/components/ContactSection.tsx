'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { socialIconPaths } from './socialIcons'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

/**
 * The copyright year is only known on the client. Reading
 * `new Date().getFullYear()` during render bakes the build year into the
 * static export, so after New Year the server text and the client value
 * differ and React 19's hydration recovery re-renders the root (dropping
 * the imperatively-set data-theme). Read the year after mount instead.
 */
function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <>{year === null ? '' : `${year} `}</>
}

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-[1180px] pt-[clamp(72px,12vh,140px)] pb-8">
      <Card className="overflow-hidden py-0">
        <CardContent className="flex flex-col items-center gap-4 p-[clamp(40px,6vw,72px)] text-center">
          <span className="font-mono text-xs leading-[normal] tracking-[0.18em] text-muted-foreground uppercase">
            07 · Get in touch
          </span>
          <h2 className="m-0 mt-2 text-[length:clamp(32px,5vw,56px)] leading-[1.1] font-semibold tracking-[-0.03em] text-foreground">
            让我们一起
            <br />
            <span className="text-muted-foreground">做点有意思的事</span>
          </h2>
          <p className="m-0 mt-1 mb-4 text-[15px] leading-[1.7] text-muted-foreground">
            无论是合作项目、机会分享，或只是想打个招呼——
            <br />
            欢迎随时联系。
          </p>

          <Button asChild size="lg">
            <a href={`mailto:${profile.email}`}>
              <span>{profile.email}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </Button>

          {profile.socials.length > 0 && (
            <ul className="m-0 mt-4 flex list-none flex-wrap justify-center gap-2 p-0">
              {profile.socials.map((s) => (
                <li key={s.url}>
                  <Button asChild variant="outline" size="sm">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                        <path
                          d={
                            socialIconPaths[s.icon as keyof typeof socialIconPaths] ||
                            socialIconPaths.link
                          }
                        />
                      </svg>
                      <span>{s.label}</span>
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <footer className="mt-12 flex items-center justify-center gap-2.5 font-mono text-xs leading-[normal] tracking-[0.04em] text-muted-foreground">
        <span>© <CopyrightYear />{profile.name}.</span>
        <span aria-hidden="true" className="text-muted-foreground/60">·</span>
        <span>Built with Next.js</span>
      </footer>
    </section>
  )
}
