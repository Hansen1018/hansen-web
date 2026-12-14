import SectionShell from './SectionShell'
import { profile } from '@/data/profile'

export default function TimelineSection() {
  return (
    <SectionShell id="timeline" index="05" eyebrow="Journey" title="经历">
      {profile.timeline.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--line-strong)] p-12 text-center text-sm leading-[normal] text-[var(--ink-3)]">
          暂无经历。请到{' '}
          <code className="rounded-[4px] bg-[var(--glass-bg)] px-1.5 py-0.5 font-mono text-xs leading-[normal] text-[var(--ink-1)] [[data-theme=light]_&]:border [[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]">
            src/data/profile/timeline.ts
          </code>{' '}
          的 <code>profileTimeline</code> 数组添加。
        </div>
      ) : (
        <ol className="relative m-0 list-none p-0">
          {/* Vertical connector (was an ::before on the list). */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-[linear-gradient(180deg,transparent,var(--line-strong)_12%,var(--line-strong)_88%,transparent)] [[data-theme=light]_&]:bg-[linear-gradient(180deg,transparent,rgba(8,12,24,0.35)_12%,rgba(8,12,24,0.35)_88%,transparent)]"
          />
          {profile.timeline.map((item, i) => (
            <li
              key={i}
              className="group relative grid grid-cols-[28px_1fr] gap-6 pt-3 pb-7 last:pb-0"
            >
              <div className="relative flex justify-center pt-3.5">
                <span
                  className={[
                    'size-3.5 rounded-full border-2 border-[var(--ink-3)] bg-[var(--bg-0)]',
                    'shadow-[0_0_0_4px_rgba(255,255,255,0.02)]',
                    'transition-[background,border-color,box-shadow] duration-300',
                    'group-hover:border-[var(--accent-1)] group-hover:bg-[var(--accent-1)]',
                    'group-hover:shadow-[0_0_0_4px_rgba(124,92,255,0.15),0_0_16px_rgba(124,92,255,0.5)]',
                  ].join(' ')}
                />
              </div>
              <div
                className={[
                  'rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--glass-bg)] px-5 py-4',
                  'transition-[background,border-color,transform] duration-300',
                  'group-hover:translate-x-1 group-hover:border-[var(--line-strong)] group-hover:bg-[var(--glass-bg-hover)]',
                  '[[data-theme=light]_&]:border-[rgba(8,12,24,0.15)] [[data-theme=light]_&]:bg-[var(--bg-1)]',
                  '[[data-theme=light]_&]:shadow-[0_1px_2px_rgba(8,12,24,0.04),0_4px_10px_-4px_rgba(8,12,24,0.06)]',
                  '[[data-theme=light]_&]:group-hover:border-[rgba(34,211,238,0.5)] [[data-theme=light]_&]:group-hover:bg-[var(--bg-1)]',
                  '[[data-theme=light]_&]:group-hover:shadow-[0_1px_2px_rgba(8,12,24,0.06),0_8px_18px_-4px_rgba(8,12,24,0.10)]',
                ].join(' ')}
              >
                <div className="mb-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-xs leading-[normal] tracking-[0.1em] text-[var(--accent-2)] [[data-theme=light]_&]:font-semibold [[data-theme=light]_&]:[text-shadow:0_0_12px_var(--accent-2-glow)]">
                    {item.year}
                  </span>
                  <span className="font-mono text-xs leading-[normal] text-[var(--ink-3)]">{item.org}</span>
                </div>
                <h3 className="m-0 mb-1.5 text-base leading-[normal] font-medium tracking-[-0.005em] text-[var(--ink-1)]">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-[1.65] text-[var(--ink-2)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </SectionShell>
  )
}
