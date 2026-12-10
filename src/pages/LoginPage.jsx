import { useState } from 'react';
import { Button, Card, Container, Form } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { mensajeDeError } from '../api/axiosConfig';
import AlertaError from '../components/AlertaError';
import { useAuth } from '../context/AuthContext';
import { validarLogin } from '../utils/validacionesUsuario';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Si llegó desde una ruta protegida, vuelve a ella después de iniciar sesión
  const destino = location.state?.desde || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((actual) => ({ ...actual, [name]: value }));
    if (errores[name]) setErrores((actuales) => ({ ...actuales, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const validacion = validarLogin(form);
    setErrores(validacion);
    if (Object.keys(validacion).length > 0) return;

    setCargando(true);
    try {
      await login(form);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.response?.data ?? mensajeDeError(err, 'No se pudo iniciar sesión.'));
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container className="py-5">
      <Card className="shadow-sm mx-auto" style={{ maxWidth: '420px' }}>
        <Card.Body className="p-4">
          <h1 className="h4 fw-bold text-center mb-3">Iniciar sesión</h1>
          <AlertaError error={error} onClose={() => setError(null)} />

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                name="email"
                type="email"
                autoComplete="email"
                placeholder="usuario@duoc.cl"
                value={form.email}
                onChange={handleChange}
                isInvalid={Boolean(errores.email)}
                autoFocus
                required
              />
              <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="loginPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Tu contraseña"
                value={form.password}
                onChange={handleChange}
                isInvalid={Boolean(errores.password)}
                required
              />
              <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="info" className="w-100 fw-semibold" disabled={cargando}>
              {cargando ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </Form>

          <p className="text-center small mt-3 mb-0">
            ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
