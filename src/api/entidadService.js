// Servicios REST de cada entidad del backend. Todos devuelven directamente el cuerpo (data).
import api from './axiosConfig';

// CRUD genérico: listar, obtener, crear, actualizar y eliminar sobre una ruta del backend
export function crearServicioCrud(ruta) {
  return {
    listar: (params) => api.get(ruta, { params }).then((r) => r.data),
    obtener: (id) => api.get(`${ruta}/${id}`).then((r) => r.data),
    crear: (datos) => api.post(ruta, datos).then((r) => r.data),
    actualizar: (id, datos) => api.put(`${ruta}/${id}`, datos).then((r) => r.data),
    eliminar: (id) => api.delete(`${ruta}/${id}`).then(() => undefined),
  };
}

// Axios omite los parámetros undefined, pero se filtran también null y '' para ser explícitos
function limpiarParametros(params = {}) {
  return Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''));
}

// ---- Productos: lectura pública; crear, actualizar y eliminar requieren rol ADMIN ----
const productosCrud = crearServicioCrud('/productos');

export const productoService = {
  ...productosCrud,
  // listar({ categoriaId, destacados }) -> GET /productos?categoriaId=1&destacados=true
  listar: (filtros) => productosCrud.listar(limpiarParametros(filtros)),
  destacados: () => productosCrud.listar({ destacados: true }),
};

// ---- Categorías: lectura pública; escritura solo ADMIN (no se elimina si tiene productos) ----
export const categoriaService = crearServicioCrud('/categorias');

// ---- Usuarios (solo ADMIN): no se crean aquí, las cuentas nuevas pasan por /auth/registro ----
const usuariosCrud = crearServicioCrud('/usuarios');

export const usuarioService = {
  listar: usuariosCrud.listar,
  obtener: usuariosCrud.obtener,
  // datos: { nombre, rol }  (rol: 'ADMIN' | 'CLIENTE')
  actualizar: usuariosCrud.actualizar,
  eliminar: usuariosCrud.eliminar,
};

// ---- Compras (requieren sesión) ----
export const compraService = {
  // items: [{ productoId, cantidad }] -> boleta. El backend calcula precios y descuenta stock.
  comprar: (items) => api.post('/compras', { items }).then((r) => r.data),
  mias: () => api.get('/compras/mias').then((r) => r.data),
  todas: () => api.get('/compras').then((r) => r.data), // solo ADMIN
};

// ---------------------------------------------------------------------------
// Funciones sueltas que usan las páginas (obtenerProductos, crearProducto, ...).
// Son atajos de los servicios de arriba; todas devuelven el cuerpo de la respuesta.
// ---------------------------------------------------------------------------

// Productos ---------------------------------------------------------------
export const obtenerProductos = (filtros) => productoService.listar(filtros);
export const obtenerProductoPorId = (id) => productoService.obtener(id);

// El backend guarda una imagen principal además de la lista del carrusel. Los formularios solo
// envían la lista, así que la principal se toma de su primer elemento (o de la que ya tenía).
function conImagenPrincipal(datos, respaldo = null) {
  if (datos.imagen !== undefined) return datos;
  const imagen = Array.isArray(datos.imagenes) ? (datos.imagenes[0] ?? null) : respaldo;
  return { ...datos, imagen };
}

export const crearProducto = (datos) => productosCrud.crear(conImagenPrincipal(datos));

// PUT /productos/{id} reemplaza el producto completo: lo que el formulario no envía (por ejemplo el
// video) se perdería. Por eso se parte del producto actual y se le aplican los cambios.
export async function actualizarProducto(id, datos) {
  const actual = await productosCrud.obtener(id);
  return productosCrud.actualizar(id, { ...actual, ...conImagenPrincipal(datos, actual.imagen) });
}

export const eliminarProducto = (id) => productosCrud.eliminar(id);

// Categorías --------------------------------------------------------------
export const obtenerCategorias = () => categoriaService.listar();
export const obtenerCategoriaPorId = (id) => categoriaService.obtener(id);
export const crearCategoria = (datos) => categoriaService.crear(datos);
export const actualizarCategoria = (id, datos) => categoriaService.actualizar(id, datos);
export const eliminarCategoria = (id) => categoriaService.eliminar(id);

// Usuarios (ADMIN) --------------------------------------------------------
export const obtenerUsuarios = () => usuarioService.listar();
export const obtenerUsuarioPorId = (id) => usuarioService.obtener(id);
export const actualizarUsuario = (id, datos) => usuarioService.actualizar(id, datos);
export const eliminarUsuario = (id) => usuarioService.eliminar(id);

// Compras -----------------------------------------------------------------
// crearCompra recibe el cuerpo completo: { items: [{ productoId, cantidad }] }
export const crearCompra = (pedido) => api.post('/compras', pedido).then((r) => r.data);
export const obtenerMisCompras = () => compraService.mias();
export const obtenerTodasLasCompras = () => compraService.todas(); // ADMIN
