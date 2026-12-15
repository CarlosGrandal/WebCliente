import Image from "next/image";

export function HomeMiiShowcase() {
  return (
    <figure className="hero-art">
      <Image
        className="hero-mii"
        src="/images/miiwii-mii.png"
        alt="Mii de MiiWii sonriente y levantando el pulgar."
        width={1150}
        height={1374}
        priority
        sizes="(max-width: 760px) 90vw, 42vw"
      />
      <figcaption className="hero-caption">
        <span className="caption-dot" aria-hidden="true" />
        Un Mii listo para explorar
      </figcaption>
    </figure>
  );
}
