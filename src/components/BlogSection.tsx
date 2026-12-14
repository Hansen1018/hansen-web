'use client'

import { useEffect, useRef, useState } from 'react'
import SectionShell from './SectionShell'
import { profile } from '@/data/profile'

interface BlogPost {
  date: string
  title: string
  url: string
  description: string
  content?: string  // markdown full text returned by hugo index.json, currently not consumed, kept for typing
  tags?: string[]
}

const blogCfg = profile.blog  // profile.blog is always defined (BlogConfig required field)

const CARD_LIGHT =
  '[[data-theme=light]_&]:border-[var(--line-stronger)] [[data-theme=light]_&]:bg-[var(--bg-1)] [[data-theme=light]_&]:shadow-[0_1px_2px_rgba(8,12,24,0.06),0_6px_16px_-4px_rgba(8,12,24,0.08)]'
const CARD_LIGHT_HOVER =
  '[[data-theme=light]_&]:hover:border-[rgba(34,211,238,0.55)] [[data-theme=light]_&]:hover:bg-[var(--bg-1)] [[data-theme=light]_&]:hover:shadow-[0_1px_2px_rgba(8,12,24,0.08),0_12px_28px_-8px_rgba(8,12,24,0.14)]'

/**
 * BlogSection — client-side fetches latest articles from the configured feed URL.
 * - Single in-flight AbortController ref prevents overlapping fetches from racing
 *   (visibilitychange + setInterval would otherwise cancel each other via the
 *   outer effect's AbortController, but the newer one wins).
 * - Loading/error/empty states are wrapped in role="status" aria-live="polite"
 *   so screen readers announce the transition.
 */
export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const inFlightRef = useRef<AbortController | null>(null)

  useEffect(() => {
    async function load() {
      // Cancel any in-flight request before starting a new one.
      inFlightRef.current?.abort()
      const ctrl = new AbortController()
      inFlightRef.current = ctrl

      try {
        const res = await fetch(`${blogCfg.feed}?v=${Date.now()}`, {
          cache: 'no-store',
          signal: ctrl.signal,
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const all = await res.json()
        if (!ctrl.signal.aborted) {
          const arr = Array.isArray(all) ? all : []
          // Dedupe by URL — Hugo index.json occasionally surfaces duplicates
          // when a post is listed under multiple sections.
          const seen = new Set<string>()
          const unique = arr.filter((p: BlogPost) => {
            if (!p.url) return true
            if (seen.has(p.url)) return false
            seen.add(p.url)
            return true
          })
          setPosts(unique.slice(0, blogCfg.limit || 3))
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        if (!ctrl.signal.aborted) {
          setError(err instanceof Error ? err.message : String(err))
        }
      } finally {
        if (!ctrl.signal.aborted) setLoading(false)
      }
    }

    load()
    // 5-minute polling + immediate fetch when tab becomes visible again: new articles don't require reload
    const REFRESH_INTERVAL_MS = 5 * 60 * 1000
    const interval = setInterval(load, REFRESH_INTERVAL_MS)
    const onVisibility = () => {
      if (document.visibilityState === 'visible') load()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      inFlightRef.current?.abort()
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // Chinese long format: 2026-08-16 → 2026年8月16日
  const formatDate = (d: string) => {
    const dt = new Date(d)
    if (isNaN(dt.getTime())) return d
    return dt.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const gridClass = 'mb-5 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4'

  return (
    <SectionShell id="blog" index="04" eyebrow="Latest" title="Blog">
      <p role="status" aria-live="polite" className="sr-only">
        {loading ? '正在加载最新文章' : error ? '加载失败' : posts.length > 0 ? `已加载 ${posts.length} 篇文章` : '暂无文章'}
      </p>
      {loading ? (
        <div className={gridClass}>
          <p className="py-4 text-sm leading-[normal] text-[var(--ink-3)]">加载中…</p>
        </div>
      ) : error ? (
        <div className={gridClass}>
          <p className="py-4 text-sm leading-[normal] text-[var(--ink-3)]">博客最新文章暂时无法索取，等会再试。</p>
        </div>
      ) : posts.length === 0 ? (
        <div className={gridClass}>
          <p className="py-4 text-sm leading-[normal] text-[var(--ink-3)]">
            还没有文章，先去{' '}
            <a
              href={blogCfg.moreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[rgb(120,220,235)] no-underline [[data-theme=light]_&]:text-[var(--accent-2)] [[data-theme=light]_&]:[text-shadow:0_0_10px_var(--accent-2-glow)]"
            >
              blog.hansendong.top
            </a>{' '}
            看看。
          </p>
        </div>
      ) : (
        <div className={gridClass}>
          {posts.map((p, i) => (
            <article
              data-slot="blog-card"
              key={p.url || `blog-${i}`}
              className={[
                'flex flex-col gap-2 rounded-[14px] border border-[var(--glass-border)] bg-[var(--glass-bg)] p-[1.25rem_1.25rem_1rem]',
                'transition-[transform,border-color,background] duration-200',
                'hover:-translate-y-0.5 hover:border-[rgba(120,200,220,0.55)] hover:bg-[var(--glass-bg-hover)]',
                CARD_LIGHT,
                CARD_LIGHT_HOVER,
              ].join(' ')}
            >
              <div className="text-xs leading-[normal] tracking-[0.04em] text-[var(--ink-3)] uppercase">
                {formatDate(p.date)}
              </div>
              <h3 className="m-0 text-[17px] leading-[1.4] font-semibold">
                <a
                  href={`${blogCfg.base}${p.url || '#'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit no-underline hover:text-[rgb(120,220,235)]"
                >
                  {p.title}
                </a>
              </h3>
              <p className="m-0 line-clamp-3 text-sm leading-[1.55] text-[var(--ink-2)]">{p.description}</p>
              {p.tags && p.tags.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-[0.35rem] pt-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2 py-[2px] text-[11px] leading-[normal] text-[var(--ink-2)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <a
        href={blogCfg.moreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block text-right text-sm text-[rgb(120,220,235)] no-underline hover:underline [[data-theme=light]_&]:text-[var(--accent-2)] [[data-theme=light]_&]:[text-shadow:0_0_10px_var(--accent-2-glow)]"
      >
        查看博客 →
      </a>
    </SectionShell>
  )
}
