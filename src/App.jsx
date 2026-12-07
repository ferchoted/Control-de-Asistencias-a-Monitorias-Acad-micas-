import { useState } from 'react'
import SelectMonitoria from './Components/selectMonitoria'
import RegistroAsistencia from './Components/registroAsistencia'
import './App.css'

const App = () => {
  // App comparte la materia seleccionada mediante props.
  const [materia, setMateria] = useState(null)
  const [guardando, setGuardando] = useState(false)
  return (
    <main>
      <header>
        <p>Monitorías de programación</p>
        <h1>Registra tu asistencia</h1>
        <p>Selecciona tu sesión de refuerzo y completa tus datos.</p>
      </header>
      <SelectMonitoria materia={materia} onSeleccionar={setMateria} guardando={guardando} />
      <RegistroAsistencia key={materia?.id || 'sin-materia'} materia={materia}
        guardando={guardando} onGuardando={setGuardando} />
    </main>
  )
}
export default App

