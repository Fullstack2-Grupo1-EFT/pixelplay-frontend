import { useEffect, useState } from 'react';
import { Button, Card, Container, Form, Spinner, Table } from 'react-bootstrap';

import { mensajeDeError } from '../../api/axiosConfig';
import {
  actualizarCategoria,
  crearCategoria,
  eliminarCategoria,
  obtenerCategorias,
} from '../../api/entidadService';
import AlertaError from '../../components/AlertaError';
import { LIMITES, validarCategoria } from '../../utils/validacionesProducto';

export default function AdminCategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [errorCampo, setErrorCampo] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      setCategorias(await obtenerCategorias());
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'Error al cargar categorías.'));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const cancelarEdicion = () => {
    setEditandoId(null);
    setNombre('');
    setErrorCampo('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const validacion = validarCategoria({ nombre });
    if (validacion.nombre) {
      setErrorCampo(validacion.nombre);
      return;
    }
    try {
      if (editandoId) {
        await actualizarCategoria(editandoId, { nombre: nombre.trim() });
      } else {
        await crearCategoria({ nombre: nombre.trim() });
      }
      cancelarEdicion();
      await cargar();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo guardar la categoría.'));
    }
  };

  const handleEliminar = async (categoria) => {
    if (!window.confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return;
    setError(null);
    try {
      await eliminarCategoria(categoria.id);
      if (editandoId === categoria.id) cancelarEdicion();
      await cargar();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo eliminar la categoría.'));
    }
  };

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Administración de categorías</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      <Card className="p-3 shadow-sm mb-4" style={{ maxWidth: '560px' }}>
        <Form onSubmit={handleSubmit} noValidate autoComplete="off">
          <Form.Group controlId="categoriaNombre">
            <Form.Label>{editandoId ? `Editar categoría #${editandoId}` : 'Nueva categoría'}</Form.Label>
            <div className="d-flex flex-wrap gap-2 align-items-start">
              <div className="flex-grow-1">
                <Form.Control
                  type="text"
                  placeholder="Ej.: Juegos de cartas"
                  maxLength={LIMITES.categoria}
                  autoComplete="off"
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    setErrorCampo('');
                  }}
                  isInvalid={Boolean(errorCampo)}
                  required
                />
                <Form.Control.Feedback type="invalid">{errorCampo}</Form.Control.Feedback>
              </div>
              <Button type="submit" variant="info" className="fw-semibold">
                {editandoId ? 'Actualizar' : 'Agregar'}
              </Button>
              {editandoId && (
                <Button type="button" variant="outline-secondary" onClick={cancelarEdicion}>
                  Cancelar
                </Button>
              )}
            </div>
          </Form.Group>
        </Form>
      </Card>

      {cargando ? (
        <Spinner animation="border" role="status" variant="info">
          <span className="visually-hidden">Cargando categorías...</span>
        </Spinner>
      ) : (
        <Table hover responsive className="align-middle" style={{ maxWidth: '640px' }}>
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.nombre}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => {
                        setEditandoId(cat.id);
                        setNombre(cat.nombre);
                        setErrorCampo('');
                      }}
                    >
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleEliminar(cat)}>
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
