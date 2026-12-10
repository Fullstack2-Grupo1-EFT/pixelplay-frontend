import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function NavbarApp() {
  const { usuario, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const totalItems = items.reduce((acc, item) => acc + item.cantidad, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-info" to="/">
          Pixel &amp; Play
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarPixelPlay"
          aria-controls="navbarPixelPlay"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarPixelPlay">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/productos">Catálogo</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">Contacto</NavLink>
            </li>

            {usuario?.rol === 'ADMIN' && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-warning"
                  href="#admin"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Administración
                </a>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/admin/productos">Productos</Link></li>
                  <li><Link className="dropdown-item" to="/admin/categorias">Categorías</Link></li>
                  <li><Link className="dropdown-item" to="/admin/usuarios">Usuarios</Link></li>
                </ul>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            <Link to="/carrito" className="btn btn-outline-info position-relative">
              Carrito
              {totalItems > 0 && (
                <span className="badge bg-danger ms-2">{totalItems}</span>
              )}
            </Link>

            {usuario ? (
              <>
                <Link to="/perfil" className="btn btn-outline-light">
                  {usuario.nombre}
                </Link>
                <button onClick={handleLogout} className="btn btn-danger btn-sm">
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light">Ingresar</Link>
                <Link to="/registro" className="btn btn-info">Registrarse</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}