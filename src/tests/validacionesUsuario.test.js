// Pruebas de las validaciones de formularios de usuario
import {
  validarNombre,
  validarCorreoRegistro,
  validarPassword,
  validarConfirmacion,
  validarLogin,
} from '../utils/validacionesUsuario';

describe('Validaciones de usuario', () => {
  test('acepta un nombre válido', () => {
    expect(validarNombre('Ana Rojas')).toBe('');
  });

  test('rechaza un nombre vacío', () => {
    expect(validarNombre('')).toBe('El nombre es obligatorio');
  });

  test('en el registro solo acepta correos duoc o gmail', () => {
    expect(validarCorreoRegistro('ana@duoc.cl')).toBe('');
    expect(validarCorreoRegistro('ana@hotmail.com')).not.toBe('');
  });

  test('la contraseña exige mayúscula y número', () => {
    expect(validarPassword('Clave123')).toBe('');
    expect(validarPassword('clave')).not.toBe('');
  });

  test('detecta contraseñas que no coinciden', () => {
    expect(validarConfirmacion('Clave123', 'Otra123')).toBe('Las contraseñas no coinciden');
  });

  test('el login vacío devuelve error en ambos campos', () => {
    const errores = validarLogin({ email: '', password: '' });
    expect(Object.keys(errores)).toEqual(['email', 'password']);
  });
});