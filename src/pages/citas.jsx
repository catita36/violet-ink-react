import { useState } from 'react'
import FormularioCitas from '../components/FormularioCitas'
import ListaCitas from '../components/ListaCitas'

export default function Citas() {
  const [citaEditando, setCitaEditando] = useState(null)
  const [recargador, setRecargador] = useState(0)

  const alGuardar = () => {
    setCitaEditando(null)
    setRecargador(prev => prev + 1)
  }

  const alCancelar = () => {
    setCitaEditando(null)
  }

  const alEditar = (cita) => {
    setCitaEditando(cita)
  }

  return (
    <>
      <FormularioCitas
        citaEditando={citaEditando}
        alGuardar={alGuardar}
        alCancelar={alCancelar}
      />
      <ListaCitas
        recargador={recargador}
        alEditar={alEditar}
      />
    </>
  )
}