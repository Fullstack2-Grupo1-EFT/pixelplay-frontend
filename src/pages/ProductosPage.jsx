import React, { useEffect, useState } from 'react';
import { obtenerCategorias, obtenerProductos } from '../api/entidadService';
import FiltroCategorias from '../components/FiltroCategorias';
import ProductGrid from '../components/ProductGrid';
import AlertaError from '../components/AlertaError';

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
      .catch(() => {});
  }, []);

  useEffect(() => {
    const cargarProductos = async () => {
      setCargando(true);
      setError(null);
      try {
        const params = categoriaSeleccionada ? { categoriaId: categoriaSeleccionada } : {};
        const data = await obtenerProductos(params);
        setProductos(data);
      } catch (err) {
        setError(err.response?.data || 'Error al cargar el catálogo.');
      } finally {
        setCargando(false);
      }
    };
    cargarProductos();
  }, [categoriaSeleccionada]);

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
        <h1 className="h3 fw-bold mb-0">Catálogo de Productos</h1>
        <input
          type="search"
          className="form-control"
          style={{ maxWidth: '300px' }}
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <FiltroCategorias
        categorias={categorias}
        categoriaSeleccionada={categoriaSeleccionada}
        onSeleccionar={setCategoriaSeleccionada}
      />

      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <div className="text-center py-5">Cargando catálogo...</div>
      ) : (
        <ProductGrid productos={productosFiltrados} mensajeVacio="No se encontraron productos." />
      )}
    </div>
  );
}