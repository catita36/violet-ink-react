export const regexEmail = /^[a-zA-Z0-9._%+-]+@(gmail|hotmail)\.com$/
export const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,30}$/
export const regexTelefono = /^569\d{8}$/

export const validarNombre = (nombre) => {
  const nombre_limpio = nombre.trim()
  if (!regexNombre.test(nombre_limpio)) return false
 
  if (/(.)\1{3,}/.test(nombre_limpio)) return false
  return true
}

export const validarEmail = (email) => regexEmail.test(email.trim())

export const validarTelefono = (telefono) => {
  const soloDigitos = telefono.replace(/[\s\-()]/g, '')
  return regexTelefono.test(soloDigitos)
}

export const obtenerErrorTelefono = (telefono) => {
  const soloDigitos = telefono.replace(/[\s\-()]/g, '')
  if (soloDigitos.length < 11) return 'El teléfono tiene muy pocos dígitos. Faltan ' + (11 - soloDigitos.length) + '.'
  if (soloDigitos.length > 11) return 'El teléfono tiene demasiados dígitos. Sobran ' + (soloDigitos.length - 11) + '.'
  if (!soloDigitos.startsWith('569')) return 'El teléfono debe ser un número chileno (569XXXXXXXX).'
  return null
}

export const validarFecha = (fecha) => {
  const fechaSeleccionada = new Date(fecha)
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  return fechaSeleccionada >= hoy
}

export const sanitizarEntrada = (texto) => {
  if (typeof texto !== 'string') return ''
  return texto.replace(/[<>]/g, '').trim()
}