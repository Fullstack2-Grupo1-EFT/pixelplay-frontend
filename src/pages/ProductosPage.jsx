import { useEffect, useState } from 'react';
import { Container, Form, Spinner } from 'react-bootstrap';

import { mensajeDeError } from '../api/axiosConfig';
import { obtenerCategorias, obtenerProductos } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import FiltroCategorias from '../components/FiltroCategorias';
import ProductGrid from '../components/ProductGrid';

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerCategorias()
      .then(setCategorias)
      .catch(() => setCategorias([]));
  }, []);

  // Cada vez que cambia la categoría se pide al backend el listado filtrado (?categoriaId=)
  useEffect(() => {
    const cargarProductos = async () => {
      setCargando(true);
      setError(null);
      try {
        setProductos(await obtenerProductos({ categoriaId: categoriaSeleccionada }));
      } catch (err) {
        setError(err.response?.data ?? mensajeDeError(err, 'Error al cargar el catálogo.'));
      } finally {
        setCargando(false);
      }
    };
    cargarProductos();
  }, [categoriaSeleccionada]);

  // La búsqueda por nombre se hace en el navegador sobre lo ya cargado
  const texto = busqueda.trim().toLowerCase();
  const productosFiltrados = productos.filter((p) => p.nombre.toLowerCase().includes(texto));

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
        <h1 className="h3 fw-bold mb-0">Catálogo de productos</h1>
        <Form.Group controlId="buscarProducto" style={{ maxWidth: '300px' }} className="w-100">
          <Form.Label visuallyHidden>Buscar producto</Form.Label>
          <Form.Control
            type="search"
            placeholder="Buscar producto..."
            autoComplete="off"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </Form.Group>
      </div>

      <FiltroCategorias
        categorias={categorias}
        categoriaSeleccionada={categoriaSeleccionada}
        onSeleccionar={setCategoriaSeleccionada}
      />

      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" variant="info">
            <span className="visually-hidden">Cargando catálogo...</span>
          </Spinner>
        </div>
      ) : (
        <ProductGrid productos={productosFiltrados} mensajeVacio="No se encontraron productos." />
      )}
    </Container>
  );
}
