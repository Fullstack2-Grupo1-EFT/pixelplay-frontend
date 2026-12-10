// Carrito de compras para toda la aplicación (se conserva al recargar la página).
// Uso:  const { items, total, agregarAlCarrito } = useCart();
// La lógica de cálculo está en utils/carrito.js; aquí solo se conecta con el estado de React.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import {
  agregarItem,
  calcularTotal,
  cambiarCantidad,
  cantidadEnCarrito,
  contarUnidades,
  guardarCarrito,
  leerCarritoGuardado,
  quitarItem,
} from '../utils/carrito';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => leerCarritoGuardado());

  useEffect(() => {
    guardarCarrito(items);
  }, [items]);

  const agregarAlCarrito = useCallback((producto, cantidad = 1) => {
    setItems((actuales) => agregarItem(actuales, producto, cantidad));
  }, []);

  const eliminarDelCarrito = useCallback((id) => {
    setItems((actuales) => quitarItem(actuales, id));
  }, []);

  const actualizarCantidad = useCallback((id, cantidad) => {
    setItems((actuales) => cambiarCantidad(actuales, id, cantidad));
  }, []);

  const vaciarCarrito = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items, // [{ producto, cantidad }]
      total: calcularTotal(items),
      totalUnidades: contarUnidades(items),
      agregarAlCarrito,
      actualizarCantidad,
      eliminarDelCarrito,
      vaciarCarrito,
      // Unidades de un producto que ya están en el carrito
      cantidadDe: (id) => cantidadEnCarrito(items, id),
      // false si ya está todo el stock disponible en el carrito
      puedeAgregar: (producto) => producto.stock > cantidadEnCarrito(items, producto.id),
    }),
    [items, agregarAlCarrito, actualizarCantidad, eliminarDelCarrito, vaciarCarrito]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const contexto = useContext(CartContext);
  if (!contexto) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return contexto;
}
