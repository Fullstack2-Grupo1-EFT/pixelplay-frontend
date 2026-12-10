import { Alert, Col, Row } from 'react-bootstrap';

import ProductCard from './ProductCard';

// Grilla responsiva: 1 columna en celular, 2 en tablet, 3 y 4 en escritorio
export default function ProductGrid({ productos = [], mensajeVacio = 'No hay productos disponibles.' }) {
  if (!productos || productos.length === 0) {
    return <Alert variant="secondary" className="text-center my-4">{mensajeVacio}</Alert>;
  }

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {productos.map((producto) => (
        <Col key={producto.id}>
          <ProductCard producto={producto} />
        </Col>
      ))}
    </Row>
  );
}
