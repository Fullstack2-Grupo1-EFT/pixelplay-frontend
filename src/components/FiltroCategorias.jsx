import { Button } from 'react-bootstrap';

export default function FiltroCategorias({ categorias = [], categoriaSeleccionada, onSeleccionar }) {
  const esActiva = (id) => String(categoriaSeleccionada ?? '') === String(id ?? '');

  return (
    <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar por categoría">
      <Button
        size="sm"
        variant={esActiva(null) ? 'info' : 'outline-secondary'}
        className={esActiva(null) ? 'fw-bold' : ''}
        aria-pressed={esActiva(null)}
        onClick={() => onSeleccionar(null)}
      >
        Todas
      </Button>
      {categorias.map((cat) => (
        <Button
          key={cat.id}
          size="sm"
          variant={esActiva(cat.id) ? 'info' : 'outline-secondary'}
          className={esActiva(cat.id) ? 'fw-bold' : ''}
          aria-pressed={esActiva(cat.id)}
          onClick={() => onSeleccionar(cat.id)}
        >
          {cat.nombre}
        </Button>
      ))}
    </div>
  );
}
