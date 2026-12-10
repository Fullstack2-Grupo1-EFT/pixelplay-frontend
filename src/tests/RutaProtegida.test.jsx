// Pruebas del componente RutaProtegida 
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import RutaProtegida from '../components/RutaProtegida';
import { AuthProvider } from '../context/AuthContext';
import { guardarSesion } from '../api/sesion';

// Token falso que vence en el futuro (la app solo revisa su fecha "exp")
const token = `x.${btoa(JSON.stringify({ exp: 9999999999 }))}.y`;

function iniciarSesionComo(rol) {
  guardarSesion({ token, usuario: { id: 1, nombre: 'Ana', rol } });
}

// Intenta entrar a /privada y muestra a qué página terminó llegando
function visitarPrivada(rolRequerido) {
  render(
    <MemoryRouter initialEntries={['/privada']}>
      <AuthProvider>
        <Routes>
          <Route
            path="/privada"
            element={<RutaProtegida rolRequerido={rolRequerido}><p>Contenido privado</p></RutaProtegida>}
          />
          <Route path="/login" element={<p>Página de login</p>} />
          <Route path="/" element={<p>Página de inicio</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('RutaProtegida', () => {
  test('sin sesión redirige al login', () => {
    visitarPrivada();
    expect(screen.getByText('Página de login')).toBeInTheDocument();
  });

  test('con sesión muestra la página privada', () => {
    iniciarSesionComo('CLIENTE');
    visitarPrivada();
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  test('un CLIENTE no puede entrar a una ruta de ADMIN', () => {
    iniciarSesionComo('CLIENTE');
    visitarPrivada('ADMIN');
    expect(screen.getByText('Página de inicio')).toBeInTheDocument();
  });

  test('un ADMIN sí puede entrar a una ruta de ADMIN', () => {
    iniciarSesionComo('ADMIN');
    visitarPrivada('ADMIN');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });
});