import { useState } from 'react'
import './GastoForm.css'

/**
 * Componente GastoForm
 * 
 * Campos del gasto:
 * - descripcion (string): Descripción detallada del gasto
 * - monto (number): Cantidad de dinero gastado
 * - categoriaId (string): ID de la categoría del gasto
 * - fecha (string): Fecha del gasto en formato YYYY-MM-DD
 * 
 * Props:
 * - onAgregarGasto: Callback para agregar un nuevo gasto
 * - onActualizarGasto: Callback para actualizar un gasto existente
 * - gastoAEditar: Objeto del gasto que se está editando, o null
 * - onCancelarEdicion: Callback para cancelar el estado de edición
 * - categorias: Array de objetos de categorías [{ id, nombre }]
 */

const obtenerFechaHoyLocal = () => {
    const hoy = new Date()
    const offset = hoy.getTimezoneOffset()
    const hoyLocal = new Date(hoy.getTime() - (offset * 60 * 1000))
    return hoyLocal.toISOString().split('T')[0]
}

function GastoForm({ 
    onAgregarGasto, 
    onActualizarGasto, 
    gastoAEditar, 
    onCancelarEdicion, 
    categorias = [] 
}) {
    // Inicializar el estado de manera perezosa (lazy initial state) a partir de los props
    const [formData, setFormData] = useState(() => {
        if (gastoAEditar) {
            return {
                descripcion: gastoAEditar.descripcion,
                monto: String(gastoAEditar.monto),
                categoriaId: gastoAEditar.categoriaId,
                fecha: gastoAEditar.fecha
            }
        }
        return {
            descripcion: '',
            monto: '',
            categoriaId: categorias.length > 0 ? categorias[0].id : '',
            fecha: obtenerFechaHoyLocal()
        }
    })

    const [errores, setErrores] = useState({})

    const validarFormulario = (categoriaFinalId) => {
        const nuevosErrores = {}

        if (!formData.descripcion.trim()) {
            nuevosErrores.descripcion = 'La descripción es requerida'
        }

        if (!formData.monto || parseFloat(formData.monto) <= 0) {
            nuevosErrores.monto = 'El monto debe ser mayor a 0'
        }

        if (!formData.fecha) {
            nuevosErrores.fecha = 'La fecha es requerida'
        }

        if (!categoriaFinalId) {
            nuevosErrores.categoriaId = 'La categoría es requerida'
        }

        setErrores(nuevosErrores)
        return Object.keys(nuevosErrores).length === 0
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
        // Limpiar error del campo
        if (errores[name]) {
            setErrores({
                ...errores,
                [name]: ''
            })
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const categoriaFinalId = formData.categoriaId || (categorias.length > 0 ? categorias[0].id : '')

        if (validarFormulario(categoriaFinalId)) {
            const datosGasto = {
                descripcion: formData.descripcion.trim(),
                monto: Number(formData.monto),
                categoriaId: categoriaFinalId,
                fecha: formData.fecha
            }

            if (gastoAEditar) {
                onActualizarGasto(gastoAEditar.id, datosGasto)
            } else {
                onAgregarGasto(datosGasto)
                // Limpiar formulario solo en creación (en edición se limpia al desmontar/remontar)
                setFormData({
                    descripcion: '',
                    monto: '',
                    categoriaId: categorias.length > 0 ? categorias[0].id : '',
                    fecha: obtenerFechaHoyLocal()
                })
            }
        }
    }

    const enEdicion = !!gastoAEditar

    return (
        <div className="formulario-container">
            <h2>{enEdicion ? 'Editar Gasto' : 'Nuevo Gasto'}</h2>
            <form onSubmit={handleSubmit} className="formulario-gasto">
                <div className="inputs-grid">
                    <div className="form-group">
                        <label htmlFor="descripcion">
                            Descripción <span className="tipo-dato">(string)</span>
                        </label>
                        <input
                            type="text"
                            id="descripcion"
                            name="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            placeholder="Ej: Almuerzo en restaurante"
                            className={errores.descripcion ? 'input-error' : ''}
                        />
                        {errores.descripcion && (
                            <span className="error-mensaje">{errores.descripcion}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="monto">
                            Monto <span className="tipo-dato">(number)</span>
                        </label>
                        <input
                            type="number"
                            id="monto"
                            name="monto"
                            value={formData.monto}
                            onChange={handleChange}
                            placeholder="Ej: 25.50"
                            step="0.01"
                            min="0"
                            className={errores.monto ? 'input-error' : ''}
                        />
                        {errores.monto && (
                            <span className="error-mensaje">{errores.monto}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="categoriaId">
                            Categoría <span className="tipo-dato">(string)</span>
                        </label>
                        <select
                            id="categoriaId"
                            name="categoriaId"
                            value={formData.categoriaId || (categorias.length > 0 ? categorias[0].id : '')}
                            onChange={handleChange}
                            className={errores.categoriaId ? 'input-error' : ''}
                            disabled={categorias.length === 0}
                        >
                            {categorias.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.nombre}
                                </option>
                            ))}
                        </select>
                        {errores.categoriaId && (
                            <span className="error-mensaje">{errores.categoriaId}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="fecha">
                            Fecha <span className="tipo-dato">(date)</span>
                        </label>
                        <input
                            type="date"
                            id="fecha"
                            name="fecha"
                            value={formData.fecha}
                            onChange={handleChange}
                            className={errores.fecha ? 'input-error' : ''}
                        />
                        {errores.fecha && (
                            <span className="error-mensaje">{errores.fecha}</span>
                        )}
                    </div>
                </div>

                <div className="form-botones-container">
                    <button
                        type="submit"
                        className="btn-agregar"
                        disabled={categorias.length === 0}
                    >
                        {categorias.length === 0 
                            ? 'Cargando...' 
                            : (enEdicion ? 'Guardar Cambios' : 'Agregar Gasto')
                        }
                    </button>
                    {enEdicion && (
                        <button
                            type="button"
                            className="btn-cancelar"
                            onClick={onCancelarEdicion}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}

export default GastoForm
