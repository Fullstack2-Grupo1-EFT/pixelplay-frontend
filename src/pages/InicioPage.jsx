import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerProductos } from '../api/entidadService';
import ProductGrid from '../components/ProductGrid';
import AlertaError from '../components/AlertaError';

export default function InicioPage() {
  const [destacados, setDestacados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const data = await obtenerProductos({ destacados: true });
        setDestacados(data);
      } catch (err) {
        setError(err.response?.data || 'No se pudieron cargar los productos destacados.');
      } finally {
        setCargando(false);
      }
    };
    cargarDestacados();
  }, []);

  return (
    <div>
      <section className="bg-dark text-light py-5 mb-5">
        <div className="container py-3 text-center">
          <h1 className="display-5 fw-bold text-info">Bienvenido a Pixel &amp; Play</h1>
          <p className="lead text-light col-md-8 mx-auto">
            Accesorios, periféricos, coleccionables y equipamiento gamer con despacho rápido.
          </p>
          <Link to="/productos" className="btn btn-info btn-lg fw-semibold mt-2">
            Explorar catálogo
          </Link>
        </div>
      </section>

      <section className="container mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Productos Destacados</h2>
          <Link to="/productos" className="btn btn-link text-decoration-none">
            Ver todos &rarr;
          </Link>
        </div>

        <AlertaError error={error} onClose={() => setError(null)} />

        {cargando ? (
          <div className="text-center py-5">Cargando destacados...</div>
        ) : (
          <ProductGrid productos={destacados} mensajeVacio="Aún no hay productos destacados." />
        )}
      </section>
    </div>
  );
}