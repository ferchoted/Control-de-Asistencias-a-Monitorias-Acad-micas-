import { useRef, useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/config'

const RegistroAsistencia = ({ materia, guardando, onGuardando }) => {
  const [estudiante, setEstudiante] = useState('')
  const [semestre, setSemestre] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const enviando = useRef(false)

  const registrar = async event => {
    event.preventDefault()
    if (enviando.current) return
    setMensaje('')
    setError('')
    if (!materia || estudiante.trim().length < 3 || !semestre) {
      setError('Selecciona la monitoría y completa tu nombre y semestre.')
      return
    }

    // Bloquea clics repetidos mientras Firestore confirma la escritura.
    enviando.current = true
    onGuardando(true)
    try {
      await addDoc(collection(db, 'asistencias'), {
        asignatura: materia.asignatura,
        monitor: materia.monitor,
        estudiante: estudiante.trim(),
        semestre: semestre,
        // La consigna pide string. ISO incluye fecha y hora UTC.
        FechaRegistro: new Date().toISOString(),
      })
      // Limpia los campos solamente después de guardar correctamente.
      setEstudiante('')
      setSemestre('')
      setMensaje('Asistencia registrada correctamente.')
    } catch (error) {
      console.error(error)
      setError('No se pudo guardar la asistencia. Revisa la conexión y vuelve a intentarlo.')
    } finally {
      enviando.current = false
      onGuardando(false)
    }
  }

  return (
    <section>
      <h2>Datos del estudiante</h2>
      <p>{materia ? materia.asignatura + ' · Monitor(a) ' + materia.monitor : 'Elige una monitoría para habilitar el registro.'}</p>
      <form onSubmit={registrar}>
        <fieldset disabled={!materia || guardando}>
          <legend>Formulario de asistencia</legend>
          <label htmlFor="estudiante">Nombre completo</label>
          <input id="estudiante" autoComplete="name" required minLength={3} maxLength={120}
            value={estudiante} onChange={event => setEstudiante(event.target.value)} />
          <label htmlFor="semestre">Semestre</label>
          <select id="semestre" required value={semestre} onChange={event => setSemestre(event.target.value)}>
            <option value="">Selecciona tu semestre</option>
            {['1','2','3','4','5','6','7','8','9','10'].map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <button type="submit">{guardando ? 'Guardando…' : 'Registrar Asistencia'}</button>
        </fieldset>
      </form>
      {mensaje && <p role="status" className="exito">{mensaje}</p>}
      {error && <p role="alert" className="error">{error}</p>}
    </section>
  )
}
export default RegistroAsistencia

