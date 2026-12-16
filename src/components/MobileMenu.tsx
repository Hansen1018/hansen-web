'use client'

import { useRef, useState } from 'react'
import { navSections } from '@/data/profile'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

interface MobileMenuProps {
  active: string
  onJump: (id: string) => void
}

/**
 * MobileMenu — mobile hamburger + right-side drawer, built on the shadcn Sheet
 * (Radix Dialog): focus trap, Escape-to-close, aria wiring, inert background and
 * body scroll lock all come from Radix instead of hand-rolled effects.
 */
export default function MobileMenu({ active, onJump }: MobileMenuProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const jump = (id: string) => {
    setOpen(false)
    onJump(id)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          ref={triggerRef}
          type="button"
          variant="outline"
          size="icon"
          data-testid="mobile-menu-trigger"
          aria-label="菜单"
          className="fixed top-[14px] right-[14px] z-100 hidden max-[900px]:inline-flex"
        >
          <span className="relative flex h-[14px] w-5 flex-col justify-between" aria-hidden="true">
            <span className="block h-0.5 rounded-[1px] bg-current" />
            <span className="block h-0.5 rounded-[1px] bg-current" />
            <span className="block h-0.5 rounded-[1px] bg-current" />
          </span>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        overlayClassName="bg-black/30 backdrop-blur-sm transition-opacity duration-250"
        data-testid="mobile-menu-drawer"
        aria-label="主导航"
        className={[
          // geometry
          'w-[min(260px,72vw)] max-w-[min(260px,72vw)] gap-0 border-l border-border',
          'pt-[72px] px-4 pb-6',
          'bg-popover text-popover-foreground shadow-xl',
          'overflow-y-auto overscroll-contain',
          // slide instead of shadcn's default enter/exit keyframes
          'animate-none data-[state=open]:animate-none data-[state=closed]:animate-none',
          'transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
          'data-[state=closed]:translate-x-full data-[state=open]:translate-x-0',
        ].join(' ')}
      >
        <SheetTitle className="sr-only">主导航</SheetTitle>
        <SheetClose asChild>
          <Button
            type="button"
            variant="outline"
            size="icon"
            data-testid="mobile-menu-close"
            aria-label="关闭菜单"
            className="fixed top-[14px] right-[14px] z-100"
          >
            <span className="relative flex h-[14px] w-5 flex-col justify-between" aria-hidden="true">
              <span className="block h-0.5 translate-y-[6px] rotate-45 rounded-[1px] bg-current" />
              <span className="block h-0.5 rounded-[1px] bg-current opacity-0" />
              <span className="block h-0.5 -translate-y-[6px] -rotate-45 rounded-[1px] bg-current" />
            </span>
          </Button>
        </SheetClose>
        <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
          {navSections.map((s) => {
            const isActive = active === s.id
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => jump(s.id)}
                  className={[
                    'flex w-full items-center gap-3.5 rounded-4xl border-0 px-3.5 py-3 text-left',
                    'font-mono text-sm font-medium tracking-[0.06em] cursor-pointer',
                    'transition-colors duration-150',
                    isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
                    'hover:bg-accent hover:text-accent-foreground',
                    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
                  ].join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'size-2 shrink-0 rounded-full bg-current transition-[transform,background,box-shadow] duration-300',
                      isActive
                        ? 'scale-[1.35] bg-primary'
                        : '',
                    ].join(' ')}
                  />
                  <span>{s.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </SheetContent>
    </Sheet>
  )
}
