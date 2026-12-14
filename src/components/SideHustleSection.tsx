import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function SideHustleSection() {
  if (profile.sideHustles.length === 0) {
    return (
      <SectionShell id="side" index="06" eyebrow="Side Hustle" title="副业">
        <div className="rounded-lg border border-dashed border-border p-12 text-center text-sm leading-[normal] text-muted-foreground">
          暂无内容。请到{' '}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-xs leading-[normal] text-foreground">
            src/data/profile/side-hustles.ts
          </code>{' '}
          的 <code>profileSideHustles</code> 数组添加。
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell id="side" index="06" eyebrow="Side Hustle" title="副业">
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 max-[720px]:grid-cols-1">
        {profile.sideHustles.map((h, i) => (
          <li key={i} className="flex">
            <Card className="w-full gap-3 py-5 transition-colors duration-200 hover:border-muted-foreground/40">
              <CardHeader className="gap-2 px-5">
                <div className="flex items-baseline justify-between gap-3">
                  <CardTitle className="text-[17px] leading-[normal]">{h.title}</CardTitle>
                  {h.status && (
                    <Badge variant="secondary" className="flex-none font-mono text-[11px] font-normal">
                      {h.status}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 px-5">
                {h.desc && <CardDescription className="text-sm leading-[1.65]">{h.desc}</CardDescription>}
                {h.tags && h.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {h.tags.map((t) => (
                      <Badge key={t} variant="outline" className="font-mono text-[11px] font-normal text-muted-foreground">
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-end gap-2 pt-1">
                  {h.probe && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={h.probe} target="_blank" rel="noopener noreferrer">
                        实时状态 ↗
                      </a>
                    </Button>
                  )}
                  <Button asChild size="sm">
                    <a href={h.link} target="_blank" rel="noopener noreferrer">
                      咨询 →
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
