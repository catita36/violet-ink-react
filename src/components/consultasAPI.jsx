import { useState } from 'react'
import { obtenerUsuariosAPI, obtenerPostsAPI } from '../lib/APIConsultas'

export default function ConsultaAPI() {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [tipo, setTipo] = useState(null)

  const traerUsuarios = async () => {
    setCargando(true)
    setError('')
    setDatos([])
    setTipo('usuarios')
    const resultado = await obtenerUsuariosAPI()
    if (resultado.ok) {
      setDatos(resultado.datos)
    } else {
      setError('Error: ' + resultado.error)
    }
    setCargando(false)
  }

  const traerPosts = async () => {
    setCargando(true)
    setError('')
    setDatos([])
    setTipo('posts')
    const resultado = await obtenerPostsAPI()
    if (resultado.ok) {
      setDatos(resultado.datos.slice(0, 10))
    } else {
      setError('Error: ' + resultado.error)
    }
    setCargando(false)
  }

  return (
    <section className="form-page">
        <div className="form-card" style={{ maxWidth: '1000px', width: '90%', margin: '0 auto' }}>
        <h1>Consulta API</h1>
        <p>Prueba consumiendo datos de una API pública.</p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <button
            onClick={traerUsuarios}
            disabled={cargando}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6a1b9a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            {cargando ? 'Cargando...' : 'Obtener Usuarios'}
          </button>
          <button
            onClick={traerPosts}
            disabled={cargando}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            {cargando ? 'Cargando...' : 'Obtener Posts'}
          </button>
        </div>

        {cargando && (
          <p style={{ textAlign: 'center', color: '#666' }}>⏳ Cargando datos...</p>
        )}

        {error && (
          <p style={{ color: '#dc3545', padding: '1rem', backgroundColor: '#ffebee', borderRadius: '4px' }}>
            ❌ {error}
          </p>
        )}

        {datos.length > 0 && !cargando && (
          <div style={{ marginTop: '1.5rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>
              {tipo === 'usuarios' ? 'Usuarios' : 'Posts'} ({datos.length})
            </h2>
            {tipo === 'usuarios' && (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #ddd' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem' }}>Nombre</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem' }}>Email</th>
                    <th style={{ textAlign: 'left', padding: '0.75rem' }}>Teléfono</th>
                  </tr>
                </thead>
                <tbody>
                  {datos.map((usuario) => (
                    <tr key={usuario.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '0.75rem' }}>{usuario.name}</td>
                      <td style={{ padding: '0.75rem' }}>{usuario.email}</td>
                      <td style={{ padding: '0.75rem' }}>{usuario.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {tipo === 'posts' && (
              <div>
                {datos.map((post) => (
                  <div
                    key={post.id}
                    style={{
                      marginBottom: '1.5rem',
                      padding: '1rem',
                      backgroundColor: '#f5f5f5',
                      borderRadius: '4px'
                    }}
                  >
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}