'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { socialIconPaths, getSocialHandle } from './socialIcons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const TYPE_SPEED = 110
const DELETE_SPEED = 60
const PAUSE_FULL = 1600
const PAUSE_EMPTY = 350

const HERO_SOCIALS = profile.socials.map((s) => ({
  ...s,
  handle: getSocialHandle(s.url, s.label),
}))

const AVATAR_SIZE = 460

const FADE_UP = 'opacity-0 translate-y-2 animate-fade-up motion-reduce:animate-none motion-reduce:translate-y-0 motion-reduce:opacity-100'

export default function HeroSection({ scrollFaded = false }: { scrollFaded?: boolean }) {
  const [typed, setTyped] = useState('')
  const [imgErr, setImgErr] = useState(false)
  const word = profile.name

  useEffect(() => {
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
          {profile.avatar && !imgErr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              className="absolute inset-0 z-[1] size-full rounded-full border border-border bg-muted object-cover"
              width={AVATAR_SIZE}
              height={AVATAR_SIZE}
              decoding="async"
              fetchPriority="high"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center rounded-full border border-border bg-muted text-[42px] font-semibold tracking-[-0.02em] text-foreground">
              <span>{profile.initials}</span>
            </div>
          )}
          <span
            className="absolute right-1 bottom-1 z-[2] grid size-[22px] place-items-center rounded-full bg-background ring-1 ring-border"
            role="status"
            aria-label={profile.availability}
            title={profile.availability}
          >
            <span
              aria-hidden="true"
              className="size-3 animate-pulse-dot rounded-full bg-[var(--accent-success)] motion-reduce:animate-none"
            />
          </span>
        </div>

        <div className={`-mt-4 mb-[22px] inline-flex items-center gap-2 ${FADE_UP}`} style={{ animationDelay: '.1s' }}>
          {HERO_SOCIALS.map((s) => (
            <Button
              key={s.label}
              asChild
              variant="outline"
              size="icon"
              className="size-9 rounded-full text-muted-foreground hover:text-foreground"
            >
              <a
                href={s.url}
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
            </Button>
          ))}
        </div>

        <div className={`mb-7 inline-flex flex-wrap justify-center gap-2 ${FADE_UP}`} style={{ animationDelay: '.15s' }}>
          <Badge variant="outline" className="gap-2 font-normal text-muted-foreground">
            <span aria-hidden="true" className="size-[7px] flex-none animate-pulse-dot rounded-full bg-[var(--accent-success)] motion-reduce:animate-none" />
            {profile.status}
          </Badge>
          <Badge variant="outline" className="gap-2 font-normal text-muted-foreground">
            <span aria-hidden="true" className="size-[7px] flex-none rounded-full bg-muted-foreground" />
            {profile.location}
          </Badge>
          <Badge variant="outline" className="gap-2 font-normal text-muted-foreground">
            <span aria-hidden="true" className="size-[7px] flex-none rounded-full bg-muted-foreground" />
            {profile.availability}
          </Badge>
        </div>

        <h1 className={`m-0 flex flex-col items-center gap-2 leading-none ${FADE_UP}`} style={{ animationDelay: '.22s' }}>
          <span className="text-[length:clamp(14px,1.6vw,16px)] font-normal tracking-[0.04em] text-muted-foreground">
            👋 Hi, I&apos;m
          </span>
          <span
            data-slot="hero-name-text"
            className="text-[length:clamp(48px,9vw,96px)] font-bold tracking-[-0.04em] text-foreground max-[720px]:text-[length:clamp(40px,13vw,72px)]"
          >
            {typed}
            <span
              data-slot="hero-caret"
              aria-hidden="true"
              className="ml-1 -mb-[0.05em] inline-block h-[0.85em] w-1 animate-caret-blink rounded-[2px] bg-foreground align-middle motion-reduce:animate-none"
            />
            <span className="ml-0.5 inline-block text-foreground">.</span>
          </span>
        </h1>

        <p className={`m-0 mt-6 text-[length:clamp(16px,2vw,20px)] font-normal tracking-[-0.005em] text-muted-foreground ${FADE_UP}`} style={{ animationDelay: '.3s' }}>
          {profile.role}
        </p>

        <p className={`mx-auto mt-3 mb-0 max-w-[520px] text-[15px] leading-[1.7] text-muted-foreground ${FADE_UP}`} style={{ animationDelay: '.38s' }}>
          {profile.tagline}
        </p>

        <div className={`mt-9 flex gap-3 ${FADE_UP}`} style={{ animationDelay: '.46s' }}>
          <Button asChild size="lg" className="rounded-full">
            <a href="#projects">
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
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <a href="https://blog.hansendong.top/about" target="_blank" rel="noopener noreferrer">
              联系我
            </a>
          </Button>
        </div>
      </div>

      <a
        href="#about"
        aria-label="向下滚动"
        aria-hidden={scrollFaded || undefined}
        tabIndex={scrollFaded ? -1 : undefined}
        className={`absolute bottom-[var(--scroll-pill-gap,32px)] left-1/2 grid h-[var(--scroll-pill-height,38px)] w-[22px] -translate-x-1/2 place-items-start justify-items-center rounded-full border-[1.5px] border-border pt-1.5 transition-[border-color,opacity] duration-300 [&.is-faded]:pointer-events-none [&.is-faded]:opacity-0 hover:border-muted-foreground motion-reduce:transition-none ${scrollFaded ? 'is-faded' : ''}`}
      >
        <span
          aria-hidden="true"
          className="h-2 w-[1.5px] animate-scroll-line rounded-[2px] bg-muted-foreground motion-reduce:animate-none"
        />
      </a>
    </section>
  )
}
