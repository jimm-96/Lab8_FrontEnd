import { render, screen } from '@testing-library/react'
import PlatosList from './PlatosList'

// config.js usa import.meta.env, que Jest no entiende: se reemplaza por una URL de prueba.
jest.mock('../config', () => ({ API_URL: 'http://api.test/api/' }))

const platos = [
  { id: 1, nombre: 'Lomo saltado', precio: 8990, categoria: 'Fondos', disponible: true },
  { id: 2, nombre: 'Leche asada', precio: 3500, categoria: 'Postres', disponible: false },
]

// fetch simulado: la prueba no necesita el backend encendido.
function simularRespuesta(datos) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(datos),
  })
}

describe('PlatosList', () => {
  test('muestra los platos que devuelve la API', async () => {
    simularRespuesta(platos)

    render(<PlatosList />)

    expect(screen.getByText('Cargando...')).toBeInTheDocument()
    expect(await screen.findByText('Lomo saltado')).toBeInTheDocument()
    expect(screen.getByText('$8.990')).toBeInTheDocument()
    expect(screen.getByText('Fondos')).toBeInTheDocument()
    expect(screen.queryByText('Cargando...')).not.toBeInTheDocument()
    expect(global.fetch).toHaveBeenCalledWith('http://api.test/api/platos/')
  })

  test('marca como agotados los platos no disponibles', async () => {
    simularRespuesta(platos)

    render(<PlatosList />)

    const lecheAsada = await screen.findByText('Leche asada')
    expect(lecheAsada.closest('li')).toHaveClass('agotado')
    expect(screen.getByText('Lomo saltado').closest('li')).not.toHaveClass('agotado')
    expect(screen.getByText('Postres · Agotado')).toBeInTheDocument()
  })

  test('avisa cuando no hay platos', async () => {
    simularRespuesta([])

    render(<PlatosList />)

    expect(await screen.findByText('Aún no hay platos en la carta.')).toBeInTheDocument()
  })

  test('muestra un mensaje de error si la API falla', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 })

    render(<PlatosList />)

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los platos.')
  })
})
