import React from 'react';

export default function AlertaError({ error, onClose }) {
  if (!error) return null;

  const mensaje = typeof error === 'string' ? error : error.mensaje || error.error || 'Ocurrió un error inesperado';
  const detalles = typeof error === 'object' && error.detalles ? Object.entries(error.detalles) : [];

  return (
    <div className="alert alert-danger alert-dismissible fade show my-3" role="alert">
      <strong>Error:</strong> {mensaje}
      {detalles.length > 0 && (
        <ul className="mb-0 mt-2">
          {detalles.map(([campo, msg]) => (
            <li key={campo}>
              <strong>{campo}:</strong> {msg}
            </li>
          ))}
        </ul>
      )}
      {onClose && (
        <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose}></button>
      )}
    </div>
  );
}