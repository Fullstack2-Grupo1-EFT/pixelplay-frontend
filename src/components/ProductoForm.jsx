import React, { useEffect, useState } from 'react';
import { validarProducto } from '../utils/validacionesProducto';

export default function ProductoForm({
  productoInicial = null,
  categorias = [],
  onSubmit,
  onCancelar,
  guardando = false,
}) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [destacado, setDestacado] = useState(false);
  const [imagenesTexto, setImagenesTexto] = useState('');
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (productoInicial) {
      setNombre(productoInicial.nombre || '');
      setDescripcion(productoInicial.descripcion || '');
      setPrecio(productoInicial.precio ?? '');
      setStock(productoInicial.stock ?? '');
      setCategoriaId(productoInicial.categoria?.id ?? '');
      setDestacado(Boolean(productoInicial.destacado));
      setImagenesTexto((productoInicial.imagenes || []).join('\n'));
    } else {
      setNombre('');
      setDescripcion('');
      setPrecio('');
      setStock('');
      setCategoriaId(categorias[0]?.id ?? '');
      setDestacado(false);
      setImagenesTexto('');
    }
    setErrores({});
  }, [productoInicial, categorias]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const imagenes = imagenesTexto
      .split('\n')
      .map((url) => url.trim())
      .filter(Boolean);

    const payload = {
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: Number(precio),
      stock: Number(stock),
      destacado,
      categoria: categoriaId ? { id: Number(categoriaId) } : null,
      imagenes,
    };

    const validacion = validarProducto ? validarProducto(payload) : {};
    if (Object.keys(validacion).length > 0) {
      setErrores(validacion);
      return;
    }

    setErrores({});
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4" noValidate>
      <h2 className="h5 fw-bold mb-3">
        {productoInicial ? `Editar Producto #${productoInicial.id}` : 'Nuevo Producto'}
      </h2>

      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="prodNombre" className="form-label">Nombre</label>
          <input
            id="prodNombre"
            type="text"
            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="prodCategoria" className="form-label">Categoría</label>
          <select
            id="prodCategoria"
            className={`form-select ${errores.categoria ? 'is-invalid' : ''}`}
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            required
          >
            <option value="">Seleccione una categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
          {errores.categoria && <div className="invalid-feedback">{errores.categoria}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="prodPrecio" className="form-label">Precio (CLP)</label>
          <input
            id="prodPrecio"
            type="number"
            min="1"
            className={`form-control ${errores.precio ? 'is-invalid' : ''}`}
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
          {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="prodStock" className="form-label">Stock</label>
          <input
            id="prodStock"
            type="number"
            min="0"
            className={`form-control ${errores.stock ? 'is-invalid' : ''}`}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
          {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
        </div>

        <div className="col-md-4 d-flex align-items-end">
          <div className="form-check mb-2">
            <input
              id="prodDestacado"
              type="checkbox"
              className="form-check-input"
              checked={destacado}
              onChange={(e) => setDestacado(e.target.checked)}
            />
            <label htmlFor="prodDestacado" className="form-check-label">
              Producto destacado
            </label>
          </div>
        </div>

        <div className="col-12">
          <label htmlFor="prodDescripcion" className="form-label">Descripción</label>
          <textarea
            id="prodDescripcion"
            rows="3"
            className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          ></textarea>
          {errores.descripcion && <div className="invalid-feedback">{errores.descripcion}</div>}
        </div>

        <div className="col-12">
          <label htmlFor="prodImagenes" className="form-label">
            URLs de imágenes (una por línea)
          </label>
          <textarea
            id="prodImagenes"
            rows="3"
            className="form-control"
            placeholder="https://ejemplo.com/imagen1.jpg"
            value={imagenesTexto}
            onChange={(e) => setImagenesTexto(e.target.value)}
          ></textarea>
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button type="submit" className="btn btn-info fw-semibold" disabled={guardando}>
          {guardando ? 'Guardando...' : productoInicial ? 'Actualizar producto' : 'Crear producto'}
        </button>
        {onCancelar && (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}