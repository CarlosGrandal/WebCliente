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
          <button type="button" className="theme-toggle" aria-label={`Cambiar a modo ${dark ? 'claro' : 'oscuro'}`} onClick={onToggleTheme}><BallIcon dark={dark} /></button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" className="theme-toggle" aria-label={`Cambiar a modo ${dark ? 'claro' : 'oscuro'}`} onClick={onToggleTheme}><BallIcon dark={dark} /></button>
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

function BallIcon({ dark }) {
  const ball = dark ? '#fff' : '#102A43'
  const panels = dark ? '#102A43' : '#fff'
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className="theme-ball h-5 w-5">
      <circle cx="50" cy="50" r="46" fill={ball} stroke="currentColor" strokeWidth="5" />
      <g fill={panels} stroke={panels} strokeWidth="3" strokeLinejoin="round">
        <path d="m50 31 14 10-5 16H41l-5-16 14-10Z" />
        <path d="m50 5 13 7 1 15-14 4-14-4 1-15 13-7Z" />
        <path d="m91 31-4 15-13 8-10-13 1-14 14-7 12 11Z" />
        <path d="m76 83-14 9-13-7 7-28 13-4 10 14-3 16Z" />
        <path d="m24 83-3-16 10-14 13 4 7 28-13 7-14-9Z" />
        <path d="m9 31 12-11 14 7 1 14-10 13-13-8-4-15Z" />
      </g>
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="5" />
    </svg>
  )
}
