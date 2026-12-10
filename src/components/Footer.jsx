import { Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div className="text-center text-md-start">
          <span className="fw-bold text-info">Pixel &amp; Play</span> — Juegos de mesa y accesorios de escritorio.
          <div className="small text-secondary">
            Proyecto Fullstack II (DSY1104) &copy; {new Date().getFullYear()}
          </div>
        </div>
        <Nav as="nav" aria-label="Enlaces del pie de página" className="small">
          <Nav.Link as={Link} to="/" className="text-light">Inicio</Nav.Link>
          <Nav.Link as={Link} to="/productos" className="text-light">Productos</Nav.Link>
          <Nav.Link as={Link} to="/contacto" className="text-light">Contacto</Nav.Link>
        </Nav>
      </Container>
    </footer>
  );
}
