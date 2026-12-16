import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function SkillsSection() {
  const isEmpty =
    profile.skills.length === 0 || profile.skills.every((g) => g.items.length === 0)

  return (
    <SectionShell id="skills" index="03" eyebrow="Toolbox" title="技能栈">
      {isEmpty ? (
        <div className="rounded-4xl border border-dashed border-border p-12 text-center text-sm leading-[normal] text-muted-foreground">
          暂无数据。请到{' '}
          <code className="rounded-lg bg-muted px-1.5 py-0.5 font-mono text-xs leading-[normal] text-foreground">
            src/data/profile/skills.ts
          </code>{' '}
          的 <code>skills</code> 数组添加。
        </div>
      ) : (
        <div className="flex flex-col">
          {profile.skills.map((g, i) => (
            <div key={g.group}>
              {i > 0 && <Separator />}
              <div className="grid grid-cols-[200px_1fr] items-baseline gap-6 py-4 max-[720px]:grid-cols-1 max-[720px]:gap-3">
                <div className="font-mono text-xs leading-[normal] tracking-[0.16em] text-muted-foreground uppercase">
                  {g.group}
                </div>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {g.items.map((item) => (
                    <li key={item}>
                      <Badge variant="outline" className="font-normal text-muted-foreground">
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionShell>
  )
}
