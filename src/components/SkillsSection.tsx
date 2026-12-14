import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { hashHue } from '@/lib/hue'

export default function SkillsSection() {
  const isEmpty =
    profile.skills.length === 0 || profile.skills.every((g) => g.items.length === 0)

  const groups = profile.skills.map((g) => ({
    ...g,
    items: g.items.map((s) => ({ name: s, hue: hashHue(s) })),
  }))

  return (
    <SectionShell id="skills" index="03" eyebrow="Toolbox" title="技能栈">
      {isEmpty ? (
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--line-strong)] p-12 text-center text-sm leading-[normal] text-[var(--ink-3)]">
          暂无数据。请到{' '}
          <code className="rounded-[4px] bg-[var(--glass-bg)] px-1.5 py-0.5 font-mono text-xs leading-[normal] text-[var(--ink-1)] [[data-theme=light]_&]:border [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]">
            src/data/profile/skills.ts
          </code>{' '}
          的 <code>skills</code> 数组添加。
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {groups.map((g) => (
            <div
              key={g.group}
              className="grid grid-cols-[200px_1fr] items-baseline gap-6 border-t border-[var(--line)] py-3.5 last:border-b max-[720px]:grid-cols-1 max-[720px]:gap-3"
            >
              <div className="pt-2 font-mono text-xs leading-[normal] tracking-[0.16em] text-[var(--ink-3)] uppercase [[data-theme=light]_&]:text-[var(--ink-2)] max-[720px]:pt-0">
                {g.group}
              </div>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {g.items.map((item) => (
                  <li
                    key={item.name}
                    className={[
                      'group relative inline-flex cursor-default items-center gap-2 rounded-full px-4 py-2 font-mono tracking-[0.02em]',
                      'border border-[var(--glass-border)] bg-[var(--glass-bg)]',
                      'text-[13px] leading-[normal] text-[var(--ink-1)]',
                      'transition-[background,border-color,color,transform] duration-300',
                      'hover:-translate-y-0.5 hover:border-transparent hover:bg-[var(--glass-bg-hover)]',
                      '[[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]',
                    ].join(' ')}
                    style={{ '--hue': item.hue } as React.CSSProperties}
                  >
                    {/* Hue-tinted hairline that fades in on hover (was a ::before mask ring). */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[-1px] rounded-[inherit] p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: 'linear-gradient(135deg, hsl(var(--hue) 80% 65% / 0.6), transparent 60%)',
                        maskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
                        WebkitMaskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
                        maskOrigin: 'content-box, border-box',
                        WebkitMaskOrigin: 'content-box, border-box',
                        maskComposite: 'exclude',
                        WebkitMaskComposite: 'xor',
                      }}
                    />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </SectionShell>
  )
}
