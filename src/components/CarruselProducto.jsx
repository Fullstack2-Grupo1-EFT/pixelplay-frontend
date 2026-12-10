import { Carousel } from 'react-bootstrap';

import { rutaImagen } from '../utils/formato';

// Carrusel del detalle: imágenes del producto y, si existe, su video como última diapositiva
export default function CarruselProducto({ imagenes = [], video = null, nombre = 'Producto' }) {
  const lista = imagenes && imagenes.length > 0 ? imagenes : [null];
  const hayVarias = lista.length + (video ? 1 : 0) > 1;

  return (
    <Carousel
      interval={null}
      controls={hayVarias}
      indicators={hayVarias}
      variant="dark"
      className="bg-light rounded border overflow-hidden"
    >
      {lista.map((img, i) => (
        <Carousel.Item key={img ?? 'sin-imagen'}>
          <img
            src={rutaImagen(img)}
            alt={`${nombre} — imagen ${i + 1}`}
            className="d-block w-100 object-fit-contain"
            style={{ height: '380px' }}
          />
        </Carousel.Item>
      ))}
      {video && (
        <Carousel.Item>
          <video
            src={video}
            controls
            muted
            className="d-block w-100 bg-dark"
            style={{ height: '380px' }}
            aria-label={`Video de ${nombre}`}
          />
        </Carousel.Item>
      )}
    </Carousel>
  );
}
