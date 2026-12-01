import { useEffect, useState } from 'react'
import { navigation } from '../data/clubData.js'
import Crest from './Crest.jsx'

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash || '#inicio')
  useEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector(href)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (current) setActive(`#${current.target.id}`)
    }, { rootMargin: '-20% 0px -68% 0px', threshold: 0 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white shadow-lg shadow-navy/10 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold" onClick={() => setOpen(false)}>
          <Crest className="h-11 w-10 shrink-0" />
          <span className="font-display text-lg font-bold leading-none tracking-wide sm:text-xl">LOS CHAVALES <span className="text-gold">FC</span></span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => <a key={item.href} href={item.href} aria-current={active === item.href ? 'page' : undefined} className={`nav-link ${active === item.href ? 'nav-active' : ''}`}>{item.label}</a>)}
          <button type="button" className="theme-toggle" aria-label={`Cambiar a modo ${dark ? 'claro' : 'oscuro'}`} onClick={onToggleTheme}>{dark ? <SunIcon /> : <MoonIcon />}</button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" className="theme-toggle" aria-label={`Cambiar a modo ${dark ? 'claro' : 'oscuro'}`} onClick={onToggleTheme}>{dark ? <SunIcon /> : <MoonIcon />}</button>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
            <span className={open ? 'hamburger hamburger-top-open' : 'hamburger'} /><span className={open ? 'hamburger hamburger-mid-open' : 'hamburger'} /><span className={open ? 'hamburger hamburger-bot-open' : 'hamburger'} />
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className={`mobile-menu md:hidden ${open ? 'mobile-menu-open' : ''}`} aria-hidden={!open}>
        <div className="space-y-1 px-4 pb-4 pt-2">
          {navigation.map((item) => <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="mobile-link">{item.label}<span aria-hidden="true">↗</span></a>)}
        </div>
      </div>
    </header>
  )
}

function MoonIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg> }
function SunIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5"><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg> }
