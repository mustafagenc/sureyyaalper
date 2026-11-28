'use client'

import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'

import { localizedPath } from '@/i18n/config'

import { LangMenu } from './LangMenu'
import { MobileNav } from './MobileNav'
import { navLinks } from './navLinks'
import { LOGO_SRC } from './logo'
import type { LayoutProps } from './types'

export function Header({
  locale,
  ui,
  activeKey = 'home',
  eserSlug,
}: Omit<LayoutProps, 'ayarlar'> & {
  eserSlug?: string
}) {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const links = navLinks(locale, ui)
  const homeHref = localizedPath('home', locale)

  const close = useCallback(() => {
    setOpen(false)
    menuBtn.current?.focus()
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link className="logo" href={homeHref}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-round" src={LOGO_SRC} alt={ui.logoAlt ?? 'Süreyya Alper'} width={42} height={42} />
            <span className="name gold-text" lang="tr">
              Süreyya Alper
            </span>
          </Link>
          <div className="header-right">
            <nav aria-label={ui.menu ?? 'Menü'}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={l.key === activeKey ? 'on' : undefined}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="tools">
              <LangMenu
                locale={locale}
                activeKey={activeKey}
                label={ui.dilSec ?? ''}
                eserSlug={eserSlug}
              />
              <button
                ref={menuBtn}
                type="button"
                className="circle menu-btn"
                id="mbtn"
                aria-label={ui.menuAc ?? ''}
                aria-expanded={open}
                aria-controls="mnav"
                onClick={() => setOpen(true)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M8 17h12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileNav
        open={open}
        onClose={close}
        links={links}
        activeKey={activeKey}
        homeHref={homeHref}
        closeLabel={ui.menuKapat ?? ''}
        menuLabel={ui.menu ?? ''}
      />
    </>
  )
}
