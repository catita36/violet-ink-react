import { Link } from 'react-router-dom'
import Carousel from '../components/Carousel.jsx'

export default function Services() {
  return (
    <>
      <section id="carousel-demo" className="carousel-section" aria-label="Carrusel de tatuajes">
        <Carousel />
      </section>

      <section className="hero" aria-label="Descripción de servicios">
        <div className="intro">
          <h1>Donde tu piel se convierte en arte😊🎨</h1>
          <p>
            En Violet Ink, fusionamos una técnica impecable con tu visión personal, creando tatuajes que no solo se llevan,
            sino que se sienten
          </p>
        </div>
        <aside className="hero-image" aria-label="Imagen de hada tatuaje">
          <img src="/IMG/hada.ico" alt="Arte de hada" />
        </aside>
      </section>

      <section className="service-grid" aria-label="Lista de servicios">
        <article className="card">
          <h2>Diseño personalizado✨</h2>
          <p>Interpretamos tus ideas para crear un diseño exclusivo y a medida.</p>
        </article>
        <article className="card">
          <h2>Trabajo en acuarela🌌</h2>
          <p>Colores suaves, degradados y composiciones fluidas con acabado artístico.</p>
        </article>
        <article className="card">
          <h2>Linework y realismo👾</h2>
          <p>Tatuajes finos y detallados con contornos definidos y sombras realistas.</p>
        </article>
        <article className="card">
          <h2>Corrección y cobertura🙈</h2>
          <p>Transformamos tatuajes antiguos o descoloridos en piezas nuevas y vibrantes.</p>
        </article>
      </section>

      <section className="contact-preview" aria-label="Enlace de servicio">
        <div className="card">
          <h2>¿Quieres saber más?</h2>
          <p>Contáctanos para una consulta gratuita y cotización personalizada.</p>
          <Link className="cta" to="/contact">
            Hablar con un artista
          </Link>
        </div>
      </section>
    </>
  )
}
