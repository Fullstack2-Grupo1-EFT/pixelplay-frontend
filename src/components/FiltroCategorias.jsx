import React from 'react';

export default function FiltroCategorias({ categorias = [], categoriaSeleccionada, onSeleccionar }) {
  return (
    <div className="d-flex flex-wrap gap-2 mb-4">
      <button
        type="button"
        className={`btn btn-sm ${!categoriaSeleccionada ? 'btn-info fw-bold' : 'btn-outline-secondary'}`}
        onClick={() => onSeleccionar(null)}
      >
        Todas
      </button>
      {categorias.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`btn btn-sm ${
            String(categoriaSeleccionada) === String(cat.id) ? 'btn-info fw-bold' : 'btn-outline-secondary'
          }`}
          onClick={() => onSeleccionar(cat.id)}
        >
          {cat.nombre}
        </button>
      ))}
    </div>
  );
}