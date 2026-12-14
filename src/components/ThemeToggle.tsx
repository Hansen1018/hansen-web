'use client'

import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Theme = 'dark' | 'light'

/**
 * ThemeToggle — top-right floating button, toggles data-theme and writes localStorage.
 * Built on the shadcn Button (icon size) so it shares focus rings, disabled and
 * keyboard behaviour with every other control on the site.
 *
 * The toggle is disabled until mount (data-theme synced) to prevent the pre-mount
 * click race where toggling would write a value based on the SSR-default `dark`
 * regardless of the user's actually-selected theme.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const current =
      (document.documentElement.getAttribute('data-theme') as Theme | null) || 'dark'
    setTheme(current)
    setMounted(true)
  }, [])

  const toggle = () => {
    if (!mounted) return
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch (err) {
      // localStorage may be unavailable (private mode, disabled, quota).
      if (process.env.NODE_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.warn('theme persist failed', err)
      }
    }
  }

  // After mount: dark → show Sun (click to go light); light → show Moon (click to go dark)
  const isDark = !mounted || theme === 'dark'
  const label = !mounted
    ? '主题切换'
    : theme === 'dark'
      ? '切换到浅色模式'
      : '切换到深色模式'

  return (
    <Button
      ref={buttonRef}
      type="button"
      variant="ghost"
      size="icon"
      data-testid="theme-toggle"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-disabled={!mounted}
      className={[
        // geometry + glass surface, matching the previous .theme-toggle rules 1:1
        'fixed top-[18px] right-[18px] z-50 size-10 rounded-full',
        'border border-white/18 bg-white/[0.09] text-white/[0.82]',
        'shadow-[var(--glass-shadow)] backdrop-blur-[24px] backdrop-saturate-[1.4]',
        'transition-[color,background,border-color,transform] duration-200',
        'hover:bg-white/[0.14] hover:text-white hover:border-white/[0.28] hover:scale-[1.06]',
        'active:scale-[0.94]',
        'aria-disabled:cursor-default',
        // ≤720px: nudged left so it clears the mobile menu button
        'max-[720px]:top-[14px] max-[720px]:right-16 max-[720px]:size-9',
        // light theme
        '[[data-theme=light]_&]:bg-white/[0.78] [[data-theme=light]_&]:border-[rgba(8,12,24,0.14)] [[data-theme=light]_&]:text-[rgba(8,12,24,0.78)]',
        '[[data-theme=light]_&]:hover:bg-white/[0.92] [[data-theme=light]_&]:hover:text-[rgba(8,12,24,0.94)] [[data-theme=light]_&]:hover:border-[rgba(8,12,24,0.24)]',
      ].join(' ')}
    >
      <span aria-hidden="true" suppressHydrationWarning className="inline-flex items-center justify-center text-inherit">
        {isDark ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
      </span>
    </Button>
  )
}
