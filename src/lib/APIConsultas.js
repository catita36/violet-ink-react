export const obtenerUsuariosAPI = async () => {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!respuesta.ok) throw new Error('Error al obtener usuarios')
    const datos = await respuesta.json()
    return { ok: true, datos }
  } catch (error) {
    return { ok: false, error: error.message }
  }
}

export const obtenerPostsAPI = async () => {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!respuesta.ok) throw new Error('Error al obtener posts')
    const datos = await respuesta.json()
    return { ok: true, datos }
  } catch (error) {
    return { ok: false, error: error.message }
  }
}