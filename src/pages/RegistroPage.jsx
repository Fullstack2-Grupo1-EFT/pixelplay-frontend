import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registrarUsuario } from '../api/authService';
import { validarRegistroUsuario } from '../utils/validacionesUsuario';
import AlertaError from '../components/AlertaError';

export default function RegistroPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [erroresCampo, setErroresCampo] = useState({});
  const [errorApi, setErrorApi] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorApi(null);

    const validacion = validarRegistroUsuario ? validarRegistroUsuario(form) : {};
    if (Object.keys(validacion).length > 0) {
      setErroresCampo(validacion);
      return;
    }
    setErroresCampo({});

    setCargando(true);
    try {
      await registrarUsuario(form);
      navigate('/login');
    } catch (err) {
      setErrorApi(err.response?.data || 'No se pudo completar el registro.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: '460px' }}>
        <div className="card-body p-4">
          <h1 className="h4 fw-bold text-center mb-3">Crear Cuenta</h1>
          <AlertaError error={errorApi} onClose={() => setErrorApi(null)} />

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="regNombre" className="form-label">Nombre completo</label>
              <input
                id="regNombre"
                name="nombre"
                type="text"
                className={`form-control ${erroresCampo.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={handleChange}
                required
              />
              {erroresCampo.nombre && <div className="invalid-feedback">{erroresCampo.nombre}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="regEmail" className="form-label">Correo electrónico</label>
              <input
                id="regEmail"
                name="email"
                type="email"
                placeholder="usuario@duoc.cl o @gmail.com"
                className={`form-control ${erroresCampo.email ? 'is-invalid' : ''}`}
                value={form.email}
                onChange={handleChange}
                required
              />
              {erroresCampo.email && <div className="invalid-feedback">{erroresCampo.email}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="regPassword" className="form-label">Contraseña</label>
              <input
                id="regPassword"
                name="password"
                type="password"
                className={`form-control ${erroresCampo.password ? 'is-invalid' : ''}`}
                value={form.password}
                onChange={handleChange}
                required
              />
              <div className="form-text">Mínimo 8 caracteres, una mayúscula y un número.</div>
              {erroresCampo.password && <div className="invalid-feedback">{erroresCampo.password}</div>}
            </div>

            <button type="submit" className="btn btn-info w-100 fw-semibold" disabled={cargando}>
              {cargando ? 'Registrando...' : 'Registrarse'}
            </button>
          </form>

          <p className="text-center small mt-3 mb-0">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}