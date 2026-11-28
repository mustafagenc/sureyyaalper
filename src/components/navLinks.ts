import { localizedPath, type Locale, type PageKey } from '@/i18n/config'
import type { UiMetinleri } from '@/payload-types'

export type NavLink = { href: string; label: string; key: PageKey }

export function navLinks(locale: Locale, ui: UiMetinleri): NavLink[] {
  return [
    { key: 'home', href: localizedPath('home', locale), label: ui.navAnaSayfa ?? '' },
    { key: 'hayati', href: localizedPath('hayati', locale), label: ui.navHayati ?? '' },
    { key: 'eserler', href: localizedPath('eserler', locale), label: ui.navEserler ?? '' },
    { key: 'iletisim', href: localizedPath('iletisim', locale), label: ui.navIletisim ?? '' },
  ]
}
