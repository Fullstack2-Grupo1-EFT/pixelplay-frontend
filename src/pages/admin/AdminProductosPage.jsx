import React, { useEffect, useState } from 'react';
import {
  obtenerProductos,
  obtenerCategorias,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../../api/entidadService';
import { formatearPrecio } from '../../utils/formato';
import ProductoForm from '../../components/ProductoForm';
import AlertaError from '../../components/AlertaError';

export default function AdminProductosPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  const cargarDatos = async () => {
    setCargando(true);
    try {
      const [prods, cats] = await Promise.all([obtenerProductos(), obtenerCategorias()]);
      setProductos(prods);
      setCategorias(cats);
    } catch (err) {
      setError(err.response?.data || 'Error al cargar productos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (payload) => {
    setGuardando(true);
    setError(null);
    try {
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, payload);
      } else {
        await crearProducto(payload);
      }
      setMostrarForm(false);
      setProductoEditando(null);
      await cargarDatos();
    } catch (err) {
      setError(err.response?.data || 'No se pudo guardar el producto.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
    setError(null);
    try {
      await eliminarProducto(id);
      await cargarDatos();
    } catch (err) {
      setError(err.response?.data || 'No se pudo eliminar el producto.');
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 fw-bold mb-0">Administración de Productos</h1>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() => {
            setProductoEditando(null);
            setMostrarForm((prev) => !prev);
          }}
        >
          {mostrarForm ? 'Cerrar formulario' : '+ Nuevo producto'}
        </button>
      </div>

      <AlertaError error={error} onClose={() => setError(null)} />

      {mostrarForm && (
        <ProductoForm
          productoInicial={productoEditando}
          categorias={categorias}
          guardando={guardando}
          onSubmit={handleGuardar}
          onCancelar={() => {
            setMostrarForm(false);
            setProductoEditando(null);
          }}
        />
      )}

      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Destacado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.id}</td>
                  <td className="fw-semibold">{prod.nombre}</td>
                  <td>{prod.categoria?.nombre || '-'}</td>
                  <td>{formatearPrecio(prod.precio)}</td>
                  <td>{prod.stock}</td>
                  <td>{prod.destacado ? 'Sí' : 'No'}</td>
                  <td className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => {
                        setProductoEditando(prod);
                        setMostrarForm(true);
                      }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleEliminar(prod.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}