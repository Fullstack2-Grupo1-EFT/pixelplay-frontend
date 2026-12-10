import { useState } from 'react';
import { Button, Card, Col, Container, Form, ListGroup, Row, Table } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

import { mensajeDeError } from '../api/axiosConfig';
import { crearCompra } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { aItemsCompra } from '../utils/carrito';
import { formatearFecha, formatearPrecio } from '../utils/formato';

export default function CarritoPage() {
  const { items, actualizarCantidad, eliminarDelCarrito, vaciarCarrito, total } = useCart();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);
  const [boleta, setBoleta] = useState(null);

  const handleComprar = async () => {
    if (!usuario) {
      navigate('/login', { state: { desde: '/carrito' } });
      return;
    }

    setProcesando(true);
    setError(null);
    try {
      // Solo se envían ids y cantidades: el backend calcula precios, total y descuenta stock
      const respuesta = await crearCompra({ items: aItemsCompra(items) });
      setBoleta(respuesta);
      vaciarCarrito();
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo procesar la compra.'));
    } finally {
      setProcesando(false);
    }
  };

  if (boleta) {
    return (
      <Container className="py-5">
        <Card className="shadow-sm border-success mx-auto" style={{ maxWidth: '600px' }}>
          <Card.Header className="bg-success text-white fw-bold">
            Compra realizada con éxito — Boleta #{boleta.id}
          </Card.Header>
          <Card.Body>
            <p className="mb-1"><strong>Comprador:</strong> {usuario?.nombre}</p>
            <p className="mb-3"><strong>Fecha:</strong> {formatearFecha(boleta.fecha)}</p>
            <ListGroup className="mb-3">
              {boleta.items?.map((it) => (
                <ListGroup.Item key={it.id ?? it.productoId} className="d-flex justify-content-between">
                  <span>{it.nombre} x{it.cantidad}</span>
                  <span>{formatearPrecio(it.subtotal)}</span>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <div className="d-flex justify-content-between fs-5 fw-bold mb-3">
              <span>Total pagado:</span>
              <span>{formatearPrecio(boleta.total)}</span>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Button as={Link} to="/perfil" variant="outline-primary">Ver mis compras</Button>
              <Button as={Link} to="/productos" variant="info">Seguir comprando</Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-4">Carrito de compras</h1>
      <AlertaError error={error} onClose={() => setError(null)} />

      {items.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <p className="lead mb-3">Tu carrito está vacío.</p>
          <Button as={Link} to="/productos" variant="info" className="fw-semibold">Ir al catálogo</Button>
        </div>
      ) : (
        <Row className="g-4">
          <Col lg={8}>
            <Table responsive className="align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Producto</th>
                  <th scope="col">Precio</th>
                  <th scope="col" style={{ width: '120px' }}>Cantidad</th>
                  <th scope="col">Subtotal</th>
                  <th scope="col"><span className="visually-hidden">Acciones</span></th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ producto, cantidad }) => (
                  <tr key={producto.id}>
                    <td>
                      <Link to={`/productos/${producto.id}`} className="text-decoration-none fw-semibold">
                        {producto.nombre}
                      </Link>
                    </td>
                    <td>{formatearPrecio(producto.precio)}</td>
                    <td>
                      <Form.Control
                        type="number"
                        size="sm"
                        min={1}
                        max={producto.stock}
                        inputMode="numeric"
                        autoComplete="off"
                        aria-label={`Cantidad de ${producto.nombre}`}
                        value={cantidad}
                        onChange={(e) => actualizarCantidad(producto.id, Math.max(1, Number(e.target.value) || 1))}
                      />
                    </td>
                    <td className="fw-semibold">{formatearPrecio(producto.precio * cantidad)}</td>
                    <td>
                      <Button variant="outline-danger" size="sm" onClick={() => eliminarDelCarrito(producto.id)}>
                        Quitar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Button variant="outline-secondary" size="sm" onClick={vaciarCarrito}>
              Vaciar carrito
            </Button>
          </Col>

          <Col lg={4}>
            <Card className="shadow-sm" as="aside" aria-label="Resumen de la compra">
              <Card.Body>
                <Card.Title className="fw-bold">Resumen</Card.Title>
                <hr />
                <div className="d-flex justify-content-between fs-5 fw-bold mb-3">
                  <span>Total:</span>
                  <span>{formatearPrecio(total)}</span>
                </div>
                <Button variant="info" className="w-100 fw-bold" disabled={procesando} onClick={handleComprar}>
                  {procesando ? 'Procesando...' : usuario ? 'Confirmar compra' : 'Inicia sesión para comprar'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}
