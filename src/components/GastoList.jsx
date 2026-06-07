import './GastoList.css'
import GastoItem from './GastoItem'

function GastoList({ 
    gastos, 
    onEliminarGasto, 
    onEditarGasto, 
    categorias = [] 
}) {
    const formatearFecha = (fecha) => {
        if (!fecha) return ''
        const date = new Date(fecha)
        if (isNaN(date.getTime())) return fecha
        return date.toLocaleDateString('es-AR', {
            timeZone: 'UTC',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        })
    }

    if (gastos.length === 0) {
        return (
            <div className="lista-container">
                <h2>Historial de Gastos</h2>
                <div className="sin-gastos">
                    <p>No hay gastos registrados aún</p>
                    <p className="subtexto">Comienza agregando tu primer gasto</p>
                </div>
            </div>
        )
    }

    return (
        <div className="lista-container">
            <h2>Historial de Gastos</h2>
            <div className="tabla-responsive">
                <table className="tabla-gastos">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Descripción</th>
                            <th>Categoría</th>
                            <th>Monto</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {gastos.map((gasto) => (
                            <GastoItem
                                key={gasto.id}
                                gasto={gasto}
                                onEliminarGasto={onEliminarGasto}
                                onEditarGasto={onEditarGasto}
                                formatearFecha={formatearFecha}
                                categorias={categorias}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="info-tabla">
                <p>Total de gastos registrados: <strong>{gastos.length}</strong></p>
            </div>
        </div>
    )
}

export default GastoList
