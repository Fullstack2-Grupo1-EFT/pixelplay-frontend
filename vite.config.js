import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// El backend (Spring Boot) solo acepta CORS desde http://localhost:5173 y http://127.0.0.1:5173
// (pixelplay.cors.origenes). Con strictPort, si el puerto está ocupado Vite falla en vez de
// moverse al 5174, que el backend rechazaría con un error de CORS difícil de entender.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 5173,
    strictPort: true,
  },
});
