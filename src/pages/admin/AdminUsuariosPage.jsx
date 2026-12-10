import { useEffect, useState } from 'react';
import { Badge, Button, Container, Form, Spinner, Table } from 'react-bootstrap';

import { mensajeDeError } from '../../api/axiosConfig';
import { actualizarUsuario, eliminarUsuario, obtenerUsuarios } from '../../api/entidadService';
import AlertaError from '../../components/AlertaError';
import { useAuth } from '../../context/AuthContext';

export default function AdminUsuariosPage() {
  const { usuario: actual } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      setUsuarios(await obtenerUsuarios());
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'Error al cargar usuarios.'));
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
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo cambiar el rol del usuario.'));
    }
  };

  const handleEliminar = async (usuario) => {
    if (!window.confirm(`¿Eliminar la cuenta de ${usuario.nombre}?`)) return;
    setError(null);
    try {
      await eliminarUsuario(usuario.id);
      await cargar();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo eliminar el usuario.'));
    }
  };

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Administración de usuarios</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <Spinner animation="border" role="status" variant="info">
          <span className="visually-hidden">Cargando usuarios...</span>
        </Spinner>
      ) : (
        <Table hover responsive className="align-middle">
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Correo</th>
              <th scope="col">Rol</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => {
              const esYo = u.id === actual?.id;
              return (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>
                    {u.nombre} {esYo && <Badge bg="secondary">Tú</Badge>}
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <Form.Select
                      size="sm"
                      style={{ width: '150px' }}
                      aria-label={`Rol de ${u.nombre}`}
                      value={u.rol}
                      disabled={esYo}
                      onChange={(e) => handleCambioRol(u, e.target.value)}
                    >
                      <option value="CLIENTE">Cliente</option>
                      <option value="ADMIN">Administrador</option>
                    </Form.Select>
                  </td>
                  <td>
                    <Button variant="outline-danger" size="sm" disabled={esYo} onClick={() => handleEliminar(u)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
