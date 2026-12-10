import { Badge, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { estadoStock, formatearPrecio, rutaImagen, textoCorto } from '../utils/formato';

export default function ProductCard({ producto }) {
  const { agregarAlCarrito, puedeAgregar } = useCart();

  const imagen = rutaImagen(producto.imagen || producto.imagenes?.[0]);
  const stock = estadoStock(producto.stock);
  const disponible = puedeAgregar(producto);

  return (
    <Card as="article" className="h-100 shadow-sm border-0">
      <Card.Img
        variant="top"
        src={imagen}
        alt={producto.nombre}
        className="object-fit-cover"
        style={{ height: '200px' }}
      />
      <Card.Body className="d-flex flex-column">
        {producto.categoria && (
          <Badge bg="secondary" className="align-self-start mb-2">
            {producto.categoria.nombre}
          </Badge>
        )}
        <Card.Title as="h3" className="h5">{producto.nombre}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">{textoCorto(producto.descripcion, 90)}</Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-2 mb-3">
          <span className="fs-5 fw-bold text-primary">{formatearPrecio(producto.precio)}</span>
          <Badge bg={stock.variante} text={stock.variante === 'warning' ? 'dark' : undefined}>
            {stock.texto}
          </Badge>
        </div>

        <div className="d-flex gap-2">
          <Button as={Link} to={`/productos/${producto.id}`} variant="outline-dark" size="sm" className="flex-grow-1">
            Ver detalle
          </Button>
          <Button
            variant="info"
            size="sm"
            className="flex-grow-1 fw-semibold"
            disabled={!disponible}
            onClick={() => agregarAlCarrito(producto, 1)}
          >
            Agregar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
