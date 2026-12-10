import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div>
          <span className="fw-bold text-info">Pixel &amp; Play</span> — Tu tienda gamer &amp; tech.
          <div className="small text-secondary">
            Proyecto Fullstack II (DSY1104) &copy; {new Date().getFullYear()}
          </div>
        </div>
        <div className="d-flex gap-3 small">
          <Link to="/" className="text-light text-decoration-none">Inicio</Link>
          <Link to="/productos" className="text-light text-decoration-none">Productos</Link>
          <Link to="/contacto" className="text-light text-decoration-none">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}