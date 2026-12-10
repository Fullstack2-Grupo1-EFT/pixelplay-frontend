import { useState } from 'react';
import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

import { mensajeDeError } from '../api/axiosConfig';
import { registrarUsuario } from '../api/authService';
import AlertaError from '../components/AlertaError';
import { validarRegistroUsuario } from '../utils/validacionesUsuario';

const VACIO = { nombre: '', email: '', password: '', confirmacion: '' };

export default function RegistroPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(VACIO);
  const [erroresCampo, setErroresCampo] = useState({});
  const [errorApi, setErrorApi] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [creado, setCreado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((actual) => ({ ...actual, [name]: value }));
    if (erroresCampo[name]) setErroresCampo((actuales) => ({ ...actuales, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorApi(null);

    // Mismas reglas que el backend: el usuario ve el error antes de enviar
    const validacion = validarRegistroUsuario(form);
    setErroresCampo(validacion);
    if (Object.keys(validacion).length > 0) return;

    setCargando(true);
    try {
      await registrarUsuario({ nombre: form.nombre, email: form.email, password: form.password });
      setCreado(true);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setErrorApi(err.response?.data ?? mensajeDeError(err, 'No se pudo completar el registro.'));
    } finally {
      setCargando(false);
    }
  };

  const campo = (nombre) => ({
    name: nombre,
    value: form[nombre],
    onChange: handleChange,
    isInvalid: Boolean(erroresCampo[nombre]),
    required: true,
  });

  return (
    <Container className="py-5">
      <Card className="shadow-sm mx-auto" style={{ maxWidth: '460px' }}>
        <Card.Body className="p-4">
          <h1 className="h4 fw-bold text-center mb-3">Crear cuenta</h1>
          <AlertaError error={errorApi} onClose={() => setErrorApi(null)} />
          {creado && <Alert variant="success">Cuenta creada. Te llevamos a iniciar sesión...</Alert>}

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3" controlId="regNombre">
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control type="text" autoComplete="name" placeholder="Ej.: Ana Rojas" {...campo('nombre')} />
              <Form.Control.Feedback type="invalid">{erroresCampo.nombre}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="regEmail">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                autoComplete="email"
                placeholder="usuario@duoc.cl o @gmail.com"
                {...campo('email')}
              />
              <Form.Control.Feedback type="invalid">{erroresCampo.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="regPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                aria-describedby="ayudaPassword"
                {...campo('password')}
              />
              <Form.Text id="ayudaPassword" muted>Mínimo 8 caracteres, una mayúscula y un número.</Form.Text>
              <Form.Control.Feedback type="invalid">{erroresCampo.password}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="regConfirmacion">
              <Form.Label>Repetir contraseña</Form.Label>
              <Form.Control
                type="password"
                autoComplete="new-password"
                placeholder="Repite la contraseña"
                {...campo('confirmacion')}
              />
              <Form.Control.Feedback type="invalid">{erroresCampo.confirmacion}</Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="info" className="w-100 fw-semibold" disabled={cargando || creado}>
              {cargando ? 'Registrando...' : 'Registrarse'}
            </Button>
          </Form>

          <p className="text-center small mt-3 mb-0">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
