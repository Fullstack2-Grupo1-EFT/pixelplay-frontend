import { useEffect, useState } from 'react';
import { Alert, Badge, Breadcrumb, Button, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';

import { mensajeDeError } from '../api/axiosConfig';
import { obtenerProductoPorId } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import CarruselProducto from '../components/CarruselProducto';
import { useCart } from '../context/CartContext';
import { estadoStock, formatearPrecio } from '../utils/formato';

export default function ProductoDetallePage() {
  const { id } = useParams();
  const { agregarAlCarrito, cantidadDe } = useCart();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      setCargando(true);
      setError(null);
      try {
        setProducto(await obtenerProductoPorId(id));
        setCantidad(1);
      } catch (err) {
        setError(err.response?.data ?? mensajeDeError(err, 'No se encontró el producto.'));
      } finally {
        setCargando(false);
      }
    };
    cargarDetalle();
  }, [id]);

  useEffect(() => {
    if (!agregado) return undefined;
    const temporizador = setTimeout(() => setAgregado(false), 2000);
    return () => clearTimeout(temporizador);
  }, [agregado]);

  if (cargando) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" variant="info">
          <span className="visually-hidden">Cargando producto...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !producto) {
    return (
      <Container className="py-4">
        <AlertaError error={error || 'No se encontró el producto.'} />
        <Button as={Link} to="/productos" variant="secondary">Volver al catálogo</Button>
      </Container>
    );
  }

  // Lo que se puede agregar descuenta lo que ya está en el carrito
  const disponible = Math.max(0, producto.stock - cantidadDe(producto.id));
  const stock = estadoStock(producto.stock);

  const handleAgregar = () => {
    agregarAlCarrito(producto, cantidad);
    setCantidad(1);
    setAgregado(true);
  };

  return (
    <Container className="py-4">
      <Breadcrumb className="mb-3">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>Inicio</Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/productos' }}>Catálogo</Breadcrumb.Item>
        <Breadcrumb.Item active>{producto.nombre}</Breadcrumb.Item>
      </Breadcrumb>

      <Row className="g-4">
        <Col md={6}>
          <CarruselProducto imagenes={producto.imagenes} video={producto.video} nombre={producto.nombre} />
        </Col>

        <Col md={6} as="article">
          {producto.categoria && <Badge bg="secondary" className="mb-2">{producto.categoria.nombre}</Badge>}
          <h1 className="h2 fw-bold">{producto.nombre}</h1>
          <p className="fs-3 fw-bold text-primary my-3">{formatearPrecio(producto.precio)}</p>
          <p className="text-muted">{producto.descripcion}</p>

          <p>
            <Badge bg={stock.variante} text={stock.variante === 'warning' ? 'dark' : undefined}>{stock.texto}</Badge>
            <span className="ms-2 small text-muted">{producto.stock} unidades</span>
          </p>

          {disponible > 0 ? (
            <Form
              className="d-flex flex-wrap align-items-end gap-3 my-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleAgregar();
              }}
            >
              <Form.Group controlId="cantidadInput">
                <Form.Label className="fw-semibold">Cantidad</Form.Label>
                <Form.Control
                  type="number"
                  style={{ width: '100px' }}
                  min={1}
                  max={disponible}
                  inputMode="numeric"
                  autoComplete="off"
                  value={cantidad}
                  onChange={(e) => setCantidad(Math.max(1, Math.min(disponible, Number(e.target.value) || 1)))}
                />
              </Form.Group>
              <Button type="submit" variant="info" className="fw-semibold px-4">
                Agregar al carrito
              </Button>
            </Form>
          ) : (
            <Alert variant="warning">
              {producto.stock > 0 ? 'Ya tienes en el carrito todo el stock disponible.' : 'Producto sin stock.'}
            </Alert>
          )}

          {agregado && <Alert variant="success" className="py-2">Producto agregado al carrito.</Alert>}
        </Col>
      </Row>
    </Container>
  );
}
