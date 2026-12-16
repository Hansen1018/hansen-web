'use client'

import { useEffect, useRef, useState } from 'react'
import SectionShell from './SectionShell'
import { profile } from '@/data/profile'
import { Card, CardDescription, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface BlogPost {
  date: string
  title: string
  url: string
  description: string
  content?: string
  tags?: string[]
}

const blogCfg = profile.blog

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const inFlightRef = useRef<AbortController | null>(null)

  useEffect(() => {
    async function load() {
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
          <p className="py-4 text-sm leading-[normal] text-muted-foreground">加载中…</p>
        </div>
      ) : error ? (
        <div className={gridClass}>
          <p className="py-4 text-sm leading-[normal] text-muted-foreground">博客最新文章暂时无法索取，等会再试。</p>
        </div>
      ) : posts.length === 0 ? (
        <div className={gridClass}>
          <p className="py-4 text-sm leading-[normal] text-muted-foreground">
            还没有文章，先去{' '}
            <a href={blogCfg.moreUrl} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
              blog.hansendong.top
            </a>{' '}
            看看。
          </p>
        </div>
      ) : (
        <div className={gridClass}>
          {posts.map((p, i) => (
            <Card
              key={p.url || `blog-${i}`}
              data-slot="blog-card"
              className="gap-3 p-5 transition-colors duration-200 hover:border-muted-foreground/40"
            >
              <div className="font-mono text-xs leading-[normal] tracking-[0.04em] text-muted-foreground uppercase">
                {formatDate(p.date)}
              </div>
              <CardTitle className="text-[17px] leading-[1.4] max-[640px]:text-[18px]">
                <a
                  href={`${blogCfg.base}${p.url || '#'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit no-underline hover:underline hover:underline-offset-4"
                >
                  {p.title}
                </a>
              </CardTitle>
              <CardDescription className="line-clamp-3 text-sm leading-[1.55] max-[640px]:text-[15px] max-[640px]:leading-[1.65]">{p.description}</CardDescription>
              {p.tags && p.tags.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {p.tags.slice(0, 3).map((t) => (
                    <Badge key={t} variant="outline" className="font-mono text-[11px] font-normal text-muted-foreground max-[640px]:text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <a
        href={blogCfg.moreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block text-right text-sm text-foreground no-underline hover:underline hover:underline-offset-4 max-[640px]:text-[15px]"
      >
        查看博客 →
      </a>
    </SectionShell>
  )
}
