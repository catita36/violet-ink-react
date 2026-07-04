import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { validarEmail, validarUsername, validarPassword } from '../lib/validators'
import { registrarUsuario } from '../lib/users'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) return setError('Completa todos los campos antes de continuar.')
    if (!validarUsername(username)) return setError('El nombre de usuario debe usar solo letras, números y puntos.')
    if (!validarEmail(email)) return setError('El correo debe ser un @gmail.com o @hotmail.com válido.')
    if (!validarPassword(password)) return setError('La contraseña requiere 8+ caracteres, mayúsculas, minúsculas, números y símbolos.')
    if (password !== confirmPassword) return setError('Las contraseñas deben coincidir.')
    const res = registrarUsuario({ username, email, password })
    if (!res.ok) return setError(res.message)
    alert('Registro completado. Ahora puedes iniciar sesión.')
    navigate('/login')
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <h1>Formulario de inscripción</h1>
        <p>Registra tus datos para ser usuario de Violet Ink.</p>

        <form onSubmit={submit} id="registerForm">
          <label htmlFor="username">Nombre de usuario</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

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

          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <div className="password-field">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showConfirmPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              onMouseDown={() => setShowConfirmPassword(true)}
              onMouseUp={() => setShowConfirmPassword(false)}
              onMouseLeave={() => setShowConfirmPassword(false)}
              onTouchStart={() => setShowConfirmPassword(true)}
              onTouchEnd={() => setShowConfirmPassword(false)}
            >
              👁
            </button>
          </div>

          <p className="error-message">{error}</p>
          <button type="submit">Registrarse</button>
        </form>

        <div className="form-footer">
          <p>
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>.
          </p>
          <div className="footer-actions">
            <Link className="cta secondary" to="/">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
