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
      variant="outline"
      size="icon"
      data-testid="theme-toggle"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-disabled={!mounted}
      className={[
        'fixed top-[18px] right-[18px] z-50',
        'aria-disabled:cursor-default aria-disabled:opacity-50',
        // ≤720px: nudged left so it clears the mobile menu button
        'max-[720px]:top-[14px] max-[720px]:right-16',
      ].join(' ')}
    >
      <span aria-hidden="true" suppressHydrationWarning className="inline-flex items-center justify-center text-inherit">
        {isDark ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
      </span>
    </Button>
  )
}
