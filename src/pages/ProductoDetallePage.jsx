import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { obtenerProductoPorId } from '../api/entidadService';
import { useCart } from '../context/CartContext';
import { formatearPrecio } from '../utils/formato';
import CarruselProducto from '../components/CarruselProducto';
import AlertaError from '../components/AlertaError';

export default function ProductoDetallePage() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCart();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        const data = await obtenerProductoPorId(id);
        setProducto(data);
      } catch (err) {
        setError(err.response?.data || 'No se encontró el producto.');
      } finally {
        setCargando(false);
      }
    };
    cargarDetalle();
  }, [id]);

  const handleAgregar = () => {
    agregarAlCarrito(producto, cantidad);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  if (cargando) return <div className="container py-5 text-center">Cargando producto...</div>;
  if (error) {
    return (
      <div className="container py-4">
        <AlertaError error={error} />
        <Link to="/productos" className="btn btn-secondary">Volver al catálogo</Link>
      </div>
    );
  }
  if (!producto) return null;

  const sinStock = producto.stock <= 0;

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Inicio</Link></li>
          <li className="breadcrumb-item"><Link to="/productos">Catálogo</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{producto.nombre}</li>
        </ol>
      </nav>

      <div className="row g-4">
        <div className="col-md-6">
          <CarruselProducto imagenes={producto.imagenes} nombre={producto.nombre} />
        </div>

        <div className="col-md-6">
          {producto.categoria && (
            <span className="badge bg-secondary mb-2">{producto.categoria.nombre}</span>
          )}
          <h1 className="h2 fw-bold">{producto.nombre}</h1>
          <p className="fs-3 fw-bold text-primary my-3">{formatearPrecio(producto.precio)}</p>
          <p className="text-muted">{producto.descripcion}</p>

          <p className={sinStock ? 'text-danger fw-bold' : 'text-success fw-semibold'}>
            {sinStock ? 'Sin stock disponible' : `Stock disponible: ${producto.stock} unidades`}
          </p>

          {!sinStock && (
            <div className="d-flex align-items-center gap-3 my-4">
              <label htmlFor="cantidadInput" className="form-label mb-0 fw-semibold">
                Cantidad:
              </label>
              <input
                id="cantidadInput"
                type="number"
                className="form-control"
                style={{ width: '90px' }}
                min={1}
                max={producto.stock}
                value={cantidad}
                onChange={(e) =>
                  setCantidad(Math.max(1, Math.min(producto.stock, Number(e.target.value) || 1)))
                }
              />
              <button type="button" className="btn btn-info fw-semibold px-4" onClick={handleAgregar}>
                Agregar al carrito
              </button>
            </div>
          )}

          {agregado && (
            <div className="alert alert-success py-2">Producto agregado al carrito.</div>
          )}
        </div>
      </div>
    </div>
  );
}