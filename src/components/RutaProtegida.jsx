import { Navigate, useLocation } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

// Sin sesión → /login (recordando la ruta pedida); con sesión pero sin el rol → inicio
export default function RutaProtegida({ children, rolRequerido }) {
  const { usuario } = useAuth();
  const location = useLocation();

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  }

  if (rolRequerido && usuario.rol !== rolRequerido) {
    return <Navigate to="/" replace />;
  }

  return children;
}
