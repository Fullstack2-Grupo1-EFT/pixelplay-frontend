// Validaciones de formularios de usuario (login, registro y contacto).
// Mismas reglas que el backend (RegistroRequest.java) para que el usuario vea el error antes de enviar.
// Cada validarX devuelve un texto con el error, o '' si el valor es válido.
export const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,100}$/;
export const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const REGEX_CORREO_REGISTRO = /^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
export const REGEX_PASSWORD = /^(?=.*[A-Z])(?=.*\d).{8,72}$/;

export const MENSAJE_MIN_CONTACTO = 10;
export const MENSAJE_MAX_CONTACTO = 500;

export function validarNombre(valor) {
  const nombre = (valor ?? '').trim();
  if (!nombre) return 'El nombre es obligatorio';
  if (!REGEX_NOMBRE.test(nombre)) return 'Ingresa un nombre válido (solo letras, mínimo 3 caracteres)';
  return '';
}

// Formato general de correo (login y contacto)
export function validarCorreo(valor) {
  const correo = (valor ?? '').trim();
  if (!correo) return 'El correo es obligatorio';
  if (!REGEX_CORREO.test(correo)) return 'El correo no tiene un formato válido';
  return '';
}

// Registro: además del formato, solo se aceptan ciertos dominios
export function validarCorreoRegistro(valor) {
  const error = validarCorreo(valor);
  if (error) return error;
  if (!REGEX_CORREO_REGISTRO.test(valor.trim())) {
    return 'Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com';
  }
  return '';
}

// Registro: 8 a 72 caracteres, una mayúscula y un número
export function validarPassword(valor) {
  if (!valor) return 'La contraseña es obligatoria';
  if (!REGEX_PASSWORD.test(valor)) return 'Debe tener entre 8 y 72 caracteres, una mayúscula y un número';
  return '';
}

// Login: solo se exige que no esté vacía (no se revelan las reglas de las contraseñas)
export function validarPasswordLogin(valor) {
  return valor ? '' : 'La contraseña es obligatoria';
}

export function validarConfirmacion(password, confirmacion) {
  if (!confirmacion) return 'Repite la contraseña';
  if (password !== confirmacion) return 'Las contraseñas no coinciden';
  return '';
}

export function validarMensajeContacto(valor) {
  const mensaje = (valor ?? '').trim();
  if (!mensaje) return 'El mensaje es obligatorio';
  if (mensaje.length < MENSAJE_MIN_CONTACTO) return `El mensaje debe tener al menos ${MENSAJE_MIN_CONTACTO} caracteres`;
  if (mensaje.length > MENSAJE_MAX_CONTACTO) return `El mensaje admite hasta ${MENSAJE_MAX_CONTACTO} caracteres`;
  return '';
}

// Quita los campos sin error: queda { campo: 'mensaje' } solo con los inválidos
function soloErrores(resultados) {
  return Object.fromEntries(Object.entries(resultados).filter(([, mensaje]) => mensaje));
}

export function hayErrores(errores) {
  return Object.keys(errores).length > 0;
}

export function validarLogin({ email, password }) {
  return soloErrores({ email: validarCorreo(email), password: validarPasswordLogin(password) });
}

// Registro. La confirmación de contraseña solo se valida si el formulario la incluye.
export function validarRegistroUsuario({ nombre, email, password, confirmacion }) {
  const resultados = {
    nombre: validarNombre(nombre),
    email: validarCorreoRegistro(email),
    password: validarPassword(password),
  };
  if (confirmacion !== undefined) resultados.confirmacion = validarConfirmacion(password, confirmacion);
  return soloErrores(resultados);
}

export const validarRegistro = validarRegistroUsuario;

export function validarContacto({ nombre, email, mensaje }) {
  return soloErrores({
    nombre: validarNombre(nombre),
    email: validarCorreo(email),
    mensaje: validarMensajeContacto(mensaje),
  });
}
