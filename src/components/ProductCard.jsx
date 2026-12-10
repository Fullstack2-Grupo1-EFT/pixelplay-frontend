import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatearPrecio } from '../utils/formato';

export default function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCart();

  const imagenPrincipal =
    producto.imagenes && producto.imagenes.length > 0
      ? producto.imagenes[0]
      : 'https://via.placeholder.com/400x300?text=Pixel+%26+Play';

  const sinStock = producto.stock <= 0;

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={imagenPrincipal}
        className="card-img-top object-fit-cover"
        alt={producto.nombre}
        style={{ height: '200px' }}
      />
      <div className="card-body d-flex flex-column">
        {producto.categoria && (
          <span className="badge bg-secondary align-self-start mb-2">
            {producto.categoria.nombre}
          </span>
        )}
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {producto.descripcion?.slice(0, 90)}
          {producto.descripcion?.length > 90 ? '...' : ''}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-2 mb-3">
          <span className="fs-5 fw-bold text-primary">
            {formatearPrecio(producto.precio)}
          </span>
          <span className={`small ${sinStock ? 'text-danger fw-bold' : 'text-muted'}`}>
            {sinStock ? 'Agotado' : `Stock: ${producto.stock}`}
          </span>
        </div>

        <div className="d-flex gap-2">
          <Link to={`/productos/${producto.id}`} className="btn btn-outline-dark btn-sm flex-grow-1">
            Ver detalle
          </Link>
          <button
            type="button"
            className="btn btn-info btn-sm flex-grow-1 fw-semibold"
            disabled={sinStock}
            onClick={() => agregarAlCarrito(producto, 1)}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}