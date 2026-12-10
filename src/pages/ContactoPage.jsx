import React, { useState } from 'react';

export default function ContactoPage() {
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setForm({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <h1 className="h3 fw-bold mb-3">Contacto</h1>
          <p className="text-muted">¿Tienes dudas sobre un producto o tu pedido? Escríbenos.</p>

          {enviado && (
            <div className="alert alert-success">
              ¡Mensaje enviado! Te responderemos a la brevedad.
            </div>
          )}

          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label htmlFor="contactNombre" className="form-label">Nombre</label>
              <input
                id="contactNombre"
                type="text"
                className="form-control"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contactEmail" className="form-label">Correo electrónico</label>
              <input
                id="contactEmail"
                type="email"
                className="form-control"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contactMensaje" className="form-label">Mensaje</label>
              <textarea
                id="contactMensaje"
                rows="4"
                className="form-control"
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-info fw-semibold">Enviar mensaje</button>
          </form>
        </div>
      </div>
    </div>
  );
}