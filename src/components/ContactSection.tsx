import { profile } from '@/data/profile'
import { socialIconPaths } from './socialIcons'
import { Button } from '@/components/ui/button'

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-[1180px] pt-[clamp(72px,12vh,140px)] pb-8">
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[var(--glass-shadow)] backdrop-blur-[24px] backdrop-saturate-[1.4]">
        {/* Hairline gradient ring (was a ::before with mask-composite). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-px"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0) 30%, rgba(124, 92, 255, 0.25) 100%)',
            maskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
            WebkitMaskImage: 'linear-gradient(#000 0 0), linear-gradient(#000 0 0)',
            maskOrigin: 'content-box, border-box',
            WebkitMaskOrigin: 'content-box, border-box',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
          }}
        />
        {/* Violet bloom (was a ::after radial glow). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[40%] -right-[20%] h-[120%] w-[70%] bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.25),transparent_60%)] blur-[60px]"
        />

        <div className="relative z-[1] flex flex-col items-center gap-4 p-[clamp(40px,6vw,72px)] text-center">
          <span className="font-mono text-xs leading-[normal] tracking-[0.18em] text-[var(--accent-2)] uppercase [[data-theme=light]_&]:font-semibold [[data-theme=light]_&]:[text-shadow:0_0_12px_var(--accent-2-glow)]">
            07 · Get in touch
          </span>
          <h2 className="m-0 mt-2 text-[length:clamp(32px,5vw,56px)] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--ink-1)]">
            让我们一起
            <br />
            <span className="bg-[image:var(--accent-grad)] bg-clip-text text-transparent">做点有意思的事</span>
          </h2>
          <p className="m-0 mt-1 mb-4 text-[15px] leading-[1.7] text-[var(--ink-2)]">
            无论是合作项目、机会分享，或只是想打个招呼——
            <br />
            欢迎随时联系。
          </p>

          <Button
            asChild
            variant="ghost"
            className={[
              'group h-auto gap-3 rounded-full px-7 py-4 has-[>svg]:px-7',
              'bg-[image:var(--accent-grad)] text-base font-medium tracking-[0.01em] text-white tabular-nums no-underline leading-[normal]',
              'shadow-[0_16px_40px_-12px_rgba(124,92,255,0.55),inset_0_1px_0_rgba(255,255,255,0.2)]',
              'transition-[transform,box-shadow] duration-300',
              'hover:-translate-y-0.5 hover:bg-[image:var(--accent-grad)] hover:text-white',
              'hover:shadow-[0_24px_50px_-14px_rgba(124,92,255,0.7),inset_0_1px_0_rgba(255,255,255,0.25)]',
              '[&_svg]:size-[18px]!',
            ].join(' ')}
          >
            <a href={`mailto:${profile.email}`}>
              <span>{profile.email}</span>
              <svg className="transition-transform duration-300 group-hover:translate-x-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
            <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2.5 p-0">
              {profile.socials.map((s) => (
                <li key={s.url}>
                  <Button
                    asChild
                    variant="ghost"
                    className={[
                      'h-auto gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3.5 py-2',
                      'text-[13px] leading-[normal] font-normal text-[var(--ink-2)] no-underline has-[>svg]:px-3.5',
                      'transition-[background,border-color,color,transform] duration-300',
                      'hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:bg-[var(--glass-bg-hover)] hover:text-[var(--ink-1)]',
                      '[[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)]',
                      '[&_svg]:size-[18px]!',
                    ].join(' ')}
                  >
                    <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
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
        </div>
      </div>

      <footer className="mt-12 flex items-center justify-center gap-2.5 font-mono text-xs leading-[normal] tracking-[0.04em] text-[var(--ink-3)]">
        <span>© {new Date().getFullYear()} {profile.name}.</span>
        <span aria-hidden="true" className="text-[var(--ink-4)]">·</span>
        <span>Built with Next.js</span>
      </footer>
    </section>
  )
}
