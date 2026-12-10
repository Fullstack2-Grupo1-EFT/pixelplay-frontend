// Pruebas de las validaciones del formulario de productos 
import { validarProducto, validarCategoria } from '../utils/validacionesProducto';

// Producto válido de base; en cada prueba se cambia solo un campo
const valido = { nombre: 'Juego', precio: 1000, stock: 5, categoria: { id: 1 } };

describe('Validaciones de producto', () => {
  test('un producto válido no tiene errores', () => {
    expect(validarProducto(valido)).toEqual({});
  });

  test('el nombre es obligatorio', () => {
    const errores = validarProducto({ ...valido, nombre: '' });
    expect(errores.nombre).toBe('El nombre es obligatorio');
  });

  test('el precio debe ser mayor a 0', () => {
    const errores = validarProducto({ ...valido, precio: 0 });
    expect(errores.precio).toBe('El precio debe ser mayor a 0');
  });

  test('el stock no puede ser negativo', () => {
    const errores = validarProducto({ ...valido, stock: -1 });
    expect(errores.stock).toBe('El stock no puede ser negativo');
  });

  test('exige elegir una categoría', () => {
    const errores = validarProducto({ ...valido, categoria: undefined });
    expect(errores.categoria).toBe('Debe seleccionar una categoría');
  });

  test('valida el nombre de la categoría', () => {
    expect(validarCategoria({ nombre: 'Cartas' })).toEqual({});
    expect(validarCategoria({ nombre: '' }).nombre).toBeTruthy();
  });
});