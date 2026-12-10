import React, { useState } from 'react';

export default function CarruselProducto({ imagenes = [], nombre = 'Producto' }) {
  const lista =
    imagenes && imagenes.length > 0
      ? imagenes
      : ['https://via.placeholder.com/600x400?text=Sin+Imagen'];

  const [indice, setIndice] = useState(0);

  const anterior = () => setIndice((prev) => (prev === 0 ? lista.length - 1 : prev - 1));
  const siguiente = () => setIndice((prev) => (prev === lista.length - 1 ? 0 : prev + 1));

  return (
    <div>
      <div className="position-relative bg-light rounded overflow-hidden border">
        <img
          src={lista[indice]}
          alt={`${nombre} ${indice + 1}`}
          className="w-100 object-fit-contain"
          style={{ height: '380px' }}
        />
        {lista.length > 1 && (
          <>
            <button
              type="button"
              className="btn btn-dark btn-sm position-absolute top-50 start-0 translate-middle-y ms-2"
              onClick={anterior}
              aria-label="Imagen anterior"
            >
              &lsaquo;
            </button>
            <button
              type="button"
              className="btn btn-dark btn-sm position-absolute top-50 end-0 translate-middle-y me-2"
              onClick={siguiente}
              aria-label="Imagen siguiente"
            >
              &rsaquo;
            </button>
          </>
        )}
      </div>

      {lista.length > 1 && (
        <div className="d-flex gap-2 mt-2 overflow-auto">
          {lista.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Miniatura ${i + 1}`}
              onClick={() => setIndice(i)}
              className={`rounded border ${i === indice ? 'border-info border-3' : 'opacity-75'}`}
              style={{ width: '70px', height: '55px', objectFit: 'cover', cursor: 'pointer' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}