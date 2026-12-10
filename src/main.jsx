import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/style.css';
// Los componentes interactivos (menú, desplegable, acordeón, carrusel) son de React-Bootstrap: no se carga el JS de Bootstrap

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
