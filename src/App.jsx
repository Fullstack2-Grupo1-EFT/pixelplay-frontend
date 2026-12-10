// Raíz de la aplicación: proveedores de estado, estructura de la página y tabla de rutas.
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import Footer from './components/Footer';
import NavbarApp from './components/NavbarApp';
import RutaProtegida from './components/RutaProtegida';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AdminCategoriasPage from './pages/admin/AdminCategoriasPage';
import AdminProductosPage from './pages/admin/AdminProductosPage';
import AdminUsuariosPage from './pages/admin/AdminUsuariosPage';
import CarritoPage from './pages/CarritoPage';
import ContactoPage from './pages/ContactoPage';
import InicioPage from './pages/InicioPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import PerfilPage from './pages/PerfilPage';
import ProductoDetallePage from './pages/ProductoDetallePage';
import ProductosPage from './pages/ProductosPage';
import RegistroPage from './pages/RegistroPage';

// Al cambiar de ruta vuelve al inicio de la página
function ScrollAlInicio() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Rutas, para usarlas también en pruebas con <MemoryRouter>
export function RutasApp() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<InicioPage />} />
      <Route path="/productos" element={<ProductosPage />} />
      <Route path="/productos/:id" element={<ProductoDetallePage />} />
      <Route path="/carrito" element={<CarritoPage />} />
      <Route path="/contacto" element={<ContactoPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegistroPage />} />

      {/* Privada: cualquier usuario con sesión */}
      <Route
        path="/perfil"
        element={
          <RutaProtegida>
            <PerfilPage />
          </RutaProtegida>
        }
      />

      {/* Privadas: solo rol ADMIN */}
      <Route path="/admin" element={<Navigate to="/admin/productos" replace />} />
      <Route
        path="/admin/productos"
        element={
          <RutaProtegida rolRequerido="ADMIN">
            <AdminProductosPage />
          </RutaProtegida>
        }
      />
      <Route
        path="/admin/categorias"
        element={
          <RutaProtegida rolRequerido="ADMIN">
            <AdminCategoriasPage />
          </RutaProtegida>
        }
      />
      <Route
        path="/admin/usuarios"
        element={
          <RutaProtegida rolRequerido="ADMIN">
            <AdminUsuariosPage />
          </RutaProtegida>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <ScrollAlInicio />
          <div className="d-flex flex-column min-vh-100">
            <NavbarApp />
            <main className="flex-grow-1">
              <RutasApp />
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
