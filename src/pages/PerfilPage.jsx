import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { obtenerMisCompras } from '../api/entidadService';
import { formatearPrecio } from '../utils/formato';
import AlertaError from '../components/AlertaError';

export default function PerfilPage() {
  const { usuario } = useAuth();
  const [compras, setCompras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarCompras = async () => {
      try {
        const data = await obtenerMisCompras();
        setCompras(data);
      } catch (err) {
        setError(err.response?.data || 'No se pudo cargar tu historial de compras.');
      } finally {
        setCargando(false);
      }
    };
    cargarCompras();
  }, []);

  return (
    <div className="container py-4">
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h1 className="h4 fw-bold mb-2">Mi Perfil</h1>
          <p className="mb-1"><strong>Nombre:</strong> {usuario?.nombre}</p>
          <p className="mb-1"><strong>Correo:</strong> {usuario?.email}</p>
          <p className="mb-0">
            <strong>Rol:</strong>{' '}
            <span className="badge bg-info text-dark">{usuario?.rol}</span>
          </p>
        </div>
      </div>

      <h2 className="h5 fw-bold mb-3">Mis Compras (Boletas)</h2>
      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <p>Cargando historial...</p>
      ) : compras.length === 0 ? (
        <div className="alert alert-secondary">Aún no has realizado compras.</div>
      ) : (
        <div className="accordion" id="accordionCompras">
          {compras.map((compra) => (
            <div className="accordion-item" key={compra.id}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#compra-${compra.id}`}
                >
                  <div className="d-flex justify-content-between w-100 pe-3">
                    <span>Boleta #{compra.id}</span>
                    <span className="fw-bold text-primary">{formatearPrecio(compra.total)}</span>
                  </div>
                </button>
              </h2>
              <div
                id={`compra-${compra.id}`}
                className="accordion-collapse collapse"
                data-bs-parent="#accordionCompras"
              >
                <div className="accordion-body">
                  <ul className="list-group list-group-flush">
                    {compra.items?.map((item, idx) => (
                      <li key={idx} className="list-group-item d-flex justify-content-between">
                        <span>{item.nombreProducto || item.nombre} (x{item.cantidad})</span>
                        <span>{formatearPrecio(item.subtotal ?? item.precioUnitario * item.cantidad)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}