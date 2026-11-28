import { useEffect, useState } from 'react'
import { getPlatos } from '../api'

// Listado de platos de la carta, traído desde /api/platos/.
function PlatosList() {
  const [platos, setPlatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPlatos()
      .then(setPlatos)
      .catch(() => setError('No se pudieron cargar los platos. Revisa que el backend esté corriendo.'))
      .finally(() => setCargando(false))
  }, [])

  const sinPlatos = !cargando && !error && platos.length === 0

  return (
    <section>
      <h2>Platos</h2>
      {cargando && <p className="estado">Cargando...</p>}
      {error && <p className="estado estado-error" role="alert">{error}</p>}
      {sinPlatos && <p className="estado">Aún no hay platos en la carta.</p>}

      <ul className="carta">
        {platos.map((plato) => (
          // Los platos no disponibles se muestran tachados, como en una carta impresa.
          <li key={plato.id} className={plato.disponible ? 'carta-item' : 'carta-item agotado'}>
            <div className="carta-linea">
              <span className="carta-nombre">{plato.nombre}</span>
              <span className="carta-precio">${plato.precio.toLocaleString('es-CL')}</span>
            </div>
            <p className="carta-detalle">
              {plato.categoria}
              {!plato.disponible && ' · Agotado'}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PlatosList
