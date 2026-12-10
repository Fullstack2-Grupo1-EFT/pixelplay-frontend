import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';

import { validarProducto } from '../utils/validacionesProducto';

const VACIO = {
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
  categoriaId: '',
  destacado: false,
  imagenesTexto: '',
  video: '',
};

// Formulario controlado para crear o editar un producto (panel de administración)
export default function ProductoForm({
  productoInicial = null,
  categorias = [],
  onSubmit,
  onCancelar,
  guardando = false,
}) {
  const [form, setForm] = useState(VACIO);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (productoInicial) {
      setForm({
        nombre: productoInicial.nombre || '',
        descripcion: productoInicial.descripcion || '',
        precio: productoInicial.precio ?? '',
        stock: productoInicial.stock ?? '',
        categoriaId: productoInicial.categoria?.id ?? '',
        destacado: Boolean(productoInicial.destacado),
        imagenesTexto: (productoInicial.imagenes || []).join('\n'),
        video: productoInicial.video || '',
      });
    } else {
      setForm({ ...VACIO, categoriaId: categorias[0]?.id ?? '' });
    }
    setErrores({});
  }, [productoInicial, categorias]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((actual) => ({ ...actual, [name]: type === 'checkbox' ? checked : value }));
    // El error del campo desaparece apenas se corrige
    if (errores[name] || (name === 'categoriaId' && errores.categoria)) {
      setErrores((actuales) => ({ ...actuales, [name === 'categoriaId' ? 'categoria' : name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const imagenes = form.imagenesTexto
      .split('\n')
      .map((ruta) => ruta.trim())
      .filter(Boolean);

    // Se valida con los valores tal como se escribieron (texto) para detectar decimales o vacíos
    const validacion = validarProducto({
      nombre: form.nombre,
      descripcion: form.descripcion,
      precio: form.precio,
      stock: form.stock,
      categoriaId: form.categoriaId,
      video: form.video,
    });
    const rutaInvalida = imagenes.find((ruta) => !/^(\/|https?:\/\/)\S+$/i.test(ruta));
    if (rutaInvalida) validacion.imagenes = `Ruta inválida: "${rutaInvalida}" (debe empezar con "/" o "http")`;

    if (Object.keys(validacion).length > 0) {
      setErrores(validacion);
      return;
    }

    setErrores({});
    onSubmit({
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      destacado: form.destacado,
      categoria: { id: Number(form.categoriaId) },
      imagenes,
      video: form.video.trim() || null,
    });
  };

  return (
    <Card className="p-4 shadow-sm mb-4">
      <Form onSubmit={handleSubmit} noValidate autoComplete="off">
        <h2 className="h5 fw-bold mb-3">
          {productoInicial ? `Editar producto #${productoInicial.id}` : 'Nuevo producto'}
        </h2>

        <Row className="g-3">
          <Form.Group as={Col} md={6} controlId="prodNombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              name="nombre"
              type="text"
              placeholder="Ej.: Playmat XL"
              maxLength={120}
              autoComplete="off"
              value={form.nombre}
              onChange={handleChange}
              isInvalid={Boolean(errores.nombre)}
              required
            />
            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md={6} controlId="prodCategoria">
            <Form.Label>Categoría</Form.Label>
            <Form.Select
              name="categoriaId"
              value={form.categoriaId}
              onChange={handleChange}
              isInvalid={Boolean(errores.categoria)}
              required
            >
              <option value="">Seleccione una categoría</option>
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} sm={6} md={4} controlId="prodPrecio">
            <Form.Label>Precio (CLP)</Form.Label>
            <Form.Control
              name="precio"
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              placeholder="Ej.: 12990"
              autoComplete="off"
              value={form.precio}
              onChange={handleChange}
              isInvalid={Boolean(errores.precio)}
              required
            />
            <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} sm={6} md={4} controlId="prodStock">
            <Form.Label>Stock</Form.Label>
            <Form.Control
              name="stock"
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
              placeholder="Ej.: 20"
              autoComplete="off"
              value={form.stock}
              onChange={handleChange}
              isInvalid={Boolean(errores.stock)}
              required
            />
            <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
          </Form.Group>

          <Col md={4} className="d-flex align-items-end">
            <Form.Check
              id="prodDestacado"
              name="destacado"
              type="switch"
              label="Producto destacado"
              className="mb-2"
              checked={form.destacado}
              onChange={handleChange}
            />
          </Col>

          <Form.Group as={Col} xs={12} controlId="prodDescripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="descripcion"
              placeholder="Describe el producto para el catálogo"
              maxLength={2000}
              value={form.descripcion}
              onChange={handleChange}
              isInvalid={Boolean(errores.descripcion)}
            />
            <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md={8} controlId="prodImagenes">
            <Form.Label>Imágenes (una ruta por línea)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="imagenesTexto"
              placeholder={'/assets/img/Playmat1.png\n/assets/img/Playmat2.png'}
              value={form.imagenesTexto}
              onChange={handleChange}
              isInvalid={Boolean(errores.imagenes)}
            />
            <Form.Text muted>
              Las imágenes se guardan en <code>public/assets/img/</code>. La primera es la imagen principal.
            </Form.Text>
            <Form.Control.Feedback type="invalid">{errores.imagenes}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md={4} controlId="prodVideo">
            <Form.Label>Video (opcional)</Form.Label>
            <Form.Control
              name="video"
              type="text"
              placeholder="/assets/vid/PlaymatVideo1.mp4"
              autoComplete="off"
              value={form.video}
              onChange={handleChange}
              isInvalid={Boolean(errores.video)}
            />
            <Form.Control.Feedback type="invalid">{errores.video}</Form.Control.Feedback>
          </Form.Group>
        </Row>

        <div className="d-flex gap-2 mt-4">
          <Button type="submit" variant="info" className="fw-semibold" disabled={guardando}>
            {guardando ? 'Guardando...' : productoInicial ? 'Actualizar producto' : 'Crear producto'}
          </Button>
          {onCancelar && (
            <Button type="button" variant="outline-secondary" onClick={onCancelar}>
              Cancelar
            </Button>
          )}
        </div>
      </Form>
    </Card>
  );
}
