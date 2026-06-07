## ¿Qué hace la aplicación?

La aplicación permite al usuario tener un control de sus gastos mediante las siguientes funcionalidades:
* **Creación de Gastos**: Registro de nuevos gastos indicando descripción, monto, categoría asociada y fecha del gasto.
* **Edición y Actualización**: Edición de datos de cualquier gasto previamente registrado.
* **Eliminación de Gastos**: Borrado de registros con persistencia en la base de datos.
* **Filtros por Categoría**: Visualización filtrada por categorías obtenidas de la base de datos.
* **Ordenamiento Dinámico**: Clasificación del historial de gastos por fecha y monto.
* **Métricas y Resumen Financiero**: Barra flotante que muestra en tiempo real la sumatoria del costo total y el gasto individual más alto.
* **Temas Claro y Oscuro**: Alternancia de aspecto visual a través de un botón.

---

## ¿Cómo se ejecuta?

### 1. Instalación de Dependencias
Se deben instalar las librerías necesarias:
```bash
npm install
```

### 2. Ejecución del Servidor Backend (JSON Server)
Se inicia la API simulada. Esta leerá y guardará los cambios en el archivo `db.json` corriendo en el puerto `3000`:
```bash
npm run server
```

### 3. Ejecución del Servidor Frontend (Vite)
Se inicia el servidor de desarrollo local del frontend:
```bash
npm run dev
```
La aplicación estará disponible para usar en el puerto 5173, [http://localhost:5173/]
---

## Conceptos de React Utilizados

Se emplearon los siguientes conceptos de **React**:

1. **Componentes Funcionales**:
   Modularización de la interfaz en partes reutilizables con responsabilidades independientes:
   * [Header]: Cabecera con título y botón de alternar tema.
   * [GastoForm]: Formulario controlado para la adición, edición y validación de campos.
   * [ControlesFiltros]: Filtro de categoría y ordenación del historial.
   * [GastoList] y [GastoItem]: Estructuración del listado e ítems en una tabla responsive.
   * [Resumen]: Panel flotante de estadísticas de gastos.

2. **React Hooks**:
   * **`useState`**: Se utiliza para almacenar la lista de gastos, el listado de categorías, el criterio de ordenación seleccionado, la categoría de filtrado, el estado de carga (`cargando`), errores de servidor, tema del sistema y los datos temporales del formulario con validaciones.
   * **`useEffect`**: Se utiliza para realizar operaciones asíncronas de efecto secundario, específicamente para el consumo asíncrono inicial (GET) de gastos y categorías al montar la aplicación (array de dependencias vacío `[]`), y para actualizar el atributo de tema en el DOM de la página sincronizándolo con el almacenamiento de `localStorage`.

3. **Props y Handlers de Callback**:
   Se pasan datos de forma unidireccional y se inyectan funciones callback desde el componente principal `App` hacia los componentes hijos para manejar acciones (como `onAgregarGasto`, `onEliminarGasto`, etc).

4. **Componentes Controlados**:
   Los campos de entrada (`input`) y selección (`select`) del formulario están enlazados directamente a un estado local de datos (`formData`), actualizándose de forma segura y reactiva en cada pulsación de teclado o cambio de opción a través de manejadores de eventos.

5. **Renderizado Condicional**:
   Visualización dinámica de elementos según la situación del estado local, por ejemplo:
   * Mensaje de cargando datos.
   * Banner de error de conexión con el backend y botón de reintento.
   * Modificación de estructura visual del formulario cuando pasa a modo "Editar".
   * Indicación visual en la tabla si no existen registros agregados todavía.

6. **Renderizado de Listas y Keys**:
   Construcción dinámica de filas de tablas y opciones de dropdowns iterando arrays mediante `.map()`, aplicando propiedades `key` únicas (e.g., el ID del gasto o de la categoría) para asegurar una reconciliación de DOM veloz y optimizada.

7. **Actualizaciones de Estado Immutables**:
   Garantía de integridad del flujo de datos. Para modificar los arreglos de datos se evita alterar el estado original directamente, utilizando siempre métodos que devuelven copias e inmutabilidad:
   * Para añadir: `setGastos([...gastos, nuevoGasto])`.
   * Para actualizar: `setGastos(gastos.map(g => ...))`.
   * Para eliminar: `setGastos(gastos.filter(g => ...))`.
