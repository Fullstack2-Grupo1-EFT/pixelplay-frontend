# Contrato del frontend

Qué exporta cada módulo de `api/`, `context/` y `utils/`, y qué espera `App.jsx` de las páginas.
Sirve para que `src/pages`, `src/components` y `src/tests` se mantengan alineados con la capa de datos.

## 1. Reglas generales

- Cada página y cada componente usa **export default** y se llama igual que su archivo. `App.jsx` los importa así.
- `App.jsx` envuelve las páginas en `<main className="flex-grow-1">`: **cada página trae su propio `container`**.
- Las páginas nunca llaman a Axios directamente: usan `api/entidadService.js` y `api/authService.js`.
- Los errores de las llamadas se pueden mostrar de dos formas, y ambas funcionan con `AlertaError`:
  - `err.response?.data` → cuerpo del backend (`{ mensaje }` o `{ detalles }`), o
  - `mensajeDeError(err)` (de `api/axiosConfig.js`) → texto listo, incluso si el backend está caído.
- Para el video y la defensa: las peticiones salen de una sola instancia de Axios (`api/axiosConfig.js`).

## 2. Rutas (`App.jsx`)

| Ruta | Archivo | Protección |
|---|---|---|
| `/` | `pages/InicioPage.jsx` | — |
| `/productos` | `pages/ProductosPage.jsx` | — |
| `/productos/:id` | `pages/ProductoDetallePage.jsx` | — |
| `/carrito` | `pages/CarritoPage.jsx` | — (comprar exige sesión) |
| `/contacto` | `pages/ContactoPage.jsx` | — |
| `/login`, `/registro` | `pages/LoginPage.jsx`, `pages/RegistroPage.jsx` | — |
| `/perfil` | `pages/PerfilPage.jsx` | `<RutaProtegida>` (cualquier sesión) |
| `/admin` | redirige a `/admin/productos` | — |
| `/admin/productos` · `/categorias` · `/usuarios` | `pages/admin/Admin*Page.jsx` | `<RutaProtegida rolRequerido="ADMIN">` |
| `*` | `pages/NotFoundPage.jsx` | — |

`RutaProtegida` (props `rolRequerido` opcional y `children`): sin sesión → `/login`; rol distinto → `/`.
`RutasApp` (exportado desde `App.jsx`) permite probar las rutas con `<MemoryRouter initialEntries={[...]}>`.

## 3. Sesión: `useAuth()` — `context/AuthContext.jsx`

Exporta `AuthProvider`, `AuthContext` y `useAuth`.

| Valor | Descripción |
|---|---|
| `usuario` | `{ id, nombre, email, rol } \| null` (`rol`: `'ADMIN'` o `'CLIENTE'`) |
| `token` | JWT o `null` |
| `estaAutenticado`, `esAdmin` | booleanos |
| `tieneRol(...roles)` | `tieneRol('ADMIN')` |
| `login({ email, password })` | `async` → usuario. También acepta `login(email, password)`. Lanza el error de Axios si las credenciales son incorrectas |
| `logout()` | Borra la sesión del navegador |
| `registrar({ nombre, email, password })` | `async`; crea la cuenta pero no inicia sesión |
| `cargando` | Siempre `false`: la sesión se restaura de forma síncrona al cargar la página |

`iniciarSesion` y `cerrarSesion` son otros nombres de `login` y `logout`. La sesión se cierra sola cuando el token
vence o cuando el backend responde 401.

## 4. Carrito: `useCart()` — `context/CartContext.jsx`

Exporta `CartProvider`, `CartContext` y `useCart`. Se conserva al recargar la página (sessionStorage).

| Valor | Descripción |
|---|---|
| `items` | `[{ producto, cantidad }]`: `producto` es el objeto de la API (con `id`, `nombre`, `precio`, `stock`…) |
| `total`, `totalUnidades` | Total en pesos y suma de cantidades |
| `agregarAlCarrito(producto, cantidad = 1)` | Nunca pasa del stock |
| `actualizarCantidad(id, cantidad)` | Menos de 1 lo elimina; más que el stock se limita al stock |
| `eliminarDelCarrito(id)` · `vaciarCarrito()` | |
| `cantidadDe(id)` · `puedeAgregar(producto)` | Unidades ya en el carrito / `false` si ya está todo el stock |

## 5. Servicios — `api/`

Todos devuelven directamente el cuerpo de la respuesta y lanzan el error de Axios si fallan.

**`entidadService.js`**

| Función | Petición | Acceso |
|---|---|---|
| `obtenerProductos({ categoriaId, destacados })` | `GET /productos` | Público |
| `obtenerProductoPorId(id)` | `GET /productos/{id}` | Público |
| `crearProducto(datos)` · `actualizarProducto(id, datos)` · `eliminarProducto(id)` | `POST` / `PUT` / `DELETE` | ADMIN |
| `obtenerCategorias()` · `obtenerCategoriaPorId(id)` | `GET /categorias` | Público |
| `crearCategoria({ nombre })` · `actualizarCategoria(id, { nombre })` · `eliminarCategoria(id)` | | ADMIN |
| `obtenerUsuarios()` · `obtenerUsuarioPorId(id)` · `actualizarUsuario(id, { nombre, rol })` · `eliminarUsuario(id)` | `/usuarios` | ADMIN |
| `crearCompra({ items: [{ productoId, cantidad }] })` | `POST /compras` | Con sesión |
| `obtenerMisCompras()` | `GET /compras/mias` | Con sesión |
| `obtenerTodasLasCompras()` | `GET /compras` | ADMIN |

Además se exportan los servicios agrupados (`productoService`, `categoriaService`, `usuarioService`, `compraService`)
y `crearServicioCrud(ruta)`.

`actualizarProducto` primero lee el producto y le aplica los cambios: el backend reemplaza el producto completo en cada
`PUT` y el formulario no envía `imagen` ni `video`, que de otro modo se borrarían. La imagen principal se toma del primer
elemento de `imagenes`.

**`authService.js`:** `login(email, password)`, `registro({ nombre, email, password })` (alias `registrarUsuario`), `obtenerYo()`.

**`axiosConfig.js`:** `api` (instancia, export por defecto), `API_URL`, `mensajeDeError(err)`, `detallesDeError(err)`,
`setManejadorNoAutorizado(fn)`. **`sesion.js`:** `leerSesion`, `guardarSesion`, `borrarSesion`, `tokenVigente`, `msRestantes`.

## 6. Utilidades — `utils/`

**`formato.js`:** `formatearPrecio(n)` → `"$12.990"`, `formatearFecha(iso)`, `rutaImagen(ruta)` (imagen genérica si no hay),
`textoCorto(texto, max)`, `etiquetaRol(rol)`, `estadoStock(stock)` → `{ texto, variante }`.

**`carrito.js`:** funciones puras del carrito: `agregarItem`, `quitarItem`, `cambiarCantidad`, `calcularTotal`,
`contarUnidades`, `cantidadEnCarrito`, `aItemsCompra`, `leerCarritoGuardado`, `guardarCarrito`.

**`validacionesUsuario.js`:** `validarNombre`, `validarCorreo`, `validarCorreoRegistro`, `validarPassword`,
`validarPasswordLogin`, `validarConfirmacion`, `validarMensajeContacto` (cada una devuelve el texto del error o `''`).
Formularios completos, que devuelven `{ campo: 'mensaje' }` solo con los inválidos: `validarLogin({ email, password })`,
`validarRegistroUsuario({ nombre, email, password, confirmacion? })` (alias `validarRegistro`),
`validarContacto({ nombre, email, mensaje })`. `hayErrores(errores)` → boolean.

**`validacionesProducto.js`:** `validarProducto(datos)` con `{ nombre, descripcion, precio, stock, categoria: { id } }`
→ errores en las claves `nombre`, `descripcion`, `precio`, `stock` y `categoria`. `validarCategoria({ nombre })`.

## 7. Datos que devuelve el backend

```jsonc
// Producto
{ "id": 1, "nombre": "Playmat", "descripcion": "…", "precio": 12990, "stock": 20, "destacado": true,
  "imagen": "/assets/img/Playmat1.png", "imagenes": ["/assets/img/Playmat1.png"],
  "video": "/assets/vid/PlaymatVideo1.mp4",   // puede ser null
  "categoria": { "id": 2, "nombre": "Accesorios de escritorio" } }

// Usuario
{ "id": 2, "nombre": "Ana Rojas", "email": "ana@duoc.cl", "rol": "CLIENTE" }

// Boleta (POST /compras, GET /compras/mias)
{ "id": 7, "usuario": { … }, "fecha": "2026-12-09T14:30:12.123", "unidades": 3, "total": 31970,
  "items": [ { "id": 1, "productoId": 1, "nombre": "Playmat", "precioUnitario": 12990, "cantidad": 2, "subtotal": 25980 } ] }

// Errores: { "status": 400, "error": "…", "mensaje": "…" }  o  { …, "detalles": { "campo": "mensaje" } }
```

Los precios son enteros en pesos chilenos. Las imágenes y el video están en `public/assets/` y se usan con su ruta tal cual.

## 8. Pruebas unitarias (Jest)

- `npm test` ejecuta `src/**/*.test.{js,jsx}`. Ya están configurados jsdom, Testing Library, `jest-dom`, `user-event`,
  CSS y archivos estáticos simulados, y Axios para Jest.
- Entre pruebas se limpian `sessionStorage` y `localStorage`; `window.scrollTo` está simulado.
- Con sesión: `guardarSesion({ token, usuario })` (de `api/sesion.js`) antes de renderizar. El token solo se decodifica,
  así que sirve cualquier JWT con `exp` futuro.
- Simular el backend: `jest.mock('../api/entidadService')`, o reemplazar `api.defaults.adapter` (de `axiosConfig.js`) y
  revisar `config.url`, `config.method` y `config.data` de cada petición.
- Las páginas se renderizan dentro de `<MemoryRouter>`, `<AuthProvider>` y `<CartProvider>`.
