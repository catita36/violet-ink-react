export const usuariosRegistrados = () =>
  JSON.parse(localStorage.getItem('usuariosRegistrados') || '[]')

export const guardarUsuarios = (users) =>
  localStorage.setItem('usuariosRegistrados', JSON.stringify(users))

export const existeUsuario = (email) => {
  const users = usuariosRegistrados()
  return users.some((u) => u.email?.toLowerCase() === email.toLowerCase())
}

export const existeUsername = (username) => {
  const users = usuariosRegistrados()
  return users.some((u) => u.username?.toLowerCase() === username.toLowerCase())
}

export const obtenerUsuarioPorEmail = (email) => {
  const users = usuariosRegistrados()
  return users.find((u) => u.email?.toLowerCase() === email.toLowerCase()) || null
}

export const guardarUsuarioActivo = (email) =>
  localStorage.setItem('usuarioActivoEmail', email.toLowerCase())

export const obtenerUsuarioActivo = () => {
  const email = localStorage.getItem('usuarioActivoEmail')
  return email ? obtenerUsuarioPorEmail(email) : null
}

export const cerrarSesion = () => localStorage.removeItem('usuarioActivoEmail')

export const registrarUsuario = ({ username, email, password }) => {
  const users = usuariosRegistrados()
  if (existeUsername(username)) return { ok: false, message: 'El nombre de usuario ya está en uso.' }
  if (existeUsuario(email)) return { ok: false, message: 'El correo ya está registrado.' }
  const nuevo = { id: Date.now(), username, email, password, registeredAt: new Date().toISOString() }
  users.push(nuevo)
  guardarUsuarios(users)
  return { ok: true }
}

export const validarUsuario = (email, password) => {
  const users = usuariosRegistrados()
  return users.some((u) => u.email?.toLowerCase() === email.toLowerCase() && u.password === password)
}
