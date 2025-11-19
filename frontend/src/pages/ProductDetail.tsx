import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Spinner, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  contactInfo: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3000/products/${id}`);
      setProduct(response.data);
      setError(null);
    } catch (err: any) {
      setError('Товар не знайдено');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Завантаження...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error || 'Товар не знайдено'}</Alert>
        <Button variant="primary" onClick={() => navigate('/')}>
          Повернутися до каталогу
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <Button variant="outline-secondary" className="mb-4" onClick={() => navigate('/')}>
        ← Назад до каталогу
      </Button>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img
              variant="top"
              src={product.image || 'https://via.placeholder.com/600x400?text=No+Image'}
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title className="h2">{product.name}</Card.Title>
              <Card.Text className="h4 text-primary my-4">
                {product.price} ₴
              </Card.Text>
              <Card.Text className="mb-4">{product.description}</Card.Text>
              <div className="d-grid gap-2">
                <Button
                  variant="success"
                  size="lg"
                  onClick={handleAddToCart}
                >
                  🛒 Додати в кошик
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setShowContact(true)}
                >
                  Купити
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {showContact && (
        <div className="mt-4">
          <Card>
            <Card.Header>
              <h5>Контактна інформація</h5>
            </Card.Header>
            <Card.Body>
              <p>{product.contactInfo}</p>
              <Button variant="secondary" onClick={() => setShowContact(false)}>
                Закрити
              </Button>
            </Card.Body>
          </Card>
        </div>
      )}
    </Container>
  );
};

export default ProductDetail;

