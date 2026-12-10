import { Badge, Button, Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// Navbar de React-Bootstrap: en pantallas menores a "lg" se colapsa en el botón hamburguesa
export default function NavbarApp() {
  const { usuario, esAdmin, logout } = useAuth();
  const { totalUnidades } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" collapseOnSelect className="shadow-sm" as="header">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-info">
          Pixel &amp; Play
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarPixelPlay" aria-label="Alternar navegación" />

        <Navbar.Collapse id="navbarPixelPlay">
          <Nav as="nav" className="me-auto" aria-label="Navegación principal">
            <Nav.Link as={NavLink} to="/" end eventKey="inicio">Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/productos" eventKey="productos">Catálogo</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto" eventKey="contacto">Contacto</Nav.Link>

            {esAdmin && (
              <NavDropdown title={<span className="text-warning">Administración</span>} id="menuAdmin">
                <NavDropdown.Item as={Link} to="/admin/productos" eventKey="admin-productos">Productos</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/categorias" eventKey="admin-categorias">Categorías</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/usuarios" eventKey="admin-usuarios">Usuarios</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>

          <div className="d-flex flex-wrap align-items-center gap-2 py-2 py-lg-0">
            <Button as={Link} to="/carrito" variant="outline-info">
              Carrito
              {totalUnidades > 0 && (
                <Badge bg="danger" className="ms-2" aria-label={`${totalUnidades} unidades en el carrito`}>
                  {totalUnidades}
                </Badge>
              )}
            </Button>

            {usuario ? (
              <>
                <Button as={Link} to="/perfil" variant="outline-light">
                  {usuario.nombre}
                </Button>
                <Button variant="danger" size="sm" onClick={handleLogout}>
                  Salir
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-light">Ingresar</Button>
                <Button as={Link} to="/registro" variant="info">Registrarse</Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
