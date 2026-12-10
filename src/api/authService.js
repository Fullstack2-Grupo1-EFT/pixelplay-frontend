// Autenticación: /auth/login, /auth/registro y /auth/yo
import api from './axiosConfig';

// -> { token, expiraEnSegundos, usuario: { id, nombre, email, rol } }
export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email: email.trim(), password });
  return data;
}

// Crea una cuenta con rol CLIENTE -> { id, nombre, email, rol }
export async function registro({ nombre, email, password }) {
  const { data } = await api.post('/auth/registro', {
    nombre: nombre.trim(),
    // El backend valida el dominio en minúsculas y las guarda así
    email: email.trim().toLowerCase(),
    password,
  });
  return data;
}

export const registrarUsuario = registro;

// Usuario del token vigente (el backend lo valida)
export async function obtenerYo() {
  const { data } = await api.get('/auth/yo');
  return data;
}
