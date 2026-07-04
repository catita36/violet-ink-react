export const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|hotmail)\.com$/
export const usernameRegex = /^[a-zA-Z0-9.]{3,}$/
export const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/

export const validarEmail = (email) => emailRegex.test(email.trim().toLowerCase())
export const validarUsername = (username) => usernameRegex.test(username.trim())
export const validarPassword = (password) => passwordRegex.test(password.trim())
