import { navSections } from '@/data/profile'
import { Button } from '@/components/ui/button'

interface SideNavProps {
  active: string
  onJump: (id: string) => void
}

/**
 * SideNav — right-side fixed dot navigation. Display only; state managed by NavController.
 *
 * Built on the shadcn Button (ghost/icon) so keyboard focus and disabled states
 * behave like every other control. The floating label stays a CSS transition
 * rather than a Radix Tooltip on purpose: the active section shows its label
 * permanently, which a hover/focus-only tooltip cannot express.
 */
export default function SideNav({ active, onJump }: SideNavProps) {
  return (
    <nav data-testid="side-nav" className="fixed top-1/2 right-[clamp(20px,3vw,40px)] z-50 -translate-y-1/2 max-[900px]:hidden" aria-label="主导航">
      <ul className="m-0 flex list-none flex-col gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.035] px-2.5 py-3.5 shadow-[var(--glass-shadow)] backdrop-blur-[20px] backdrop-saturate-[1.4]">
        {navSections.map((s) => {
          const isActive = active === s.id
          return (
            <li key={s.id} className="relative">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-current={isActive ? 'true' : undefined}
                aria-label={s.label}
                onClick={() => onJump(s.id)}
                className={[
                  'group relative grid size-7 place-items-center rounded-full p-px',
                  'bg-transparent transition-colors duration-250',
                  'hover:bg-transparent focus-visible:bg-transparent',
                  isActive
                    ? 'text-[var(--ink-1)]'
                    : 'text-[var(--ink-3)] [[data-theme=light]_&]:text-[var(--ink-2)] hover:text-[var(--ink-1)]',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={[
                    'absolute top-1/2 left-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background,box-shadow,transform] duration-300',
                    isActive
                      ? 'size-2.5 bg-[image:var(--accent-grad)] shadow-[0_0_0_3px_rgba(124,92,255,0.18),0_0_16px_rgba(124,92,255,0.5)] [[data-theme=light]_&]:shadow-[0_0_0_3px_rgba(124,92,255,0.22),0_0_10px_rgba(124,92,255,0.45),0_0_22px_rgba(34,211,238,0.6)]'
                      : 'size-1.5 bg-current group-hover:scale-[1.4]',
                  ].join(' ')}
                />
                <span
                  aria-hidden="true"
                  className={[
                    'pointer-events-none absolute top-1/2 right-[calc(100%+12px)] whitespace-nowrap rounded-[6px] border px-2.5 py-1 leading-[normal]',
                    'font-mono text-xs tracking-[0.06em] text-[var(--ink-1)]',
                    'border-[var(--line)] bg-[rgba(20,22,30,0.85)] backdrop-blur-[12px]',
                    '[[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-white/[0.92]',
                    'transition-[opacity,transform] duration-200',
                    isActive
                      ? 'opacity-100 -translate-x-0 -translate-y-1/2'
                      : 'translate-x-1.5 -translate-y-1/2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                  ].join(' ')}
                >
                  {s.label}
                </span>
              </Button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
