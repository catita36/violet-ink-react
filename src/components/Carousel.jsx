import { useEffect, useState } from 'react'

const defaultImages = [
  '/IMG/colorescarrusel.jpg',
  '/IMG/realismocarrusel.jpg',
  '/IMG/sakuracarruselcolage.jpg',
  '/IMG/sigilismcarrusel1.jpg',
  '/IMG/sigilismcarrusel2.jpg',
  '/IMG/tecnicarosadacarrusel.jpg',
]

export default function Carousel({ images = defaultImages }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = globalThis.setInterval(() => setIndex((i) => (i + 1) % images.length), 4500)
    return () => globalThis.clearInterval(id)
  }, [paused, images.length])

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setIndex((i) => (i + 1) % images.length)

  return (
    <section
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-track" style={{ transform: `translateX(${-index * 100}%)` }}>
        {images.map((src, i) => (
          <div className="slide" key={src}>
            <img src={src} alt={`Tatuaje ${i + 1}`} />
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={prev} aria-label="Anterior">Anterior</button>
        <button type="button" onClick={next} aria-label="Siguiente">Siguiente</button>
      </div>
    </section>
  )
}
