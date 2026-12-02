import { useEffect, useState } from 'react'
import Crest from './components/Crest.jsx'
import Navbar from './components/Navbar.jsx'
import { blueLockOfficialPage, blueLockSeasonTwoKeyVisual, gallery, nextMatch, players, stats } from './data/clubData.js'

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('lcfc-theme') === 'dark' } catch { return false }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('lcfc-theme', dark ? 'dark' : 'light') } catch { /* Storage can be disabled. */ }
  }, [dark])

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-ink transition-colors duration-300 dark:bg-night dark:text-slate-100">
      <Navbar dark={dark} onToggleTheme={() => setDark(!dark)} />
      <main>
        <Hero />
        <About />
        <Match />
        <Team />
        <Stats />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function Hero() {
  return <section id="inicio" className="hero relative isolate flex min-h-[640px] items-center overflow-hidden text-white sm:min-h-[690px] lg:min-h-[760px]">
    <img className="hero-art absolute -z-20 object-contain object-right-bottom" src={blueLockSeasonTwoKeyVisual} alt="Arte promocional de los jugadores de BLUE LOCK temporada 2" fetchPriority="high" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/95 to-navy/45" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-transparent to-navy/20" />
    <div className="hero-ball" aria-hidden="true"><FootballIcon /></div>
    <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-24 sm:px-8 lg:px-10 lg:pb-24">
      <div className="hero-copy max-w-3xl animate-fade-in lg:max-w-[58%]">
        <div className="mb-7 flex items-center gap-4 sm:mb-8"><Crest className="h-[74px] w-[66px] drop-shadow-lg sm:h-24 sm:w-[86px]"/><div><p className="eyebrow text-gold">DESDE EL BARRIO, CON ORGULLO</p><p className="mt-1 text-xs font-semibold tracking-[.18em] text-white/65 sm:text-sm">CLUB DE FÚTBOL · MADRID</p></div></div>
        <p className="mb-1 font-display text-sm font-bold tracking-[.28em] text-gold sm:text-base">UN EQUIPO. UNA FAMILIA. UNA PASIÓN.</p>
        <h1 className="max-w-[900px] font-display text-[clamp(3.4rem,11vw,7.8rem)] font-extrabold uppercase leading-[.82] tracking-tight">Los Chavales<br/><span className="text-white">FC</span><span className="text-gold">.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:mt-8 sm:text-lg">Siete partidos. Cinco goles. Y un equipo que vuelve al campo con más hambre.</p>
        <div className="mt-8 flex flex-col gap-3 min-[440px]:flex-row sm:mt-10">
          <a className="button button-gold" href="#equipo">Conoce al equipo <ArrowIcon /></a>
          <a className="button button-outline" href="#partidos">Próximo partido <ArrowIcon /></a>
        </div>
      </div>
      <a className="hero-credit absolute bottom-7 right-6 text-[10px] font-semibold tracking-wide text-white/55 underline decoration-white/25 underline-offset-4 lg:right-10" href={blueLockOfficialPage} target="_blank" rel="noreferrer">Arte oficial BLUE LOCK · Temporada 2</a>
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
  </section>
}

function About() {
  return <section id="equipo" className="section-pad bg-slate-50 dark:bg-slate-900/70">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10">
      <div className="relative order-2 lg:order-1">
        <img src={players[2].photo} alt="Seishiro Nagi, jugador de BLUE LOCK" className="aspect-[4/3] w-full rounded-sm bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 object-contain object-bottom p-2 shadow-xl sm:p-5" loading="lazy" />
        <div className="absolute -bottom-5 right-4 border-l-4 border-gold bg-navy px-5 py-4 text-white shadow-xl sm:right-8 sm:px-7"><p className="font-display text-2xl font-bold uppercase sm:text-3xl">De aquí, de todos</p><p className="mt-1 text-xs tracking-wide text-white/70">NUESTRO BARRIO · NUESTRA CAMISETA</p></div>
        <div className="absolute -left-3 -top-3 -z-0 h-24 w-24 border-l-2 border-t-2 border-gold/70 sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />
      </div>
      <div className="order-1 lg:order-2">
        <SectionHeading kicker="QUIÉNES SOMOS" title={<>Más que un<br/><em>equipo.</em></>} />
        <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300">Siete jornadas han puesto a prueba al equipo. El marcador no siempre ha caído de nuestro lado, pero cada partido nos da una razón más para volver a entrenar y pelear la siguiente pelota.</p>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">Nos mueve la ambición de Blue Lock: jugar con personalidad, buscar el gol y confiar en los que tenemos al lado. El escudo es de Los Chavales; el espíritu, de todo el equipo.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 dark:border-slate-700 sm:gap-7">
          <div><p className="font-display text-xl font-bold uppercase text-navy dark:text-white">Compromiso</p><p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">Dejarlo todo por el compañero.</p></div>
          <div><p className="font-display text-xl font-bold uppercase text-navy dark:text-white">Comunidad</p><p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">El barrio siempre juega con nosotros.</p></div>
        </div>
      </div>
    </div>
  </section>
}

function Match() {
  return <section id="partidos" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
    <div className="stadium-lines" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"><div><p className="eyebrow text-gold">APUNTA LA FECHA</p><h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">El próximo <em>reto.</em></h2></div><p className="max-w-sm text-sm leading-6 text-white/55">{nextMatch.note}</p></div>
      <div className="grid overflow-hidden border border-white/15 bg-white/[.04] lg:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 p-5 sm:gap-8 sm:p-9 lg:p-12">
          <div className="flex flex-col items-center text-center"><Crest className="h-[76px] w-[68px] sm:h-24 sm:w-[86px]"/><h3 className="mt-4 max-w-[130px] font-display text-lg font-bold uppercase leading-tight sm:max-w-none sm:text-2xl">{nextMatch.home}</h3><span className="mt-1 text-[10px] font-bold tracking-[.2em] text-gold">LOCAL</span></div>
          <div className="flex flex-col items-center"><span className="font-display text-3xl font-bold text-gold sm:text-5xl">VS</span><span className="mt-1 text-[9px] font-bold tracking-[.18em] text-white/45">NUEVO RETO</span></div>
          <div className="flex flex-col items-center text-center"><RivalCrest/><h3 className="mt-4 max-w-[140px] font-display text-lg font-bold uppercase leading-tight sm:max-w-none sm:text-2xl">{nextMatch.away}</h3><span className="mt-1 text-[10px] font-bold tracking-[.2em] text-white/40">VISITANTE</span></div>
        </div>
        <div className="flex flex-col justify-center border-t border-white/15 bg-white/[.04] px-6 py-6 sm:px-9 lg:w-[320px] lg:border-l lg:border-t-0 lg:px-8">
          <p className="text-xs font-bold tracking-[.18em] text-gold">{nextMatch.competition}</p>
          <p className="mt-5 font-display text-2xl font-bold uppercase sm:text-3xl">{nextMatch.date}</p>
          <p className="mt-1 text-4xl font-extrabold text-white sm:text-5xl">{nextMatch.time}</p>
          <p className="mt-4 text-sm text-white/65">{nextMatch.venue}</p>
        </div>
      </div>
    </div>
  </section>
}

function RivalCrest() { return <div className="flex h-[76px] w-[68px] items-center justify-center bg-white/10 sm:h-24 sm:w-[86px]" aria-label="Identificador gráfico de Barça"><svg viewBox="0 0 64 72" className="h-14 w-12 sm:h-[72px] sm:w-14" aria-hidden="true"><path d="M4 4h56v34c0 14-13 24-28 31C17 62 4 52 4 38V4Z" fill="#E7EDF3"/><path d="M10 10h11v45l-1 1-10-10zm17 0h10v50l-5 3-5-3zm16 0h11v36L44 56l-1-1z" fill="#173F5F"/><path d="M10 10h11v20H10zm33 0h11v20H43z" fill="#A53A45"/><text x="32" y="42" textAnchor="middle" fill="#C9A44C" fontFamily="Arial,sans-serif" fontSize="16" fontWeight="900">B</text></svg></div> }

function Team() {
  return <section className="section-pad bg-white dark:bg-night">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading kicker="LOS QUE LO DAN TODO" title={<>Nuestra <em>plantilla.</em></>} /><p className="max-w-sm pb-1 text-sm leading-6 text-slate-500 dark:text-slate-400">Los protagonistas de Blue Lock salen al campo con la camiseta de Los Chavales FC.</p></div>
      <div className="mt-9 grid grid-cols-1 gap-5 min-[500px]:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
        {players.map((player, index) => <article key={player.number} className="player-card group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950"><div className="player-glow"/><img src={player.photo} alt={`${player.first} ${player.last}, personaje de BLUE LOCK`} loading="lazy" className="relative z-10 aspect-[4/4.5] w-full object-contain object-bottom p-2 transition duration-500 group-hover:scale-[1.04] sm:p-3"/><span className="absolute right-3 top-2 z-20 font-display text-6xl font-extrabold leading-none text-white/80 drop-shadow-md">{player.number}</span><span className="absolute bottom-0 left-0 z-20 bg-gold px-3 py-1 text-[10px] font-extrabold tracking-[.17em] text-navy">{player.position}</span></div>
          <div className="border border-t-0 border-slate-200 bg-white px-4 py-4 transition-colors dark:border-slate-700 dark:bg-slate-900 sm:px-5"><p className="text-sm font-medium text-slate-500 dark:text-slate-400">{player.first}</p><h3 className="font-display text-2xl font-bold uppercase leading-tight text-navy dark:text-white">{player.last}</h3></div>
        </article>)}
      </div>
    </div>
  </section>
}

function Stats() {
  return <section className="bg-slate-100 py-14 dark:bg-slate-900 sm:py-16"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="mb-7 flex items-end justify-between"><div><p className="eyebrow text-gold-dark dark:text-gold">BALANCE DEL EQUIPO</p><h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-navy dark:text-white sm:text-4xl">Siete partidos.<br className="sm:hidden"/> Un siguiente <em>objetivo.</em></h2></div><span className="hidden text-xs font-semibold tracking-widest text-slate-400 sm:block">TEMPORADA ACTUAL</span></div><div className="grid grid-cols-2 border-l border-t border-slate-200 dark:border-slate-700 sm:grid-cols-4">{stats.map((item) => <div key={item.label} className="border-b border-r border-slate-200 px-4 py-5 dark:border-slate-700 sm:px-7 sm:py-7"><p className="font-display text-4xl font-extrabold leading-none text-navy dark:text-white sm:text-5xl lg:text-6xl">{item.value}<span className="text-gold">.</span></p><p className="mt-3 text-[10px] font-bold tracking-[.13em] text-slate-500 dark:text-slate-400 sm:text-xs">{item.label}</p></div>)}</div></div></section>
}

function Gallery() {
  return <section id="galeria" className="section-pad bg-white dark:bg-night"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="mb-8 flex items-end justify-between sm:mb-10"><SectionHeading kicker="VIVIRLO JUNTOS" title={<>Momentos de <em>equipo.</em></>} /><a href="#contacto" className="link-arrow hidden sm:inline-flex">Síguenos <ArrowIcon /></a></div><div className="grid auto-rows-[190px] grid-cols-1 gap-3 min-[500px]:grid-cols-2 sm:auto-rows-[210px] md:grid-cols-4 md:auto-rows-[180px] lg:auto-rows-[220px]">{gallery.map((item) => <figure key={item.title} className={`gallery-tile group relative overflow-hidden bg-navy ${item.span}`}><img src={item.photo} alt={item.title} loading="lazy" className={`h-full w-full transition duration-700 group-hover:scale-105 ${item.poster ? 'object-cover' : 'object-contain bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 p-3'}`}/><div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-90 transition group-hover:opacity-100"/><figcaption className="absolute bottom-0 left-0 p-4 text-white sm:p-5"><span className="text-[9px] font-bold tracking-[.2em] text-gold">{item.category}</span><p className="mt-1 font-display text-xl font-bold uppercase sm:text-2xl">{item.title}</p></figcaption></figure>)}</div><a href="#contacto" className="link-arrow mt-5 sm:hidden">Síguenos <ArrowIcon /></a></div></section>
}

function Contact() {
  return <section id="contacto" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20"><div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10 sm:-right-10 sm:h-[450px] sm:w-[450px]"/><div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10"><div><p className="eyebrow text-gold">HABLEMOS DE FÚTBOL</p><h2 className="mt-2 max-w-2xl font-display text-4xl font-extrabold uppercase leading-[.95] sm:text-6xl">El barrio también<br/>juega <em>contigo.</em></h2><p className="mt-5 max-w-lg text-sm leading-6 text-white/65 sm:text-base">¿Quieres saber más sobre el equipo? Escríbenos y nos vemos en el campo.</p></div><div className="flex flex-col items-start gap-5 lg:items-end"><a href="mailto:hola@loschavalesfc.example" className="button button-gold">Contactar con el club <ArrowIcon /></a><div className="flex flex-wrap gap-5 text-xs font-bold tracking-widest text-white/65"><a className="social-link" href="https://instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a className="social-link" href="https://youtube.com/" target="_blank" rel="noreferrer">YOUTUBE ↗</a></div><p className="text-[11px] text-white/40">Enlaces de ejemplo. Añade aquí las redes oficiales del club.</p></div></div></section>
}

function Footer() {
  return <footer className="bg-[#0a1c2d] text-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-10"><a href="#inicio" className="flex items-center gap-3"><Crest className="h-12 w-11"/><span><span className="block font-display text-lg font-bold tracking-wide">LOS CHAVALES <b className="text-gold">FC</b></span><span className="mt-0.5 block text-[10px] tracking-[.2em] text-white/45">UN EQUIPO. UNA FAMILIA.</span></span></a><nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/65 sm:gap-7">{[['Inicio','#inicio'],['Equipo','#equipo'],['Partidos','#partidos'],['Galería','#galeria'],['Contacto','#contacto']].map(([label, href]) => <a className="footer-link" key={href} href={href}>{label}</a>)}</nav><div className="flex gap-5 text-[10px] font-bold tracking-[.16em] text-white/45 md:col-span-2"><a className="footer-link" href="https://instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a className="footer-link" href="https://youtube.com/" target="_blank" rel="noreferrer">YOUTUBE ↗</a><span>Enlaces de ejemplo</span></div><div className="border-t border-white/10 pt-5 text-xs text-white/40 md:col-span-2 md:flex md:justify-between"><span>© {new Date().getFullYear()} Los Chavales FC · Hecho en equipo.</span><span className="mt-2 block md:mt-0">Fan page · BLUE LOCK es propiedad de sus titulares.</span></div></div></footer>
}

function SectionHeading({ kicker, title }) { return <div><p className="eyebrow text-gold-dark dark:text-gold">{kicker}</p><h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[.95] text-navy dark:text-white sm:text-5xl lg:text-[3.6rem]">{title}</h2><span className="mt-4 block h-1 w-14 bg-gold" /></div> }
function ArrowIcon() { return <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg> }
function FootballIcon() { return <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#f7f8fb" stroke="#102a43" strokeWidth="4"/><path d="m50 24 16 12-6 19H40l-6-19 16-12Zm-16 12-18-4m18 4-9 24m41-24 18-4m-18 4 9 24M40 55l-8 22m28-22 8 22m-36 0L19 84m45-7 17 7m-17-24h20" fill="#102a43" stroke="#102a43" strokeWidth="4" strokeLinejoin="round"/><path d="m32 77 18 10 14-10M32 77 18 84m46-7 17 7" fill="none" stroke="#102a43" strokeWidth="4" strokeLinejoin="round"/></svg> }
