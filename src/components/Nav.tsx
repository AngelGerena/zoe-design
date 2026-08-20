import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleProvider'
import LocaleToggle from './LocaleToggle'

const LINKS = [
  { to: '/shop',        key: 'nav.new' },
  { to: '/shop',        key: 'nav.shop' },
  { to: '/collections', key: 'nav.collections' },
  { to: '/custom',      key: 'nav.custom' },
  { to: '/studio',      key: 'nav.studio' },
] as const

export default function Nav() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container container--wide nav__inner">
        <Link to="/" className="wordmark" aria-label="Zoe Design">
          <img src="/images/zoe-wordmark@400.png" alt="Zoe Design" width={400} height={270} />
        </Link>

        <nav className={'nav__links' + (open ? ' is-open' : '')} aria-label="Main">
          {LINKS.map((l, i) => (
            <NavLink key={i} to={l.to} onClick={() => setOpen(false)}>
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="nav__right">
          <LocaleToggle />
          <button
            className="icon-btn nav__toggle"
            aria-label={t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.8">
              <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
            </svg>
          </button>
          <button className="icon-btn" aria-label={t('nav.bag')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.6">
              <path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7V5.5a3 3 0 016 0V7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
