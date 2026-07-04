import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { obtenerUsuarioActivo, cerrarSesion } from '../lib/users'

export default function Layout() {
  const [theme, setTheme] = useState('light')
  const [zoomLevel, setZoomLevel] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeUser, setActiveUser] = useState(null)
  const menuRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const initialTheme = savedTheme === 'dark' ? 'dark' : 'light'
    document.documentElement.dataset.theme = initialTheme
    setTheme(initialTheme)
    setActiveUser(obtenerUsuarioActivo())
  }, [])

  useEffect(() => {
    if (menuOpen) {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setMenuOpen(false)
        }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
    return undefined
  }, [menuOpen])

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    localStorage.setItem('theme', nextTheme)
    setTheme(nextTheme)
  }

  const changeZoom = (delta) => {
    setZoomLevel((current) => {
      const next = Math.round((current + delta) * 10) / 10
      return Math.min(1.5, Math.max(0.6, next))
    })
  }

  const handleLogout = () => {
    cerrarSesion()
    setActiveUser(null)
    globalThis.location.reload()
  }

  const baseScale = 0.8
  const effectiveScale = baseScale * zoomLevel
  const displayZoom = `${Math.round(zoomLevel * 100)}%`

  return (
    <div className="container">
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>

      <header className="site-header" role="banner">
        <div className="brand">
          <div className="logo" aria-hidden="true">
            <img
              src="/IMG/mujercongato2.webp"
              alt="Logo Violet Ink"
              className="logo-icon"
            />
          </div>
          <div>
            <div className="brand-name">Violet Ink</div>
            <div className="brand-tag">Estudio de tatuajes</div>
          </div>
        </div>

        <nav className="primary" role="navigation" aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/citas">Citas</Link>
          <Link to="/login">Iniciar sesión</Link>
          <Link to="/register">Registro</Link>
          <Link to="/contact">Contacto</Link>
        </nav>

        <div className="user-actions">
          <span id="userWelcome" className="user-welcome">
            {activeUser ? `Bienvenido ${activeUser.username} 😊` : ''}
          </span>
          {activeUser && (
            <button
              id="logoutBtn"
              className="logout-button"
              type="button"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          )}
        </div>

        <div className="toolbar" ref={menuRef}>
          <button
            type="button"
            className="toolbar-toggle"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            title="Abrir menú de opciones"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ⋮
          </button>
          {menuOpen && (
            <div className="toolbar-popup">
              <button
                type="button"
                className="toolbar-item"
                onClick={() => {
                  toggleTheme()
                  setMenuOpen(false)
                }}
              >
                {theme === 'dark' ? 'Modo claro ✨' : 'Modo oscuro 🌙'}
              </button>
              <div className="toolbar-zoom-group" aria-label="Controles de zoom">
                <button type="button" onClick={() => changeZoom(-0.1)} aria-label="Reducir zoom">
                  –
                </button>
                <span>{displayZoom}</span>
                <button type="button" onClick={() => changeZoom(0.1)} aria-label="Aumentar zoom">
                  +
                </button>
              </div>
            </div>
          )}
        </div>
        {theme === 'dark' && (
          <span className="decor-icon" aria-hidden="true"></span>
        )}
      </header>

      <div className="content-scale" style={{ transform: `scale(${effectiveScale})`, transformOrigin: 'top center' }}>
        <main id="main">
          <Outlet />
        </main>

        <footer className="site-footer" role="contentinfo">
          <p>&copy; Violet Ink — Estudio de tatuajes.</p>
        </footer>
      </div>
    </div>
  )
}
