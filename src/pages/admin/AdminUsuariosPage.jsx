import React, { useEffect, useState } from 'react';
import { obtenerUsuarios, actualizarUsuario, eliminarUsuario } from '../../api/entidadService';
import AlertaError from '../../components/AlertaError';

export default function AdminUsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const data = await obtenerUsuarios();
      setUsuarios(data);
    } catch (err) {
      setError(err.response?.data || 'Error al cargar usuarios.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleCambioRol = async (usuario, nuevoRol) => {
    setError(null);
    try {
      await actualizarUsuario(usuario.id, { nombre: usuario.nombre, rol: nuevoRol });
      await cargar();
    } catch (err) {
      setError(err.response?.data || 'No se pudo cambiar el rol del usuario.');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar esta cuenta de usuario?')) return;
    setError(null);
    try {
      await eliminarUsuario(id);
      await cargar();
    } catch (err) {
      setError(err.response?.data || 'No se pudo eliminar el usuario.');
    }
  };

  return (
    <div className="container py-4">
      <h1 className="h3 fw-bold mb-3">Administración de Usuarios</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <p>Cargando usuarios...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      style={{ width: '140px' }}
                      value={u.rol}
                      onChange={(e) => handleCambioRol(u, e.target.value)}
                    >
                      <option value="CLIENTE">CLIENTE</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleEliminar(u.id)}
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