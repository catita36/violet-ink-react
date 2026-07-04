import { useState, useEffect } from 'react'
import { crearCita, actualizarCita, obtenerCitaPorId } from '../lib/ModuloCitas'
import { validarNombre, validarEmail, validarTelefono, validarFecha, sanitizarEntrada, obtenerErrorTelefono } from '../lib/ValidacionDatos'

export default function FormularioCitas({ citaEditando, alGuardar, alCancelar }) {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [fecha, setFecha] = useState('')
  const [estilo, setEstilo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  useEffect(() => {
    if (citaEditando) {
      setNombre(citaEditando.nombre)
      setEmail(citaEditando.email)
      setTelefono(citaEditando.telefono)
      setFecha(citaEditando.fecha)
      setEstilo(citaEditando.estilo)
      setDescripcion(citaEditando.descripcion)
      setError('')
    } else {
      limpiarFormulario()
    }
  }, [citaEditando])

  const limpiarFormulario = () => {
    setNombre('')
    setEmail('')
    setTelefono('')
    setFecha('')
    setEstilo('')
    setDescripcion('')
    setError('')
  }

  const enviar = (e) => {
    e.preventDefault()
    setError('')

    if (!nombre.trim()) return setError('El nombre es obligatorio.')
    if (!validarNombre(nombre)) return setError('El nombre solo puede contener letras y debe tener entre 2 y 30 caracteres.')
    if (!email.trim()) return setError('El email es obligatorio.')
    if (!validarEmail(email)) return setError('El correo debe ser un @gmail.com o @hotmail.com válido.')
    if (!telefono.trim()) return setError('El teléfono es obligatorio.')
    const errorTelefono = obtenerErrorTelefono(telefono)
    if (errorTelefono) return setError(errorTelefono)
    if (!validarTelefono(telefono)) return setError('El teléfono debe tener exactamente 11 dígitos.')
    if (!fecha.trim()) return setError('La fecha es obligatoria.')
    if (!validarFecha(fecha)) return setError('La fecha no puede ser en el pasado.')
    if (!estilo.trim()) return setError('Debes seleccionar un estilo de diseño.')

    const datosLimpios = {
      nombre: sanitizarEntrada(nombre),
      email: email.trim(),
      telefono: telefono.trim(),
      fecha,
      estilo,
      descripcion: sanitizarEntrada(descripcion)
    }

    try {
      if (citaEditando) {
        const res = actualizarCita(citaEditando.id, datosLimpios)
        if (!res.ok) return setError(res.message)
        setExito('Cita actualizada exitosamente.')
      } else {
        crearCita(datosLimpios)
        setExito('Cita creada exitosamente.')
      }
      limpiarFormulario()
      setTimeout(() => setExito(''), 3000)
      alGuardar()
      } catch (err) {
        setError('Error al guardar la cita. Intenta de nuevo.')
}
} 
{exito && (
  <p style={{
    color: '#4caf50',
    backgroundColor: '#e8f5e9',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #4caf50'
  }}>
    ✓ {exito}
  </p>
)}

  return (
    <section className="form-page">
      <div className="form-card">
        <h1>{citaEditando ? 'Editar cita' : 'Solicitar cita'}</h1>
        <p>{citaEditando ? 'Modifica los datos de tu cita' : 'Completa el formulario para agendar tu tatuaje'}</p>

        <form onSubmit={enviar} id="formularioCitas">
          <label htmlFor="nombre">Nombre completo</label>
          <input 
            id="nombre" 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            placeholder="Juan Pérez"
          />

          <label htmlFor="email">Correo electrónico</label>
          <input 
            id="email" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="tu@email.com"
          />

          <label htmlFor="telefono">Teléfono</label>
          <input 
            id="telefono" 
            type="number" 
            value={telefono} 
            onChange={(e) => setTelefono(e.target.value)} 
            placeholder="569 12345678"
            onKeyPress={(e) => {
              if (!/[0-9]/.test(e.key)) e.preventDefault()
            }}
          />

          <label htmlFor="fecha">Fecha de la cita</label>
          <input 
            id="fecha" 
            type="date" 
            value={fecha} 
            onChange={(e) => setFecha(e.target.value)} 
          />

          <label htmlFor="estilo">Estilo de diseño</label>
          <select 
            id="estilo" 
            value={estilo} 
            onChange={(e) => setEstilo(e.target.value)}
          >
            <option value="">-- Selecciona un estilo --</option>
            <option value="Acuarela">Acuarela</option>
            <option value="Linework">Linework</option>
            <option value="Realista">Realista</option>
            <option value="Abstracto">Abstracto</option>
            <option value="Geométrico">Geométrico</option>
            <option value="Sigilismo">Sigilismo</option>
            <option value="Símbolos">Símbolos</option>
          </select>

          <label htmlFor="descripcion">Descripción (opcional)</label>
          <textarea 
            id="descripcion" 
            value={descripcion} 
            onChange={(e) => setDescripcion(e.target.value)} 
            placeholder="Cuéntanos sobre tu idea de tatuaje..."
            rows="4"
            maxLength="500"
          />

          <p className="error-message">{error}</p>

{exito && (
  <p style={{
    color: '#4caf50',
    backgroundColor: '#e8f5e9',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #4caf50'
  }}>
    ✓ {exito}
  </p>
)}
          <p className="success-message">{exito}</p>
          <button type="submit">{citaEditando ? 'Actualizar cita' : 'Crear cita'}</button>
        </form>

        {citaEditando && (
          <div className="form-footer">
            <button onClick={alCancelar} className="cta secondary">Cancelar edición</button>
          </div>
        )}
      </div>
    </section>
  )
}