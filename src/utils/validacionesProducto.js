// Validaciones del formulario de productos y categorías (panel de administración).
// Mismos límites que las entidades Producto y Categoria del backend.
// Devuelven un objeto { campo: 'mensaje' } solo con los campos inválidos ({} si todo está bien).
export const LIMITES = {
  nombre: 120,
  descripcion: 2000,
  imagen: 300,
  video: 300,
  categoria: 60,
};

const ENTERO = /^-?\d+$/;
const RUTA_VALIDA = /^(\/|https?:\/\/)\S+$/i;

function esEntero(valor) {
  return ENTERO.test(String(valor ?? '').trim());
}

function validarRuta(valor, nombreCampo, limite) {
  const ruta = (valor ?? '').trim();
  if (!ruta) return '';
  if (ruta.length > limite) return `La ruta de ${nombreCampo} admite hasta ${limite} caracteres`;
  if (!RUTA_VALIDA.test(ruta)) return `La ruta de ${nombreCampo} debe empezar con "/" o con "http"`;
  return '';
}

// datos: { nombre, descripcion, precio, stock, categoria: { id } } (también se acepta categoriaId).
// Precio y stock pueden venir como número o como texto. Las rutas `imagen` y `video` solo se
// validan si vienen en los datos.
export function validarProducto(datos) {
  const errores = {};
  const nombre = (datos.nombre ?? '').trim();

  if (!nombre) errores.nombre = 'El nombre es obligatorio';
  else if (nombre.length > LIMITES.nombre) errores.nombre = `El nombre admite hasta ${LIMITES.nombre} caracteres`;

  if ((datos.descripcion ?? '').trim().length > LIMITES.descripcion) {
    errores.descripcion = `La descripción admite hasta ${LIMITES.descripcion} caracteres`;
  }

  if (String(datos.precio ?? '').trim() === '') errores.precio = 'El precio es obligatorio';
  else if (!esEntero(datos.precio)) errores.precio = 'El precio debe ser un número entero';
  else if (Number(datos.precio) < 1) errores.precio = 'El precio debe ser mayor a 0';

  if (String(datos.stock ?? '').trim() === '') errores.stock = 'El stock es obligatorio';
  else if (!esEntero(datos.stock)) errores.stock = 'El stock debe ser un número entero';
  else if (Number(datos.stock) < 0) errores.stock = 'El stock no puede ser negativo';

  const categoriaId = datos.categoria?.id ?? datos.categoriaId;
  if (categoriaId === undefined || categoriaId === null || String(categoriaId).trim() === '') {
    errores.categoria = 'Debe seleccionar una categoría';
  }

  const errorImagen = validarRuta(datos.imagen, 'la imagen', LIMITES.imagen);
  if (errorImagen) errores.imagen = errorImagen;

  const errorVideo = validarRuta(datos.video, 'el video', LIMITES.video);
  if (errorVideo) errores.video = errorVideo;

  return errores;
}

export function validarCategoria({ nombre }) {
  const texto = (nombre ?? '').trim();
  if (!texto) return { nombre: 'El nombre de la categoría es obligatorio' };
  if (texto.length > LIMITES.categoria) return { nombre: `El nombre admite hasta ${LIMITES.categoria} caracteres` };
  return {};
}
