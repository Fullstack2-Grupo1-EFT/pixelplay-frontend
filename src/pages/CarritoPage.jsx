import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { crearCompra } from '../api/entidadService';
import { formatearPrecio } from '../utils/formato';
import AlertaError from '../components/AlertaError';

export default function CarritoPage() {
  const { items, actualizarCantidad, eliminarDelCarrito, vaciarCarrito, total } = useCart();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);
  const [boleta, setBoleta] = useState(null);

  const handleComprar = async () => {
    if (!usuario) {
      navigate('/login');
      return;
    }

    setProcesando(true);
    setError(null);
    try {
      const payload = {
        items: items.map((item) => ({
          productoId: item.producto.id,
          cantidad: item.cantidad,
        })),
      };
      const respuesta = await crearCompra(payload);
      setBoleta(respuesta);
      vaciarCarrito();
    } catch (err) {
      setError(err.response?.data || 'No se pudo procesar la compra.');
    } finally {
      setProcesando(false);
    }
  };

  if (boleta) {
    return (
      <div className="container py-5">
        <div className="card shadow-sm border-success mx-auto" style={{ maxWidth: '600px' }}>
          <div className="card-header bg-success text-white fw-bold">
            Compra realizada con éxito — Boleta #{boleta.id}
          </div>
          <div className="card-body">
            <p className="mb-2"><strong>Comprador:</strong> {usuario?.nombre}</p>
            <ul className="list-group mb-3">
              {boleta.items?.map((it, idx) => (
                <li key={idx} className="list-group-item d-flex justify-content-between">
                  <span>{it.nombreProducto || it.nombre} x{it.cantidad}</span>
                  <span>{formatearPrecio(it.subtotal ?? it.precioUnitario * it.cantidad)}</span>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between fs-5 fw-bold mb-3">
              <span>Total pagado:</span>
              <span>{formatearPrecio(boleta.total)}</span>
            </div>
            <div className="d-flex gap-2">
              <Link to="/perfil" className="btn btn-outline-primary">Ver mis compras</Link>
              <Link to="/productos" className="btn btn-info">Seguir comprando</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="h3 fw-bold mb-4">Carrito de Compras</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      {items.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <p className="lead mb-3">Tu carrito está vacío.</p>
          <Link to="/productos" className="btn btn-info fw-semibold">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th style={{ width: '120px' }}>Cantidad</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(({ producto, cantidad }) => (
                    <tr key={producto.id}>
                      <td>
                        <Link to={`/productos/${producto.id}`} className="text-decoration-none fw-semibold">
                          {producto.nombre}
                        </Link>
                      </td>
                      <td>{formatearPrecio(producto.precio)}</td>
                      <td>
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          min={1}
                          max={producto.stock}
                          value={cantidad}
                          onChange={(e) =>
                            actualizarCantidad(
                              producto.id,
                              Math.max(1, Math.min(producto.stock, Number(e.target.value) || 1))
                            )
                          }
                        />
                      </td>
                      <td className="fw-semibold">{formatearPrecio(producto.precio * cantidad)}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => eliminarDelCarrito(producto.id)}
                        >
                          Quitar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={vaciarCarrito}>
              Vaciar carrito
            </button>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">Resumen</h5>
                <hr />
                <div className="d-flex justify-content-between fs-5 fw-bold mb-3">
                  <span>Total:</span>
                  <span>{formatearPrecio(total)}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-info w-100 fw-bold"
                  disabled={procesando}
                  onClick={handleComprar}
                >
                  {procesando ? 'Procesando...' : usuario ? 'Confirmar compra' : 'Inicia sesión para comprar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}