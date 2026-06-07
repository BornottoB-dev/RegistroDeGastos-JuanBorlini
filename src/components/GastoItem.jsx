
function GastoItem({ 
    gasto, 
    onEliminarGasto, 
    onEditarGasto, 
    formatearFecha, 
    categorias = [] 
}) {
    const categoriaObj = categorias.find(cat => cat.id === gasto.categoriaId)
    const categoriaNombre = categoriaObj ? categoriaObj.nombre : 'Sin Categoría'

    return (
        <tr className="fila-gasto">
            <td className="fecha-celda">{formatearFecha(gasto.fecha)}</td>
            <td className="descripcion-celda">{gasto.descripcion}</td>
            <td className="categoria-celda">
                <span className="categoria-badge">
                    {categoriaNombre}
                </span>
            </td>
            <td className="monto-celda">${Number(gasto.monto).toFixed(2)}</td>
            <td className="acciones-celda">
                <div className="acciones-container">
                    <button
                        onClick={() => onEditarGasto(gasto)}
                        className="btn-editar"
                        title="Editar gasto"
                    >
                        Editar
                    </button>
                    <button
                        onClick={() => onEliminarGasto(gasto.id)}
                        className="btn-eliminar"
                        title="Eliminar gasto"
                    >
                        Eliminar
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default GastoItem
