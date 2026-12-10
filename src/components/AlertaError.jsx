import { Alert } from 'react-bootstrap';

// error: texto, o el cuerpo de error del backend ({ mensaje } o { detalles: { campo: mensaje } })
export default function AlertaError({ error, onClose }) {
  if (!error) return null;

  const mensaje =
    typeof error === 'string' ? error : error.mensaje || error.error || 'Ocurrió un error inesperado';
  const detalles = typeof error === 'object' && error.detalles ? Object.entries(error.detalles) : [];

  return (
    <Alert variant="danger" dismissible={Boolean(onClose)} onClose={onClose} className="my-3" role="alert">
      <strong>Error:</strong> {mensaje}
      {detalles.length > 0 && (
        <ul className="mb-0 mt-2">
          {detalles.map(([campo, msg]) => (
            <li key={campo}>
              <strong>{campo}:</strong> {msg}
            </li>
          ))}
        </ul>
      )}
    </Alert>
  );
}
