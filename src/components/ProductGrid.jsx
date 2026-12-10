import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ productos = [], mensajeVacio = 'No hay productos disponibles.' }) {
  if (!productos || productos.length === 0) {
    return <div className="alert alert-secondary text-center my-4">{mensajeVacio}</div>;
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      {productos.map((producto) => (
        <div className="col" key={producto.id}>
          <ProductCard producto={producto} />
        </div>
      ))}
    </div>
  );
}