import { useState } from 'react'
import { Link } from 'react-router-dom'
import { validarEmail } from '../lib/validators'
import { existeUsuario } from '../lib/users'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !message.trim()) return setError('Todos los campos son obligatorios.')
    if (!validarEmail(email)) return setError('El correo debe ser un @gmail.com válido.')
    if (!existeUsuario(email)) return setError('Solo puedes enviar mensajes con un correo registrado. Crea tu cuenta primero.')
    if (message.trim().length < 10) return setError('El mensaje debe contener al menos 10 caracteres.')
    alert('Mensaje enviado. Gracias por contactarnos.')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section className="form-page">
      <div className="form-card">
        <h1>Contáctanos</h1>
        <p>Envía tus dudas, ideas o reservas y te responderemos a la brevedad.</p>

        <form onSubmit={submit} id="contactForm">
          <label htmlFor="name">Nombre</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />

          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <p className="field-note">
            Debe ser un correo <strong>@gmail.com</strong> registrado en tu cuenta.
          </p>

          <label htmlFor="message">Mensaje</label>
          <textarea id="message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} />

          <p className="error-message">{error}</p>
          <button type="submit">Enviar mensaje</button>
        </form>

        <div className="form-footer">
          <Link className="cta secondary" to="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  )
}
