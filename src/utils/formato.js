// Funciones para mostrar datos en pantalla (precios, fechas, imágenes, roles).
export const IMAGEN_POR_DEFECTO = '/assets/img/sin-imagen.svg';

const formateadorPrecio = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

const formateadorFecha = new Intl.DateTimeFormat('es-CL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// 12990 -> "$12.990"
export function formatearPrecio(valor) {
  const numero = Number(valor);
  return formateadorPrecio.format(Number.isFinite(numero) ? numero : 0);
}

// "2026-12-09T14:30:00" -> "09-12-2026 14:30" ("" si la fecha no es válida)
export function formatearFecha(iso) {
  if (!iso) return '';
  const fecha = new Date(iso);
  return Number.isNaN(fecha.getTime()) ? '' : formateadorFecha.format(fecha).replace(/\//g, '-').replace(',', '');
}

// Ruta de imagen lista para <img src>; usa una imagen genérica si el producto no tiene
export function rutaImagen(ruta) {
  return typeof ruta === 'string' && ruta.trim() ? ruta.trim() : IMAGEN_POR_DEFECTO;
}

// Recorta un texto largo para las tarjetas: "Texto muy largo..." -> "Texto muy..."
export function textoCorto(texto, maximo = 100) {
  if (!texto) return '';
  const limpio = String(texto).trim();
  return limpio.length <= maximo ? limpio : `${limpio.slice(0, maximo).trimEnd()}…`;
}

const ETIQUETAS_ROL = { ADMIN: 'Administrador', CLIENTE: 'Cliente' };

export function etiquetaRol(rol) {
  return ETIQUETAS_ROL[rol] ?? rol ?? '';
}

// Texto y color de Bootstrap según el stock: { texto, variante }
export function estadoStock(stock) {
  const unidades = Number(stock);
  if (!Number.isFinite(unidades) || unidades <= 0) return { texto: 'Sin stock', variante: 'danger' };
  if (unidades <= 3) return { texto: `Últimas ${unidades} unidades`, variante: 'warning' };
  return { texto: 'Disponible', variante: 'success' };
}
