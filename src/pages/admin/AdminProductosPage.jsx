import { useEffect, useState } from 'react';
import { Badge, Button, Container, Spinner, Table } from 'react-bootstrap';

import { mensajeDeError } from '../../api/axiosConfig';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  obtenerCategorias,
  obtenerProductos,
} from '../../api/entidadService';
import AlertaError from '../../components/AlertaError';
import ProductoForm from '../../components/ProductoForm';
import { formatearPrecio, rutaImagen } from '../../utils/formato';

// CRUD completo de productos: GET (listar), POST (crear), PUT (editar) y DELETE (eliminar)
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
      setError(err.response?.data ?? mensajeDeError(err, 'Error al cargar productos.'));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const cerrarFormulario = () => {
    setMostrarForm(false);
    setProductoEditando(null);
  };

  const handleGuardar = async (payload) => {
    setGuardando(true);
    setError(null);
    try {
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, payload);
      } else {
        await crearProducto(payload);
      }
      cerrarFormulario();
      await cargarDatos();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo guardar el producto.'));
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (producto) => {
    if (!window.confirm(`¿Seguro que deseas eliminar "${producto.nombre}"?`)) return;
    setError(null);
    try {
      await eliminarProducto(producto.id);
      if (productoEditando?.id === producto.id) cerrarFormulario();
      await cargarDatos();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo eliminar el producto.'));
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 fw-bold mb-0">Administración de productos</h1>
        <Button
          variant="info"
          className="fw-semibold"
          onClick={() => {
            setProductoEditando(null);
            setMostrarForm((visible) => !visible || Boolean(productoEditando));
          }}
        >
          {mostrarForm && !productoEditando ? 'Cerrar formulario' : '+ Nuevo producto'}
        </Button>
      </div>

      <AlertaError error={error} onClose={() => setError(null)} />

      {mostrarForm && (
        <ProductoForm
          productoInicial={productoEditando}
          categorias={categorias}
          guardando={guardando}
          onSubmit={handleGuardar}
          onCancelar={cerrarFormulario}
        />
      )}

      {cargando ? (
        <Spinner animation="border" role="status" variant="info">
          <span className="visually-hidden">Cargando productos...</span>
        </Spinner>
      ) : (
        <Table hover responsive className="align-middle">
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col"><span className="visually-hidden">Imagen</span></th>
              <th scope="col">Nombre</th>
              <th scope="col">Categoría</th>
              <th scope="col">Precio</th>
              <th scope="col">Stock</th>
              <th scope="col">Destacado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>
                  <img
                    src={rutaImagen(prod.imagen || prod.imagenes?.[0])}
                    alt=""
                    width={48}
                    height={36}
                    className="rounded object-fit-cover"
                  />
                </td>
                <td className="fw-semibold">{prod.nombre}</td>
                <td>{prod.categoria?.nombre || '-'}</td>
                <td>{formatearPrecio(prod.precio)}</td>
                <td>{prod.stock}</td>
                <td>{prod.destacado ? <Badge bg="info" text="dark">Sí</Badge> : 'No'}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => {
                        setProductoEditando(prod);
                        setMostrarForm(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => handleEliminar(prod)}>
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
