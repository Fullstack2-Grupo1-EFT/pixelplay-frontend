import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/style.css';
// JavaScript de Bootstrap: lo necesitan el menú desplegable, el botón hamburguesa y el acordeón (data-bs-toggle)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
