import { Link } from 'react-router-dom'
import Carousel from './components/Carousel.jsx'

export default function App() {
  return (
    <>
      <section id="carousel-demo" className="carousel-section" aria-label="Carrusel de tatuajes">
        <Carousel />
      </section>

      <div className="site-main">
        <section className="hero" aria-label="Presentación">
          <div className="intro">
            <h1>Diseños únicos para tu próxima obra de arte.</h1>
            <p>
              Transforma tu historia o tus recuerdos en tatuajes con estilo, color y detalle profesional con nosotros en{' '}
              <strong>✨Violet Ink✨</strong>
            </p>
            <div className="hero-actions">
              <Link className="cta" to="/login">
                Iniciar sesión
              </Link>
              <Link className="cta secondary" to="/register">
                Registrarse
              </Link>
            </div>
          </div>

          <aside className="hero-artist" aria-label="Artista destacado">
            <div
              className="artist-photo"
              style={{ backgroundImage: "url('/IMG/gatoraro.ico')" }}
            />
            <div className="artist-name">Luna Mar</div>
            <div className="artist-role">Empleado más destacado</div>
          </aside>
        </section>

        <section id="servicios" className="service-grid" aria-label="Nuestros servicios">
          <article className="card">
            <h2>Diseños personalizados</h2>
            <p>Asesoría completa para convertir tu idea en un tatuaje único y personalizado✨</p>
          </article>
          <article className="card">
            <h2>Calidad y seguridad</h2>
            <p>Estudio con prácticas profesionales y ambiente seguro para cada sesión🌸</p>
          </article>
          <article className="card">
            <h2>Estilos variados</h2>
            <p>Acuarela, linework, sigilism y símbolos originales en tonos violetas y rosados🎨</p>
          </article>
        </section>

        <section className="contact-preview" aria-label="Contacto rápido">
          <div className="card">
            <h2>¿Quieres programar una cita?</h2>
            <p>Escríbenos y recibe una respuesta rápida sobre nuestra disponibilidad y presupuestos🙌</p>
            <Link className="cta" to="/contact">
              Contacto
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
