import '@testing-library/jest-dom';

// react-router v7 usa TextEncoder/TextDecoder y jsdom no los trae
import { TextDecoder, TextEncoder } from 'node:util';

Object.assign(globalThis, { TextEncoder, TextDecoder });

// Cada prueba parte sin sesión ni carrito guardados en el navegador simulado
afterEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

// jsdom no implementa window.scrollTo (App lo llama al cambiar de ruta)
window.scrollTo = jest.fn();
