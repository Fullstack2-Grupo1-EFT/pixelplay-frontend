import { useEffect, useState } from 'react';
import { Accordion, Alert, Badge, Card, Container, ListGroup, Spinner } from 'react-bootstrap';

import { mensajeDeError } from '../api/axiosConfig';
import { obtenerMisCompras } from '../api/entidadService';
import AlertaError from '../components/AlertaError';
import { useAuth } from '../context/AuthContext';
import { etiquetaRol, formatearFecha, formatearPrecio } from '../utils/formato';

export default function PerfilPage() {
  const { usuario } = useAuth();
  const [compras, setCompras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarCompras = async () => {
      try {
        setCompras(await obtenerMisCompras());
      } catch (err) {
        setError(err.response?.data ?? mensajeDeError(err, 'No se pudo cargar tu historial de compras.'));
      } finally {
        setCargando(false);
      }
    };
    cargarCompras();
  }, []);

  return (
    <Container className="py-4">
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <h1 className="h4 fw-bold mb-2">Mi perfil</h1>
          <p className="mb-1"><strong>Nombre:</strong> {usuario?.nombre}</p>
          <p className="mb-1"><strong>Correo:</strong> {usuario?.email}</p>
          <p className="mb-0">
            <strong>Rol:</strong> <Badge bg="info" text="dark">{etiquetaRol(usuario?.rol)}</Badge>
          </p>
        </Card.Body>
      </Card>

      <h2 className="h5 fw-bold mb-3">Mis compras (boletas)</h2>
      <AlertaError error={error} onClose={() => setError(null)} />

      {cargando ? (
        <Spinner animation="border" role="status" variant="info">
          <span className="visually-hidden">Cargando historial...</span>
        </Spinner>
      ) : compras.length === 0 ? (
        <Alert variant="secondary">Aún no has realizado compras.</Alert>
      ) : (
        <Accordion>
          {compras.map((compra) => (
            <Accordion.Item eventKey={String(compra.id)} key={compra.id}>
              <Accordion.Header>
                <div className="d-flex flex-wrap justify-content-between w-100 pe-3 gap-2">
                  <span>Boleta #{compra.id} · {formatearFecha(compra.fecha)}</span>
                  <span className="fw-bold text-primary">{formatearPrecio(compra.total)}</span>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <ListGroup variant="flush">
                  {compra.items?.map((item) => (
                    <ListGroup.Item key={item.id ?? item.productoId} className="d-flex justify-content-between">
                      <span>{item.nombre} (x{item.cantidad})</span>
                      <span>{formatearPrecio(item.subtotal)}</span>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      )}
    </Container>
  );
}
