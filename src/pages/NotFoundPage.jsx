import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Container className="py-5 text-center">
      <h1 className="display-1 fw-bold text-info">404</h1>
      <h2 className="h4 mb-3">Página no encontrada</h2>
      <p className="text-muted mb-4">La ruta que buscas no existe o fue movida.</p>
      <Button as={Link} to="/" variant="info" className="fw-semibold">Volver al inicio</Button>
    </Container>
  );
}
