'use client'

import { useRef, useState } from 'react'
import { navSections } from '@/data/profile'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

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
        <button
          ref={triggerRef}
          type="button"
          data-testid="mobile-menu-trigger"
          aria-label="菜单"
          className={[
            'hidden max-[900px]:inline-flex',
            'fixed top-[14px] right-[14px] z-100 size-9 items-center justify-center rounded-full p-0',
            'border border-[var(--glass-border)] bg-[var(--glass-bg)]',
            'shadow-[var(--glass-shadow)] backdrop-blur-[20px] backdrop-saturate-[1.4]',
            'text-[var(--ink-1)] cursor-pointer transition-[background,border-color,transform] duration-200',
            'hover:bg-[var(--glass-bg-hover)] hover:border-[var(--line-strong)] hover:scale-[1.06]',
            'active:scale-[0.94]',
          ].join(' ')}
        >
          <span className="relative flex h-[14px] w-5 flex-col justify-between" aria-hidden="true">
            <span className="block h-0.5 rounded-[1px] bg-current" />
            <span className="block h-0.5 rounded-[1px] bg-current" />
            <span className="block h-0.5 rounded-[1px] bg-current" />
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        overlayClassName="bg-black/55 backdrop-blur-[4px] transition-opacity duration-250"
        data-testid="mobile-menu-drawer"
        aria-label="主导航"
        className={[
          // geometry
          'w-[min(260px,72vw)] max-w-[min(260px,72vw)] gap-0 border-l border-[var(--glass-border)]',
          'pt-[72px] px-4 pb-6',
          'bg-[rgba(14,16,22,0.92)] shadow-[-12px_0_40px_rgba(0,0,0,0.5)]',
          'backdrop-blur-[24px] backdrop-saturate-[1.6]',
          'overflow-y-auto overscroll-contain',
          // slide instead of shadcn's default enter/exit keyframes
          'animate-none data-[state=open]:animate-none data-[state=closed]:animate-none',
          'transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
          'data-[state=closed]:translate-x-full data-[state=open]:translate-x-0',
        ].join(' ')}
      >
        <SheetTitle className="sr-only">主导航</SheetTitle>
        <SheetClose asChild>
          <button
            type="button"
            data-testid="mobile-menu-close"
            aria-label="关闭菜单"
            className={[
              'fixed top-[14px] right-[14px] z-100 inline-flex size-9 items-center justify-center rounded-full p-0',
              'border border-[var(--glass-border)] bg-[var(--glass-bg)]',
              'shadow-[var(--glass-shadow)] backdrop-blur-[20px] backdrop-saturate-[1.4]',
              'text-[var(--ink-1)] cursor-pointer transition-[background,border-color,transform] duration-200',
              'hover:bg-[var(--glass-bg-hover)] hover:border-[var(--line-strong)] hover:scale-[1.06]',
              'active:scale-[0.94]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-1)]',
            ].join(' ')}
          >
            <span className="relative flex h-[14px] w-5 flex-col justify-between" aria-hidden="true">
              <span className="block h-0.5 translate-y-[6px] rotate-45 rounded-[1px] bg-current" />
              <span className="block h-0.5 rounded-[1px] bg-current opacity-0" />
              <span className="block h-0.5 -translate-y-[6px] -rotate-45 rounded-[1px] bg-current" />
            </span>
          </button>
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
                    'flex w-full items-center gap-3.5 rounded-[var(--radius-sm)] border-0 px-3.5 py-3 text-left',
                    'font-mono text-sm tracking-[0.06em] cursor-pointer',
                    'transition-[color,background] duration-200',
                    isActive
                      ? 'bg-transparent text-[var(--ink-1)]'
                      // The drawer keeps its dark surface in both themes, so the
                      // label must stay light in light mode too (the old light-mode
                      // override painted ink-2 on it: ~1.1:1, invisible).
                      : 'bg-transparent text-[var(--ink-3)]',
                    'hover:text-[var(--ink-1)] hover:bg-[var(--glass-bg)]',
                    'focus-visible:text-[var(--ink-1)] focus-visible:bg-[var(--glass-bg)] focus-visible:outline-none',
                  ].join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'size-2 shrink-0 rounded-full bg-current transition-[transform,background,box-shadow] duration-300',
                      isActive
                        ? 'scale-[1.35] bg-[image:var(--accent-grad)] shadow-[0_0_0_3px_rgba(124,92,255,0.18),0_0_14px_rgba(124,92,255,0.45)]'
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
