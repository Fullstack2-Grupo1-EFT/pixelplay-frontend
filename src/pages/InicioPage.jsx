import { useEffect, useState } from 'react';
import { Button, Container, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { mensajeDeError } from '../api/axiosConfig';
import { obtenerProductos } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import ProductGrid from '../components/ProductGrid';

export default function InicioPage() {
  const [destacados, setDestacados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        setDestacados(await obtenerProductos({ destacados: true }));
      } catch (err) {
        setError(err.response?.data ?? mensajeDeError(err, 'No se pudieron cargar los productos destacados.'));
      } finally {
        setCargando(false);
      }
    };
    cargarDestacados();
  }, []);

  return (
    <>
      <section className="bg-dark text-light py-5 mb-5" aria-labelledby="tituloInicio">
        <Container className="py-3 text-center">
          <h1 id="tituloInicio" className="display-5 fw-bold text-info">Bienvenido a Pixel &amp; Play</h1>
          <p className="lead col-md-8 mx-auto">
            Juegos de mesa y accesorios de escritorio para jugar, trabajar y decorar tu espacio.
          </p>
          <Button as={Link} to="/productos" variant="info" size="lg" className="fw-semibold mt-2">
            Explorar catálogo
          </Button>
        </Container>
      </section>

      <Container as="section" className="mb-5" aria-labelledby="tituloDestacados">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 id="tituloDestacados" className="h4 fw-bold mb-0">Productos destacados</h2>
          <Link to="/productos" className="text-decoration-none">Ver todos &rarr;</Link>
        </div>

        <AlertaError error={error} onClose={() => setError(null)} />

        {cargando ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status" variant="info">
              <span className="visually-hidden">Cargando destacados...</span>
            </Spinner>
          </div>
        ) : (
          <ProductGrid productos={destacados} mensajeVacio="Aún no hay productos destacados." />
        )}
      </Container>
    </>
  );
}
