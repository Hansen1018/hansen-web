import SectionShell from './SectionShell'
import { profile } from '@/data/profile'

export default function AboutSection() {
  return (
    <SectionShell id="about" index="01" eyebrow="About" title="关于我">
      <div className="grid grid-cols-[1.4fr_1fr] items-start gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <div className="max-w-[56ch]">
          <p className="m-0 mb-5 text-xl leading-[1.6] font-normal tracking-[-0.005em] text-[var(--ink-1)]">
            {profile.about.intro}
          </p>
          {profile.about.paragraphs.map((p, i) => (
            <p key={i} className="m-0 mb-3.5 text-[15px] leading-[1.75] text-[var(--ink-2)]">
              {p}
            </p>
          ))}
        </div>

        <ul className="m-0 grid list-none auto-rows-fr grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] p-0">
          {profile.about.highlights.map((h, i) => (
            <li
              key={i}
              className="flex flex-col gap-1.5 bg-white/[0.02] px-5 py-[22px] transition-colors duration-300 hover:bg-white/[0.04]"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--ink-3)] uppercase">
                {h.label}
              </span>
              <span className="text-base leading-[normal] font-medium tracking-[-0.01em] text-[var(--ink-1)]">{h.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  )
}
