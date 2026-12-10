import React, { useEffect, useState } from 'react';
import {
  obtenerCategorias,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
} from '../../api/entidadService';
import AlertaError from '../../components/AlertaError';

export default function AdminCategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await obtenerCategorias();
      setCategorias(data);
    } catch (err) {
      setError(err.response?.data || 'Error al cargar categorías.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    setError(null);
    try {
      if (editandoId) {
        await actualizarCategoria(editandoId, { nombre: nombre.trim() });
      } else {
        await crearCategoria({ nombre: nombre.trim() });
      }
      setNombre('');
      setEditandoId(null);
      await cargar();
    } catch (err) {
      setError(err.response?.data || 'No se pudo guardar la categoría.');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar esta categoría?')) return;
    setError(null);
    try {
      await eliminarCategoria(id);
      await cargar();
    } catch (err) {
      setError(err.response?.data || 'No se puede eliminar una categoría con productos asociados.');
    }
  };

  return (
    <div className="container py-4">
      <h1 className="h3 fw-bold mb-3">Administración de Categorías</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      <form onSubmit={handleSubmit} className="row g-2 mb-4" style={{ maxWidth: '500px' }}>
        <div className="col">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre de la categoría"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>
        <div className="col-auto d-flex gap-2">
          <button type="submit" className="btn btn-info fw-semibold">
            {editandoId ? 'Actualizar' : 'Agregar'}
          </button>
          {editandoId && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                setEditandoId(null);
                setNombre('');
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {cargando ? (
        <p>Cargando categorías...</p>
      ) : (
        <table className="table table-hover align-middle" style={{ maxWidth: '600px' }}>
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.nombre}</td>
                <td className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => {
                      setEditandoId(cat.id);
                      setNombre(cat.nombre);
                    }}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleEliminar(cat.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}