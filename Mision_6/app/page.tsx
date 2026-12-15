import Link from "next/link";
import { FeaturedGames } from "@/components/games/featured-games";
import { PopularGames } from "@/components/games/popular-games";

export default function HomePage() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Un lugar para volver a jugar</p>
          <h1 id="hero-title">El universo Wii, <span>reunido.</span></h1>
          <p className="hero-description">
            MiiWii es una enciclopedia digital dedicada a los videojuegos que dieron vida a Nintendo Wii.
          </p>
          <Link className="button button-primary" href="/juegos">
            Explorar el catálogo <span aria-hidden="true">↗</span>
          </Link>
          <p className="hero-note"><span aria-hidden="true">◎</span> Un homenaje a jugar juntos</p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="disc"><span className="disc-hole" /><span className="disc-shine" /></div>
          <div className="hero-caption"><span className="caption-dot" /> Una consola. Infinitas historias.</div>
          <div className="art-index">01 <span>/</span> WII</div>
        </div>
      </section>

      <section className="intro-band">
        <div className="container intro-band-inner">
          <p className="eyebrow">Hecho para fans</p>
          <p>Un archivo para descubrir, recordar y compartir los juegos de una generación.</p>
          <Link className="text-link" href="/acerca-de">Conoce MiiWii <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <FeaturedGames />
      <PopularGames />

      <section className="home-bottom container" aria-label="Explora MiiWii">
        <div>
          <span className="section-index">01 — CATÁLOGO</span>
          <h2>Todo empieza con un juego.</h2>
        </div>
        <p>Consulta fechas, estudios, géneros y datos de cada aventura en una ficha propia.</p>
        <Link className="text-link" href="/juegos">Ir al catálogo <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
