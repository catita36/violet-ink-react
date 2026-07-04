export const obtenerCitas = () =>
  JSON.parse(localStorage.getItem('citasVioletInk') || '[]')

export const guardarCitas = (citas) =>
  localStorage.setItem('citasVioletInk', JSON.stringify(citas))

export const crearCita = ({ nombre, email, telefono, fecha, estilo, descripcion }) => {
  const citas = obtenerCitas()
  const nuevaCita = {
    id: Date.now(),
    nombre,
    email,
    telefono,
    fecha,
    estilo,
    descripcion,
    creadaEn: new Date().toISOString(),
    estado: 'confirmada'
  }
  citas.push(nuevaCita)
  guardarCitas(citas)
  return nuevaCita
}

export const actualizarCita = (id, { nombre, email, telefono, fecha, estilo, descripcion }) => {
  const citas = obtenerCitas()
  const cita = citas.find(c => c.id === id)
  if (!cita) return { ok: false, message: 'Cita no encontrada.' }
  Object.assign(cita, { nombre, email, telefono, fecha, estilo, descripcion, actualizadaEn: new Date().toISOString() })
  guardarCitas(citas)
  return { ok: true }
}

export const obtenerCitaPorId = (id) => {
  const citas = obtenerCitas()
  return citas.find(c => c.id === id) || null
}

export const eliminarCita = (id) => {
  const citas = obtenerCitas()
  const citasFiltradas = citas.filter(c => c.id !== id)
  if (citasFiltradas.length === citas.length) return false
  guardarCitas(citasFiltradas)
  return true
}

export const obtenerTotalCitas = () => obtenerCitas().length