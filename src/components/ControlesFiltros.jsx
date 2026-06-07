import './ControlesFiltros.css'

function ControlesFiltros({ 
    categorias = [], 
    categoriaFiltro, 
    onCategoriaChange, 
    criterioOrden, 
    onCriterioOrdenChange 
}) {
    return (
        <div className="controles-filtros">
            <div className="filtro-item">
                <label htmlFor="filtro">Filtrar por categoría:</label>
                <select
                    id="filtro"
                    value={categoriaFiltro}
                    onChange={(e) => {
                        onCategoriaChange(e.target.value)
                        e.target.blur()
                    }}
                >
                    <option value="">Todas las categorías</option>
                    {categorias.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.nombre}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filtro-item">
                <label htmlFor="orden">Ordenar por:</label>
                <select
                    id="orden"
                    value={criterioOrden}
                    onChange={(e) => {
                        onCriterioOrdenChange(e.target.value)
                        e.target.blur()
                    }}
                >
                    <option value="fechaDesc">Fecha (Más recientes primero)</option>
                    <option value="fechaAsc">Fecha (Más antiguos primero)</option>
                    <option value="montoDesc">Monto (Mayor a menor)</option>
                    <option value="montoAsc">Monto (Menor a mayor)</option>
                </select>
            </div>
        </div>
    )
}

export default ControlesFiltros
