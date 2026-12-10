// Lógica pura del carrito (sin React): cada función devuelve un arreglo nuevo y no modifica el original.
// Item del carrito: { producto, cantidad }  (producto = el objeto que entrega la API; stock incluido)
const CLAVE_CARRITO = 'pixelplay.carrito';

export function cantidadEnCarrito(items, id) {
  return items.find((item) => item.producto.id === id)?.cantidad ?? 0;
}

// Agrega unidades de un producto sin pasar de su stock. Si no hay stock, no cambia nada.
export function agregarItem(items, producto, cantidad = 1) {
  const unidades = Math.floor(Number(cantidad));
  if (!producto || !(unidades >= 1) || !(producto.stock >= 1)) return items;

  const actual = cantidadEnCarrito(items, producto.id);
  const nueva = Math.min(actual + unidades, producto.stock);
  if (nueva === actual) return items;

  if (actual === 0) return [...items, { producto, cantidad: nueva }];
  // Se actualiza también la copia del producto: así el stock del carrito es el más reciente
  return items.map((item) => (item.producto.id === producto.id ? { producto, cantidad: nueva } : item));
}

export function quitarItem(items, id) {
  return items.filter((item) => item.producto.id !== id);
}

// Fija la cantidad de un item: menos de 1 lo quita; más que el stock se limita al stock
export function cambiarCantidad(items, id, cantidad) {
  const unidades = Math.floor(Number(cantidad));
  if (Number.isNaN(unidades)) return items;
  if (unidades < 1) return quitarItem(items, id);
  return items.map((item) =>
    item.producto.id === id ? { ...item, cantidad: Math.min(unidades, item.producto.stock) } : item
  );
}

export function calcularTotal(items) {
  return items.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
}

export function contarUnidades(items) {
  return items.reduce((total, item) => total + item.cantidad, 0);
}

// Formato que espera POST /compras: [{ productoId, cantidad }] (el precio lo calcula el backend)
export function aItemsCompra(items) {
  return items.map((item) => ({ productoId: item.producto.id, cantidad: item.cantidad }));
}

// ---- Persistencia en sessionStorage: el carrito sobrevive a recargar la página ----
function esItemValido(item) {
  const producto = item?.producto;
  return (
    Boolean(producto) &&
    Number.isFinite(producto.id) &&
    typeof producto.nombre === 'string' &&
    Number.isFinite(producto.precio) &&
    Number.isFinite(producto.stock) &&
    Number.isInteger(item.cantidad) &&
    item.cantidad >= 1
  );
}

export function leerCarritoGuardado() {
  try {
    const datos = JSON.parse(sessionStorage.getItem(CLAVE_CARRITO));
    return Array.isArray(datos) ? datos.filter(esItemValido) : [];
  } catch {
    return [];
  }
}

export function guardarCarrito(items) {
  try {
    sessionStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
  } catch {
    // Si el navegador no deja guardar, el carrito sigue funcionando en memoria
  }
}
