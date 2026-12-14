import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function TimelineSection() {
  return (
    <SectionShell id="timeline" index="05" eyebrow="Journey" title="经历">
      {profile.timeline.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-12 text-center text-sm leading-[normal] text-muted-foreground">
          暂无经历。请到{' '}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-xs leading-[normal] text-foreground">
            src/data/profile/timeline.ts
          </code>{' '}
          的 <code>profileTimeline</code> 数组添加。
        </div>
      ) : (
        <ol className="m-0 list-none border-l border-border p-0 pl-6">
          {profile.timeline.map((item, i) => (
            <li key={i} className="relative pb-6 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[27px] size-2.5 rounded-full border-2 border-background bg-muted-foreground"
              />
              <Card className="gap-2 py-4 transition-colors duration-200 hover:border-muted-foreground/40">
                <CardHeader className="gap-2 px-5">
                  <div className="flex items-baseline gap-2">
                    <Badge variant="secondary" className="font-mono text-[11px] font-normal">
                      {item.year}
                    </Badge>
                    <span className="font-mono text-xs leading-[normal] text-muted-foreground">{item.org}</span>
                  </div>
                  <CardTitle className="text-base leading-[normal]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-5">
                  <CardDescription className="text-sm leading-[1.65]">{item.desc}</CardDescription>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      )}
    </SectionShell>
  )
}
