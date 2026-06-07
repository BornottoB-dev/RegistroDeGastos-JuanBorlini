import './Resumen.css'

function Resumen({ totalGastos, gastoMasAlto, categoriaFiltro }) {
    return (
        <div className="resumen-seccion">
            <div className="resumen-filtros">
                {categoriaFiltro ? (
                    <div className="filtro-activo-banner">
                        <span className="filtro-activo">
                            Filtrando por: <strong>{categoriaFiltro}</strong>
                        </span>
                    </div>
                ) : (
                    <div className="filtro-activo-banner sin-filtro">
                        <span>Todos los gastos</span>
                    </div>
                )}
            </div>
            
            <div className="resumen-stats">
                <div className="resumen-item total-item">
                    <h3>Total de Gastos</h3>
                    <span className="total">${totalGastos.toFixed(2)}</span>
                </div>
                <div className="resumen-item maximo-item">
                    <h3>Gasto Más Alto</h3>
                    <span className="maximo">${gastoMasAlto.toFixed(2)}</span>
                </div>
            </div>
        </div>
    )
}

export default Resumen
