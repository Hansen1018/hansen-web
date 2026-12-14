import SectionShell from './SectionShell'
import { profile } from '@/data/profile'

export default function SideHustleSection() {
  if (profile.sideHustles.length === 0) {
    return (
      <SectionShell id="side" index="06" eyebrow="Side Hustle" title="副业">
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--line-strong)] p-12 text-center text-sm leading-[normal] text-[var(--ink-3)]">
          暂无内容。请到{' '}
          <code className="rounded-[4px] bg-[var(--glass-bg)] px-1.5 py-0.5 font-mono text-xs leading-[normal] text-[var(--ink-1)] [[data-theme=light]_&]:border [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]">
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
            <div
              className={[
                'flex w-full flex-col gap-2.5 rounded-[var(--radius-md)] px-6 py-[22px]',
                'border border-[var(--line)] bg-[var(--glass-bg)] text-inherit no-underline',
                'transition-[background,border-color,transform] duration-300',
                'hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:bg-[var(--glass-bg-hover)]',
              ].join(' ')}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 text-[17px] leading-[normal] font-semibold tracking-[-0.005em] text-[var(--ink-1)]">
                  {h.title}
                </h3>
                {h.status && (
                  <span
                    className={[
                      'flex-none rounded-full border border-[rgba(34,211,238,0.25)] bg-[rgba(34,211,238,0.08)] px-2 py-0.5',
                      'font-mono text-[11px] leading-[normal] tracking-[0.1em] text-[var(--accent-2)] uppercase',
                      '[[data-theme=light]_&]:border-[rgba(34,211,238,0.45)] [[data-theme=light]_&]:bg-[rgba(34,211,238,0.12)]',
                      '[[data-theme=light]_&]:[text-shadow:0_0_8px_var(--accent-2-glow)] [[data-theme=light]_&]:shadow-[0_0_12px_rgba(34,211,238,0.25)]',
                    ].join(' ')}
                  >
                    {h.status}
                  </span>
                )}
              </div>
              {h.desc && <p className="m-0 text-sm leading-[1.65] text-[var(--ink-2)]">{h.desc}</p>}
              {h.tags && h.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {h.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-[3px] font-mono text-[11px] leading-[normal] text-[var(--ink-2)] [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <div className="ml-auto inline-flex items-center gap-3.5">
                  {h.probe && (
                    <a
                      href={h.probe}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-none items-center gap-1 font-mono text-[11px] leading-[normal] tracking-[0.04em] text-[var(--accent-3)] no-underline transition-[transform,color] duration-300 hover:translate-x-0.5 hover:text-[var(--ink-1)] [[data-theme=light]_&]:[text-shadow:0_0_10px_var(--accent-2-glow)]"
                    >
                      实时状态 ↗
                    </a>
                  )}
                  <a
                    href={h.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-none items-center gap-1 font-mono text-[11px] leading-[normal] tracking-[0.04em] text-[var(--accent-2)] no-underline transition-[transform,color] duration-300 hover:translate-x-0.5 hover:text-[var(--ink-1)] [[data-theme=light]_&]:[text-shadow:0_0_10px_var(--accent-2-glow)]"
                  >
                    咨询 →
                  </a>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
