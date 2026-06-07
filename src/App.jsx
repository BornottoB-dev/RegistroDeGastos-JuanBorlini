import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import GastoForm from './components/GastoForm'
import ControlesFiltros from './components/ControlesFiltros'
import GastoList from './components/GastoList'
import Resumen from './components/Resumen'
import gastoService from './services/gastos'

function App() {
  const [gastos, setGastos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [categoriaFiltro, setCategoriaFiltro] = useState('')
  const [criterioOrden, setCriterioOrden] = useState('fechaDesc')
  const [gastoAEditar, setGastoAEditar] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema)
    localStorage.setItem('tema', tema)
  }, [tema])

  const toggleTema = () => {
    setTema((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const cargarDatos = async () => {
    try {
      setCargando(true)
      setError(null)
      const [gastosData, categoriasData] = await Promise.all([
        gastoService.obtenerGastos(),
        gastoService.obtenerCategorias()
      ])
      setGastos(gastosData)
      setCategorias(categoriasData)
    } catch (err) {
      setError('Error al cargar los datos. Verifica que el servidor esté ejecutándose.')
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  // Cargar gastos y categorías al montar el componente
  useEffect(() => {
    Promise.resolve().then(() => {
      cargarDatos()
    })
  }, [])

  const agregarGasto = async (nuevoGasto) => {
    try {
      const gastoCreado = await gastoService.agregarGasto(nuevoGasto)
      setGastos([...gastos, gastoCreado])
    } catch (err) {
      setError('Error al agregar el gasto')
      console.error(err)
    }
  }

  const actualizarGasto = async (id, gastoActualizado) => {
    try {
      const gastoModificado = await gastoService.actualizarGasto(id, gastoActualizado)
      setGastos(gastos.map(g => g.id === id ? gastoModificado : g))
      setGastoAEditar(null)
    } catch (err) {
      setError('Error al actualizar el gasto')
      console.error(err)
    }
  }

  const eliminarGasto = async (id) => {
    try {
      await gastoService.eliminarGasto(id)
      setGastos(gastos.filter(gasto => gasto.id !== id))
      if (gastoAEditar && gastoAEditar.id === id) {
        setGastoAEditar(null)
      }
    } catch (err) {
      setError('Error al eliminar el gasto')
      console.error(err)
    }
  }

  // Filtrar gastos por ID de categoría
  const gastosFiltrados = categoriaFiltro
    ? gastos.filter(gasto => gasto.categoriaId === categoriaFiltro)
    : gastos

  // Ordenar gastos filtrados
  const gastosOrdenados = [...gastosFiltrados].sort((a, b) => {
    if (criterioOrden === 'fechaDesc') {
      return new Date(b.fecha) - new Date(a.fecha)
    }
    if (criterioOrden === 'fechaAsc') {
      return new Date(a.fecha) - new Date(b.fecha)
    }
    if (criterioOrden === 'montoDesc') {
      return Number(b.monto) - Number(a.monto)
    }
    if (criterioOrden === 'montoAsc') {
      return Number(a.monto) - Number(b.monto)
    }
    return 0
  })

  // Calcular total de gastos filtrados
  const totalGastos = gastosFiltrados.reduce((total, gasto) => total + parseFloat(gasto.monto), 0)

  // Obtener el gasto más alto de los filtrados
  const gastoMasAlto = gastosFiltrados.length > 0
    ? Math.max(...gastosFiltrados.map(gasto => parseFloat(gasto.monto)))
    : 0

  // Obtener nombre de la categoría del filtro activo para el resumen
  const categoriaFiltroObj = categorias.find(c => c.id === categoriaFiltro)
  const categoriaFiltroNombre = categoriaFiltroObj ? categoriaFiltroObj.nombre : ''

  if (cargando) {
    return (
      <div className="app-container">
        <Header tema={tema} onToggleTema={toggleTema} />
        <main className="app-main">
          <p className="estado-carga">Cargando datos...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="app-container">
      <Header tema={tema} onToggleTema={toggleTema} />

      {error && (
        <div className="error-banner">
          <p>{error}</p>
          <button onClick={cargarDatos}>Reintentar</button>
        </div>
      )}

      <main className="app-main">
        {gastos.length > 0 && (
          <ControlesFiltros
            categorias={categorias}
            categoriaFiltro={categoriaFiltro}
            onCategoriaChange={setCategoriaFiltro}
            criterioOrden={criterioOrden}
            onCriterioOrdenChange={setCriterioOrden}
          />
        )}

        <div className="dashboard-grid">
          <div className="dashboard-left">
            <GastoForm
              key={gastoAEditar ? `edit-${gastoAEditar.id}` : 'nuevo'}
              onAgregarGasto={agregarGasto}
              onActualizarGasto={actualizarGasto}
              gastoAEditar={gastoAEditar}
              onCancelarEdicion={() => setGastoAEditar(null)}
              categorias={categorias}
            />
          </div>

          <div className="dashboard-right">
            <GastoList
              gastos={gastosOrdenados}
              categorias={categorias}
              onEliminarGasto={eliminarGasto}
              onEditarGasto={setGastoAEditar}
            />
          </div>
        </div>

        {gastos.length > 0 && (
          <Resumen
            totalGastos={totalGastos}
            gastoMasAlto={gastoMasAlto}
            categoriaFiltro={categoriaFiltroNombre}
          />
        )}
      </main>
    </div>
  )
}

export default App
