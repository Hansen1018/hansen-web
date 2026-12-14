'use client'

import { useEffect, useRef, useState } from 'react'

interface SectionShellProps {
  id: string
  index: string
  eyebrow: string
  title: string
  children: React.ReactNode
}

/**
 * SectionShell — shared chrome for every page section: index number, eyebrow
 * label, title, and a thin underline. Mounts an IntersectionObserver to fade
 * the section in once it's within ~85% of the viewport.
 *
 * Typography and chrome are Tailwind utilities; only the reveal state keeps the
 * legacy `is-visible` class (asserted by tests and driven by the observer).
 */
export default function SectionShell({ id, index, eyebrow, title, children }: SectionShellProps) {
  const rootRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    let rafId: number | null = null
    let timerId: ReturnType<typeof setTimeout> | null = null

    const apply = (value: boolean) => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => setVisible(value))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // IntersectionObserver delivers at least one entry by spec, but
        // noUncheckedIndexedAccess makes entries[0] typed as T | undefined.
        const target = entries[0]?.isIntersecting ?? false
        if (timerId) clearTimeout(timerId)
        timerId = setTimeout(() => apply(target), 150)
      },
      {
        // threshold 0 + modest bottom margin: any intersection counts, so
        // short sections near the page bottom still fade in.
        threshold: 0,
        rootMargin: '0px 0px -5% 0px',
      },
    )
    observer.observe(el)

    return () => {
      if (timerId) clearTimeout(timerId)
      if (rafId !== null) cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <section
      id={id}
      ref={rootRef}
      className={[
        'py-[clamp(72px,12vh,140px)]',
        'opacity-0 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity]',
        '[&.is-visible]:opacity-100 [&.is-visible]:duration-[700ms]',
        'motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:will-change-auto',
        visible ? 'is-visible' : '',
      ].join(' ')}
    >
      <header className="mb-12 grid grid-cols-[auto_1fr_auto] items-baseline gap-[18px] pb-1 max-[640px]:grid-cols-[auto_1fr] max-[640px]:gap-3">
        <div className="flex items-baseline gap-3 font-mono text-xs leading-[normal] tracking-[0.18em] text-[var(--ink-3)] uppercase">
          <span className="font-medium text-[var(--accent-2)] [[data-theme=light]_&]:font-semibold [[data-theme=light]_&]:[text-shadow:0_0_14px_var(--accent-2-glow)]">
            {index}
          </span>
          <span className="text-[var(--ink-3)] [[data-theme=light]_&]:text-[var(--ink-2)]">{eyebrow}</span>
        </div>
        <h2 className="m-0 pb-1 text-[length:clamp(28px,4vw,40px)] leading-[1.1] font-semibold tracking-[-0.02em] whitespace-nowrap bg-[linear-gradient(180deg,var(--ink-1)_0%,var(--ink-2)_100%)] bg-clip-text text-transparent">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="h-px w-[clamp(60px,12vw,140px)] self-end bg-[linear-gradient(90deg,var(--line-strong),transparent)] max-[640px]:hidden"
        />
      </header>
      <div>{children}</div>
    </section>
  )
}
