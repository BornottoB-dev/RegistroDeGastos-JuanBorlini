import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000'

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

/**
 * Obtiene la lista de todos los gastos
 * @returns {Promise<Array>} Array de gastos
 */
export const obtenerGastos = async () => {
    try {
        const response = await api.get('/gastos')
        return response.data
    } catch (error) {
        console.error('Error al obtener gastos:', error)
        throw error
    }
}

/**
 * Obtiene las categorías disponibles
 * Retorna solo los nombres de categorías para compatibilidad con el formulario
 * @returns {Promise<Array>} Array de nombres de categorías
 */
export const obtenerCategorias = async () => {
    try {
        const response = await api.get('/categorias')
        return response.data
    } catch (error) {
        console.error('Error al obtener categorías:', error)
        throw error
    }
}

/**
 * Agrega un nuevo gasto al backend
 * @param {Object} gasto - Objeto con los datos del gasto
 * @returns {Promise<Object>} Gasto creado con ID
 */
export const agregarGasto = async (gasto) => {
    try {
        const response = await api.post('/gastos', gasto)
        return response.data
    } catch (error) {
        console.error('Error al agregar gasto:', error)
        throw error
    }
}

/**
 * Elimina un gasto del backend
 * @param {number|string} id - ID del gasto a eliminar
 * @returns {Promise<void>}
 */
export const eliminarGasto = async (id) => {
    try {
        await api.delete(`/gastos/${id}`)
    } catch (error) {
        console.error('Error al eliminar gasto:', error)
        throw error
    }
}

/**
 * Actualiza un gasto existente en el backend
 * @param {number|string} id - ID del gasto a actualizar
 * @param {Object} gasto - Datos modificados del gasto
 * @returns {Promise<Object>} Gasto actualizado
 */
export const actualizarGasto = async (id, gasto) => {
    try {
        const response = await api.put(`/gastos/${id}`, gasto)
        return response.data
    } catch (error) {
        console.error('Error al actualizar gasto:', error)
        throw error
    }
}

export default {
    obtenerGastos,
    obtenerCategorias,
    agregarGasto,
    eliminarGasto,
    actualizarGasto
}
