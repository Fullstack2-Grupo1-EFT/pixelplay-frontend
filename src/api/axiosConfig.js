// Instancia única de Axios para hablar con la API REST de Spring Boot.
// - Agrega "Authorization: Bearer <token>" a cada petición cuando hay sesión.
// - Si el servidor responde 401 con una sesión activa, la cierra y avisa a la aplicación.
// - Traduce los errores del backend ({ mensaje } o { detalles }) a textos para el usuario.
import axios from 'axios';

import { borrarSesion, haySesionGuardada, leerSesion } from './sesion';

// La API corre en el puerto 8081 con el prefijo /api/v1 (ver README del backend)
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8081/api/v1').replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// AuthProvider registra aquí qué hacer cuando la sesión deja de ser válida
let manejadorNoAutorizado = null;

export function setManejadorNoAutorizado(funcion) {
  manejadorNoAutorizado = funcion;
}

function cerrarSesionPorServidor() {
  borrarSesion();
  if (manejadorNoAutorizado) manejadorNoAutorizado();
}

function llevaAutorizacion(config) {
  const cabeceras = config?.headers;
  return Boolean(cabeceras?.Authorization ?? cabeceras?.get?.('Authorization'));
}

api.interceptors.request.use((config) => {
  const hayRegistro = haySesionGuardada();
  const sesion = leerSesion(); // devuelve null (y borra) si el token ya venció
  if (sesion) {
    config.headers.Authorization = `Bearer ${sesion.token}`;
  } else if (hayRegistro) {
    // Spring responde 401 incluso en rutas públicas si recibe un token vencido,
    // por eso un token vencido nunca se envía.
    cerrarSesionPorServidor();
  }
  return config;
});

api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const url = error.config?.url ?? '';
    const esLogin = url.includes('/auth/login'); // credenciales incorrectas también son 401
    if (error.response?.status === 401 && llevaAutorizacion(error.config) && !esLogin) {
      cerrarSesionPorServidor();
    }
    return Promise.reject(error);
  }
);

// Errores de validación del backend: { detalles: { campo: "mensaje" } }
export function detallesDeError(error) {
  const detalles = error?.response?.data?.detalles;
  return detalles && typeof detalles === 'object' ? detalles : {};
}

// Texto listo para mostrar al usuario
export function mensajeDeError(error, porDefecto = 'Ocurrió un error inesperado. Intenta nuevamente.') {
  if (!error) return porDefecto;

  if (error.response) {
    const { data, status } = error.response;
    const detalles = Object.values(detallesDeError(error));
    if (detalles.length > 0) return detalles.join('. ');
    if (data?.mensaje) return data.mensaje;
    if (status === 403) return 'No tienes permisos para realizar esta acción.';
    if (status === 404) return 'No se encontró lo que buscabas.';
    return porDefecto;
  }

  if (error.request || error.code === 'ERR_NETWORK') {
    return `No se pudo conectar con el servidor (${API_URL}). Verifica que la API esté en ejecución.`;
  }
  return error.message || porDefecto;
}

export default api;
