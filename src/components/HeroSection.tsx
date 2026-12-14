'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { socialIconPaths, getSocialHandle } from './socialIcons'

const TYPE_SPEED = 110
const DELETE_SPEED = 60
const PAUSE_FULL = 1600
const PAUSE_EMPTY = 350

// Derived once at module load — profile.socials is static, no need to re-derive per render.
const HERO_SOCIALS = profile.socials.map((s) => ({
  ...s,
  handle: getSocialHandle(s.url, s.label),
}))

// Avatar dimensions match GitHub avatar size used in profile.avatar (?s=460).
const AVATAR_SIZE = 460

// Entrance animation: fade + 8px rise. Delays come from the markup.
const FADE_UP = 'opacity-0 translate-y-2 animate-fade-up motion-reduce:animate-none motion-reduce:translate-y-0 motion-reduce:opacity-100'

/**
 * HeroSection — first screen: avatar / social / status chips / typewriter name / CTA / scroll indicator.
 * Typewriter loops profile.name, controlled by type/delete state machine.
 */
interface HeroSectionProps {
  scrollFaded?: boolean
}

export default function HeroSection({ scrollFaded = false }: HeroSectionProps) {
  const [typed, setTyped] = useState('')
  const [imgErr, setImgErr] = useState(false)
  const word = profile.name

  useEffect(() => {
    // Respect prefers-reduced-motion: render the name once, skip the loop.
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setTimeout> | null = null
    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      if (timer) clearTimeout(timer)
      setTyped(word)
    }
    reducedMotionQuery.addEventListener('change', onReducedMotionChange)

    if (reducedMotionQuery.matches) {
      setTyped(word)
      return () => {
        reducedMotionQuery.removeEventListener('change', onReducedMotionChange)
      }
    }

    let charIdx = 0
    let phase: 'typing' | 'deleting' | 'pause' = 'typing'

    function tick() {
      if (phase === 'typing') {
        if (charIdx < word.length) {
          charIdx++
          setTyped(word.slice(0, charIdx))
          timer = setTimeout(tick, TYPE_SPEED)
        } else {
          phase = 'pause'
          timer = setTimeout(() => {
            phase = 'deleting'
            tick()
          }, PAUSE_FULL)
        }
      } else if (phase === 'deleting') {
        if (charIdx > 0) {
          charIdx--
          setTyped(word.slice(0, charIdx))
          timer = setTimeout(tick, DELETE_SPEED)
        } else {
          timer = setTimeout(() => {
            phase = 'typing'
            tick()
          }, PAUSE_EMPTY)
        }
      }
    }

    tick()
    return () => {
      if (timer) clearTimeout(timer)
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange)
    }
  }, [word])

  return (
    <section id="hero" className="relative grid min-h-screen place-items-center pt-[120px] pb-20">
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
        <div className={`relative mb-9 size-28 ${FADE_UP}`} style={{ animationDelay: '.05s' }}>
          <div className="absolute -inset-2.5 animate-ring-spin rounded-full bg-[conic-gradient(from_180deg,var(--accent-1),var(--accent-2),var(--accent-3),var(--accent-1))] opacity-55 blur-[14px]" />
          {profile.avatar && !imgErr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              className="absolute inset-0 z-[1] size-full rounded-full border border-[var(--line-strong)] bg-[var(--bg-1)] object-cover shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_40px_-20px_rgba(0,0,0,0.6)]"
              width={AVATAR_SIZE}
              height={AVATAR_SIZE}
              decoding="async"
              fetchPriority="high"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center rounded-full border border-[var(--line-strong)] bg-[linear-gradient(135deg,#1a1d28_0%,#0e1018_100%)] text-[42px] font-semibold tracking-[-0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_40px_-20px_rgba(0,0,0,0.6)]">
              <span>{profile.initials}</span>
            </div>
          )}
          <span
            className="absolute right-1 bottom-1 z-[2] grid size-[22px] place-items-center rounded-full bg-[var(--bg-0)]"
            role="status"
            aria-label={profile.availability}
            title={profile.availability}
          >
            <span
              aria-hidden="true"
              className="size-3 animate-pulse-dot rounded-full bg-[var(--accent-success)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-success)_18%,transparent),0_0_12px_var(--accent-success-glow)] motion-reduce:animate-none"
            />
          </span>
        </div>

        <div className={`-mt-4 mb-[22px] inline-flex items-center gap-2 ${FADE_UP}`} style={{ animationDelay: '.1s' }}>
          {HERO_SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              className="grid size-9 place-items-center rounded-full border border-[var(--line)] bg-white/[0.035] text-[var(--ink-2)] no-underline transition-[background,border-color,color,transform] duration-[250ms] hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:bg-white/[0.08] hover:text-[var(--ink-1)]"
              target="_blank"
              rel="noopener noreferrer"
              title={`${s.label}: ${s.handle || s.url}`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path
                  d={
                    socialIconPaths[s.icon as keyof typeof socialIconPaths] || socialIconPaths.link
                  }
                />
              </svg>
            </a>
          ))}
        </div>

        <div className={`mb-7 inline-flex flex-wrap justify-center gap-2 ${FADE_UP}`} style={{ animationDelay: '.15s' }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.035] px-3.5 py-1.5 font-mono text-xs leading-[normal] tracking-[0.02em] text-[var(--ink-2)] transition-[background,border-color,color,transform] duration-[250ms] hover:-translate-y-px hover:border-[var(--line-strong)] hover:bg-white/[0.07] hover:text-[var(--ink-1)]">
            <span
              aria-hidden="true"
              className="size-[7px] flex-none animate-pulse-dot rounded-full bg-[var(--accent-success)] shadow-[0_0_0_2px_color-mix(in_srgb,var(--accent-success)_18%,transparent),0_0_8px_var(--accent-success-glow)] motion-reduce:animate-none"
            />
            {profile.status}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.035] px-3.5 py-1.5 font-mono text-xs leading-[normal] tracking-[0.02em] text-[var(--ink-2)] transition-[background,border-color,color,transform] duration-[250ms] hover:-translate-y-px hover:border-[var(--line-strong)] hover:bg-white/[0.07] hover:text-[var(--ink-1)]">
            <span
              aria-hidden="true"
              className="size-[7px] flex-none rounded-full bg-[var(--accent-2)] shadow-[0_0_0_2px_color-mix(in_srgb,var(--accent-2)_18%,transparent),0_0_8px_rgba(34,211,238,0.5)]"
            />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.035] px-3.5 py-1.5 font-mono text-xs leading-[normal] tracking-[0.02em] text-[var(--ink-2)] transition-[background,border-color,color,transform] duration-[250ms] hover:-translate-y-px hover:border-[var(--line-strong)] hover:bg-white/[0.07] hover:text-[var(--ink-1)]">
            <span
              aria-hidden="true"
              className="size-[7px] flex-none rounded-full bg-[var(--accent-1)] shadow-[0_0_0_2px_color-mix(in_srgb,var(--accent-1)_18%,transparent),0_0_8px_rgba(124,92,255,0.5)]"
            />
            {profile.availability}
          </span>
        </div>

        <h1 className={`m-0 flex flex-col items-center gap-2 leading-none ${FADE_UP}`} style={{ animationDelay: '.22s' }}>
          <span className="text-[length:clamp(14px,1.6vw,16px)] font-normal tracking-[0.04em] text-[var(--ink-3)]">
            👋 Hi, I&apos;m
          </span>
          <span data-slot="hero-name-text" className="bg-[linear-gradient(180deg,var(--ink-1)_0%,var(--ink-3)_100%)] bg-clip-text text-[length:clamp(48px,9vw,96px)] font-bold tracking-[-0.04em] text-transparent max-[720px]:text-[length:clamp(40px,13vw,72px)]">
            {typed}
            <span
              aria-hidden="true"
              data-slot="hero-caret"
              className="ml-1 -mb-[0.05em] inline-block h-[0.85em] w-1 animate-caret-blink rounded-[2px] bg-[image:var(--accent-grad)] align-middle motion-reduce:animate-none"
            />
            <span className="ml-0.5 inline-block bg-[image:var(--accent-grad)] bg-clip-text text-transparent">.</span>
          </span>
        </h1>

        <p className={`m-0 mt-6 text-[length:clamp(16px,2vw,20px)] font-normal tracking-[-0.005em] text-[var(--ink-2)] ${FADE_UP}`} style={{ animationDelay: '.3s' }}>
          {profile.role}
        </p>

        <p className={`mx-auto mt-3 mb-0 max-w-[520px] text-[15px] leading-[1.7] text-[var(--ink-3)] ${FADE_UP}`} style={{ animationDelay: '.38s' }}>
          {profile.tagline}
        </p>

        <div className={`mt-9 flex gap-3 ${FADE_UP}`} style={{ animationDelay: '.46s' }}>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-[image:var(--accent-grad)] px-[22px] py-3 text-sm leading-[normal] font-medium tracking-[0.01em] text-white no-underline shadow-[0_10px_30px_-10px_rgba(124,92,255,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] transition-[transform,box-shadow] duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(124,92,255,0.7),inset_0_1px_0_rgba(255,255,255,0.25)]"
          >
            查看作品
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="https://blog.hansendong.top/about"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.04] px-[22px] py-3 text-sm leading-[normal] font-medium tracking-[0.01em] text-[var(--ink-1)] no-underline backdrop-blur-[8px] transition-[transform,background,border-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:bg-white/[0.08]"
          >
            联系我
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="向下滚动"
        aria-hidden={scrollFaded || undefined}
        tabIndex={scrollFaded ? -1 : undefined}
        className={`absolute bottom-[var(--scroll-pill-gap,32px)] left-1/2 grid h-[var(--scroll-pill-height,38px)] w-[22px] -translate-x-1/2 place-items-start justify-items-center rounded-full border-[1.5px] border-[var(--line-strong)] pt-1.5 transition-[border-color,opacity] duration-300 [&.is-faded]:pointer-events-none [&.is-faded]:opacity-0 hover:border-[var(--ink-2)] motion-reduce:transition-none ${scrollFaded ? 'is-faded' : ''}`}
      >
        <span
          aria-hidden="true"
          className="h-2 w-[1.5px] animate-scroll-line rounded-[2px] bg-[var(--ink-2)] motion-reduce:animate-none"
        />
      </a>
    </section>
  )
}
