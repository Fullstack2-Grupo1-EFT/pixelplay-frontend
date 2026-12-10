// Sesión del usuario en el navegador: token JWT + datos públicos del usuario.
// Se guarda en sessionStorage: se borra al cerrar la pestaña y no se comparte entre pestañas.
// El token nunca se guarda en localStorage ni en cookies.
const CLAVE = 'pixelplay.sesion';

// Lee el payload (claims) del JWT sin verificar la firma: la firma solo la puede validar el
// backend; aquí solo se usa para saber cuándo vence el token.
export function decodificarJwt(token) {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

// El claim "exp" viene en segundos desde 1970
export function tokenVigente(token, ahora = Date.now()) {
  const claims = decodificarJwt(token);
  return Boolean(claims) && typeof claims.exp === 'number' && claims.exp * 1000 > ahora;
}

// Milisegundos que le quedan al token (0 si ya venció o no es válido)
export function msRestantes(token, ahora = Date.now()) {
  const claims = decodificarJwt(token);
  if (!claims || typeof claims.exp !== 'number') return 0;
  return Math.max(0, claims.exp * 1000 - ahora);
}

export function haySesionGuardada() {
  return sessionStorage.getItem(CLAVE) !== null;
}

// Devuelve { token, usuario } o null. Si lo guardado está dañado o el token venció, lo borra.
export function leerSesion() {
  try {
    const crudo = sessionStorage.getItem(CLAVE);
    if (!crudo) return null;
    const { token, usuario } = JSON.parse(crudo);
    if (!token || !usuario || !tokenVigente(token)) {
      borrarSesion();
      return null;
    }
    return { token, usuario };
  } catch {
    borrarSesion();
    return null;
  }
}

export function guardarSesion({ token, usuario }) {
  sessionStorage.setItem(CLAVE, JSON.stringify({ token, usuario }));
}

export function borrarSesion() {
  sessionStorage.removeItem(CLAVE);
}
