// Pruebas de la lógica del carrito 
import { agregarItem, quitarItem, cambiarCantidad, calcularTotal } from '../utils/carrito';

// Producto de prueba: precio 1000, stock 3
const juego = { id: 1, nombre: 'Juego', precio: 1000, stock: 3 };

describe('Carrito', () => {
  test('agrega un producto nuevo', () => {
    const items = agregarItem([], juego, 1);
    expect(items[0].cantidad).toBe(1);
  });

  test('no supera el stock', () => {
    const items = agregarItem([], juego, 10);
    expect(items[0].cantidad).toBe(3);
  });

  test('quita un producto', () => {
    const items = quitarItem([{ producto: juego, cantidad: 1 }], 1);
    expect(items).toEqual([]);
  });

  test('cantidad 0 elimina el producto', () => {
    const items = cambiarCantidad([{ producto: juego, cantidad: 2 }], 1, 0);
    expect(items).toEqual([]);
  });

  test('calcula el total', () => {
    const total = calcularTotal([{ producto: juego, cantidad: 2 }]);
    expect(total).toBe(2000);
  });
});