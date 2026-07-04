import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { validarEmail, validarPassword } from '../lib/validators'
import { validarUsuario, guardarUsuarioActivo } from '../lib/users'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password.trim()) return setError('Todos los campos son obligatorios.')
    if (!validarEmail(email)) return setError('Por favor ingresa un correo @gmail.com o @hotmail.com válido.')
    if (!validarPassword(password)) return setError('La contraseña debe ser válida y segura.')
    if (!validarUsuario(email, password)) return setError('Email o contraseña incorrectos.')
    guardarUsuarioActivo(email)
    alert('Inicio de sesión exitoso.')
    navigate('/')
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <h1>Bienvenido de nuevo</h1>
        <p>Ingresa con tu correo y contraseña para continuar.</p>

        <form onSubmit={submit} id="loginForm">
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label htmlFor="password">Contraseña</label>
          <div className="password-field">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              onMouseDown={() => setShowPassword(true)}
              onMouseUp={() => setShowPassword(false)}
              onMouseLeave={() => setShowPassword(false)}
              onTouchStart={() => setShowPassword(true)}
              onTouchEnd={() => setShowPassword(false)}
            >
              👁
            </button>
          </div>

          <p className="error-message">{error}</p>
          <button type="submit">Ingresar</button>
        </form>

        <div className="form-footer">
          <p>
            ¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link>.
          </p>
          <div className="footer-actions">
            <Link className="cta secondary" to="/">
              Volver al inicio
            </Link>
            <Link className="cta secondary" to="/contact">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
