'use client'

import { useCallback, useState } from 'react'

import { eserPath, type Locale } from '@/i18n/config'
import { duyarli } from '@/lib/img'
import type { UiMetinleri } from '@/payload-types'

import { type LightboxOpen, WorkLightbox } from './WorkLightbox'
import { workAlt, type Work } from './works'

export function HomeWorks({ works, ui, locale }: { works: Work[]; ui: UiMetinleri; locale: Locale }) {
  const [open, setOpen] = useState<LightboxOpen | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const all = works.map((_, i) => i)

  if (!works.length) return null

  return (
    <>
      <div className="home-works-grid">
        {works.map((w, i) => {
          const tags = [...w.teknikler, ...(w.tur ? [w.tur] : [])]
          return (
            <a
              key={w.id}
              className="work-card"
              href={eserPath(w.slug, locale)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                e.preventDefault()
                setOpen({ list: all, index: i })
              }}
            >
              <figure style={{ display: 'contents', margin: 0 }}>
                <div className="work-img-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    {...duyarli(w.src, '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px')}
                    alt={workAlt(w, locale)}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </div>
                <figcaption className="work-card-body">
                  <div className="work-card-top">
                    <span className="work-no">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{w.baslik}</h3>
                  </div>
                  {w.aciklama && <p className="work-desc">{w.aciklama}</p>}
                  {tags.length > 0 && (
                    <div className="work-tags">
                      {tags.map((t) => (
                        <span key={t} className="tag-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </figcaption>
              </figure>
            </a>
          )
        })}
      </div>
      <WorkLightbox works={works} open={open} ui={ui} locale={locale} onClose={close} syncUrl />
    </>
  )
}
