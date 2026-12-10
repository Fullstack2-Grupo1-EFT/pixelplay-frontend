// Sesión del usuario para toda la aplicación.
// Uso:  const { usuario, esAdmin, login, logout } = useAuth();
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { login as loginRequest, registro as registroRequest } from '../api/authService';
import { setManejadorNoAutorizado } from '../api/axiosConfig';
import { borrarSesion, guardarSesion, leerSesion, msRestantes } from '../api/sesion';

export const AuthContext = createContext(null);

// setTimeout no admite más de ~24,8 días
const MAX_TIMEOUT_MS = 2_147_483_647;

export function AuthProvider({ children }) {
  // Se restaura de forma síncrona desde sessionStorage: al recargar no hay parpadeo de "sin sesión"
  const [sesion, setSesion] = useState(() => leerSesion());

  const cerrarSesion = useCallback(() => {
    borrarSesion();
    setSesion(null);
  }, []);

  // Si el backend responde 401 con una sesión activa, axiosConfig llama a esta función
  useEffect(() => {
    setManejadorNoAutorizado(() => setSesion(null));
    return () => setManejadorNoAutorizado(null);
  }, []);

  // Cierra la sesión automáticamente cuando vence el token (8 horas)
  const token = sesion?.token;
  useEffect(() => {
    if (!token) return undefined;
    const temporizador = setTimeout(cerrarSesion, Math.min(msRestantes(token), MAX_TIMEOUT_MS));
    return () => clearTimeout(temporizador);
  }, [token, cerrarSesion]);

  // login({ email, password }) o login(email, password).
  // Devuelve el usuario autenticado; si las credenciales son incorrectas lanza el error de Axios.
  const iniciarSesion = useCallback(async (emailOCredenciales, clave) => {
    const { email, password } =
      emailOCredenciales !== null && typeof emailOCredenciales === 'object'
        ? emailOCredenciales
        : { email: emailOCredenciales, password: clave };
    const datos = await loginRequest(email, password);
    const nueva = { token: datos.token, usuario: datos.usuario };
    guardarSesion(nueva);
    setSesion(nueva);
    return datos.usuario;
  }, []);

  // Crea la cuenta (rol CLIENTE) pero no inicia sesión: el usuario entra después por /login
  const registrar = useCallback((datos) => registroRequest(datos), []);

  const value = useMemo(() => {
    const usuario = sesion?.usuario ?? null;
    return {
      usuario,
      token: sesion?.token ?? null,
      estaAutenticado: Boolean(usuario),
      esAdmin: usuario?.rol === 'ADMIN',
      // tieneRol('ADMIN') o tieneRol('ADMIN', 'CLIENTE')
      tieneRol: (...roles) => Boolean(usuario) && roles.includes(usuario.rol),
      login: iniciarSesion,
      logout: cerrarSesion,
      registrar,
      // La sesión se restaura de forma síncrona, así que nunca queda "cargando"
      cargando: false,
      iniciarSesion,
      cerrarSesion,
    };
  }, [sesion, iniciarSesion, registrar, cerrarSesion]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return contexto;
}
