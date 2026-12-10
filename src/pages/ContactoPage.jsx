import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';

import { MENSAJE_MAX_CONTACTO, validarContacto } from '../utils/validacionesUsuario';

const VACIO = { nombre: '', email: '', mensaje: '' };

// Formulario de contacto validado en el navegador (no se envía al backend)
export default function ContactoPage() {
  const [form, setForm] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((actual) => ({ ...actual, [name]: value }));
    if (errores[name]) setErrores((actuales) => ({ ...actuales, [name]: undefined }));
    setEnviado(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validacion = validarContacto(form);
    setErrores(validacion);
    if (Object.keys(validacion).length > 0) return;
    setEnviado(true);
    setForm(VACIO);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="h3 fw-bold mb-3">Contacto</h1>
          <p className="text-muted">¿Tienes dudas sobre un producto o tu pedido? Escríbenos.</p>

          {enviado && <Alert variant="success">¡Mensaje enviado! Te responderemos a la brevedad.</Alert>}

          <Card className="p-4 shadow-sm">
            <Form onSubmit={handleSubmit} noValidate>
              <Form.Group className="mb-3" controlId="contactoNombre">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Ej.: Ana Rojas"
                  value={form.nombre}
                  onChange={handleChange}
                  isInvalid={Boolean(errores.nombre)}
                  required
                />
                <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="contactoEmail">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  isInvalid={Boolean(errores.email)}
                  required
                />
                <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="contactoMensaje">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="mensaje"
                  maxLength={MENSAJE_MAX_CONTACTO}
                  placeholder="Escribe tu consulta (mínimo 10 caracteres)"
                  value={form.mensaje}
                  onChange={handleChange}
                  isInvalid={Boolean(errores.mensaje)}
                  required
                />
                <Form.Text muted>{form.mensaje.length}/{MENSAJE_MAX_CONTACTO} caracteres</Form.Text>
                <Form.Control.Feedback type="invalid">{errores.mensaje}</Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" variant="info" className="fw-semibold">Enviar mensaje</Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
