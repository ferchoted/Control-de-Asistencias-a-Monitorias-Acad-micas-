import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

const SelectMonitoria = ({ materia, onSeleccionar, guardando }) => {
  const [materias, setMaterias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true
    const consultar = async () => {
      try {
        // getDocs lee los documentos existentes en la colección materias.
        const resultado = await getDocs(collection(db, 'materias'))
        const datos = resultado.docs.map(documento => ({ ...documento.data(), id: documento.id }))
        if (activo) setMaterias(datos)
      } catch (error) {
        console.error(error)
        if (activo) setError('No se pudieron consultar las materias. Revisa la conexión y los permisos de Firestore.')
      } finally {
        if (activo) setCargando(false)
      }
    }
    consultar()
    return () => { activo = false }
  }, [])

  const seleccionar = event => {
    onSeleccionar(materias.find(item => item.id === event.target.value) || null)
  }

  return (
    <section>
      <h2>Selecciona una monitoría</h2>
      {cargando && <p role="status">Consultando materias…</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {!cargando && !error && materias.length === 0 && <p>Aún no hay materias programadas.</p>}
      <label htmlFor="materia">Asignatura y monitor</label>
      <select id="materia" value={materia?.id || ''} onChange={seleccionar}
        disabled={cargando || guardando || !!error || materias.length === 0}>
        <option value="">Elige una monitoría</option>
        {materias.map(item => (
          <option key={item.id} value={item.id}>{item.asignatura} — {item.monitor}</option>
        ))}
      </select>
      {materia && <p>Salón de la sesión · {materia.salon}</p>}
    </section>
  )
}
export default SelectMonitoria

