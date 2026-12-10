# Pixel & Play — Frontend (React + Vite)

Tienda web de juegos de mesa y accesorios de escritorio. Consume la API REST del repositorio
[`pixelplay-backend`](https://github.com/Fullstack2-Grupo1-EFT/pixelplay-backend) (Spring Boot + SQLite + JWT).
Proyecto de DSY1104 Desarrollo Fullstack II (Duoc UC) — Examen Final Transversal.

**Grupo 1:** Francisco Figueroa, Jose Salas, Santiago Vega y Benjamin Jorquera.

## Tecnologías

| Uso | Herramienta |
|---|---|
| Framework | React 19 + Vite 7 |
| Navegación | React Router 7 |
| Diseño responsivo | Bootstrap 5 + React-Bootstrap |
| Peticiones HTTP | Axios |
| Estado | `useState`, `useEffect` y Context API (sesión y carrito) |
| Pruebas unitarias | Jest 29 + React Testing Library (entorno jsdom) |

## Requisitos

- Node.js 20.19 o superior (o 22.12+) y npm 10 o superior.
- El backend corriendo en `http://localhost:8081` (ver el README del repositorio `pixelplay-backend`).

## Puesta en marcha

```bash
git clone https://github.com/Fullstack2-Grupo1-EFT/pixelplay-frontend.git
cd pixelplay-frontend
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`. Ese puerto es fijo: el backend solo permite CORS desde él,
así que si está ocupado Vite se detiene en lugar de cambiar de puerto.

Para usar la API en otra dirección, copiar `.env.example` como `.env` y cambiar `VITE_API_URL`
(debe incluir `/api/v1`).

### Cuenta de administrador

El backend crea un ADMIN la primera vez que arranca (`admin@duoc.cl`). Su contraseña se fija con la variable de
entorno `PIXELPLAY_ADMIN_PASSWORD` al iniciar el backend; si no se define, el backend genera una y la muestra una
sola vez en su consola. Los clientes se crean desde la página `/registro` (solo correos `@duoc.cl`,
`@profesor.duoc.cl` o `@gmail.com`; contraseña de 8 o más caracteres con una mayúscula y un número).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Versión de producción en `dist/` |
| `npm run preview` | Sirve `dist/` en el puerto 5173 |
| `npm test` | Ejecuta las pruebas unitarias con Jest |
| `npm run test:watch` | Pruebas que se repiten al guardar |
| `npm run test:coverage` | Pruebas con reporte de cobertura en `coverage/` |

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Inicio con productos destacados | Público |
| `/productos` | Catálogo con filtro por categoría | Público |
| `/productos/:id` | Detalle del producto | Público |
| `/carrito` | Carrito y compra | Público (comprar exige sesión) |
| `/contacto` | Formulario de contacto | Público |
| `/login`, `/registro` | Inicio de sesión y registro | Público |
| `/perfil` | Datos del usuario e historial de compras | Con sesión |
| `/admin/productos` | CRUD de productos | Solo ADMIN |
| `/admin/categorias` | CRUD de categorías | Solo ADMIN |
| `/admin/usuarios` | Administración de cuentas | Solo ADMIN |

## Cómo se conecta con el backend

- Todas las peticiones salen de una instancia de Axios (`src/api/axiosConfig.js`) con la URL base de la API.
- Al iniciar sesión, el backend devuelve un JWT. Se guarda en `sessionStorage` (se borra al cerrar la pestaña)
  y un interceptor lo envía en cada petición como `Authorization: Bearer <token>`.
- Si el token venció, nunca se envía: Spring rechazaría con 401 incluso las rutas públicas. Si el backend responde
  401 con una sesión activa, la sesión se cierra y las rutas privadas redirigen a `/login`.
- `RutaProtegida` bloquea en el navegador las vistas privadas (sin sesión → `/login`; rol incorrecto → `/`).
  La seguridad real la aplica el backend: sin el rol necesario responde 403 aunque se llame a la API directamente.
- Los errores del backend (`mensaje` o `detalles`) se convierten en textos para el usuario con `mensajeDeError`.
- El precio y el total de una compra los calcula siempre el backend; el navegador solo envía producto y cantidad.

## Estructura

```
src/
├── api/          Axios y servicios: axiosConfig, sesion (token), authService, entidadService (CRUD)
├── context/      AuthContext (sesión y roles) y CartContext (carrito)
├── utils/        Lógica pura: carrito, formato, validacionesUsuario, validacionesProducto
├── components/   Componentes reutilizables (Navbar, Footer, tarjetas, formularios, RutaProtegida)
├── pages/        Una vista por ruta (admin/ para el panel de administración)
├── tests/        Pruebas unitarias con Jest
├── assets/       style.css (tema sobre Bootstrap)
├── App.jsx       Proveedores, estructura de la página y tabla de rutas
└── main.jsx      Punto de entrada
public/assets/    Imágenes y video de los productos (el backend los referencia como /assets/...)
docs/             Contrato entre capas (qué exporta cada módulo)
```

## Pruebas unitarias

```bash
npm test
```

Las pruebas no necesitan el backend: se reemplazan las llamadas de Axios por datos simulados.
Los archivos van en `src/tests/` con el sufijo `.test.js` o `.test.jsx`.

## Entrega

Comprimir el proyecto **sin** `node_modules` ni `dist`, y sin archivos `.env`.
