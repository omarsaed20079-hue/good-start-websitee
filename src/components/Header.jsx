import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLang } from './Lang.jsx'
import Logo from './Logo.jsx'

const items = [['/', 'home'], ['/about', 'about'], ['/projects', 'projects'], ['/start-mall', 'mall'], ['/gallery', 'gallery'], ['/contact', 'contact']]

export default function Header() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="container header-in">
        <Link to="/" className="brand" aria-label={t.ui.home}><Logo /></Link>
        <nav id="nav" className={'nav' + (open ? ' is-open' : '')} aria-label="Main">
          {items.map(([to, k]) => (
            <NavLink key={k} to={to} end={to === '/'} className="nav-link">{t.nav[k]}</NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <button className="lang" onClick={toggle} lang={t.switchTo === 'English' ? 'en' : 'ar'}>{t.switchTo}</button>
          <button className="burger" aria-expanded={open} aria-controls="nav" aria-label={t.nav.menu} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
