import React from 'react'
import { useState, useEffect } from 'react'
import { obtenerCitas, eliminarCita } from '../lib/ModuloCitas'


export default function ListaCitas({ recargador, alEditar }) {
  const [citas, setCitas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [citaExpandida, setCitaExpandida] = useState(null)

  useEffect(() => {
    cargarCitas()
  }, [recargador])

  const cargarCitas = () => {
    try {
      setCargando(true)
      setError('')
      const datos = obtenerCitas()
      setCitas(datos)
      if (datos.length === 0) {
        setError('No hay citas registradas aún.')
      }
    } catch (err) {
      setError('Error al cargar las citas.')
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  const eliminar = (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar esta cita?')) return
    try {
      const resultado = eliminarCita(id)
      if (resultado) {
        alert('Cita eliminada exitosamente.')
        cargarCitas()
      } else {
        alert('No se pudo eliminar la cita.')
      }
    } catch (err) {
      alert('Error al eliminar la cita.')
      console.error(err)
    }
  }

  const editar = (cita) => {
    alEditar(cita)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleInfo = (id) => {
    if (citaExpandida === id) {
      setCitaExpandida(null)
    } else {
      setCitaExpandida(id)
    }
  }

  const formatearFecha = (fecha) => {
    const opciones = { year: 'numeric', month: '2-digit', day: '2-digit' }
    return new Date(fecha).toLocaleDateString('es-ES', opciones)
  }

  if (cargando) {
    return (
      <section className="form-page">
        <div className="form-card" style={{ maxWidth: '1000px', width: '90%', margin: '0 auto' }}>
          <p style={{ textAlign: 'center' }}>Cargando citas...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="form-card" style={{ maxWidth: '1000px', width: '90%', margin: '0 auto' }}>
        <h1>Tus citas registradas</h1>
        <p>Visualiza, edita o elimina tus citas de tatuaje.</p>

        {error && !citas.length && (
          <p className="error-message" style={{ textAlign: 'center' }}>{error}</p>
        )}

        {citas.length > 0 ? (
          <>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Nombre</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Email</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem' }}>Fecha</th>
                  <th style={{ textAlign: 'center', padding: '0.75rem' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.map((cita) => (
                  <React.Fragment key={cita.id}>
                    <tr style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '0.75rem' }}>{cita.nombre}</td>
                      <td style={{ padding: '0.75rem' }}>{cita.email}</td>
                      <td style={{ padding: '0.75rem' }}>{formatearFecha(cita.fecha)}</td>
                      <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                        <button
                          onClick={() => toggleInfo(cita.id)}
                          style={{
                            padding: '0.5rem 0.75rem',
                            marginRight: '0.5rem',
                            backgroundColor: '#2196f3',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.85rem'
                          }}
                        >
                          {citaExpandida === cita.id ? 'Menos info' : 'Más info'}
                        </button>
                        <button
                          onClick={() => editar(cita)}
                          style={{
                            padding: '0.5rem 0.75rem',
                            marginRight: '0.5rem',
                            backgroundColor: '#6a1b9a',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => eliminar(cita.id)}
                          style={{
                            padding: '0.5rem 0.75rem',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                    {citaExpandida === cita.id && (
                      <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '1px solid #eee' }}>
                        <td colSpan="4" style={{ padding: '1rem' }}>
                          <div>
                            <p><strong>Teléfono:</strong> {cita.telefono}</p>
                            <p><strong>Estilo:</strong> {cita.estilo}</p>
                            <p><strong>Descripción:</strong> {cita.descripcion || '(No especificada)'}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#666' }}>
              Total de citas: {citas.length}
            </p>
          </>
        ) : (
          <p style={{ textAlign: 'center', marginTop: '2rem', color: '#999' }}>
            No hay citas registradas. ¡Crea tu primera cita!
          </p>
        )}
      </div>
    </section>
  )
}