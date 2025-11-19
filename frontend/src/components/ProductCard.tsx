import React, { useState } from 'react';
import { Card, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  contactInfo: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [showContact, setShowContact] = useState(false);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <>
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={product.image || 'https://via.placeholder.com/300x200?text=No+Image'}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title>{product.name}</Card.Title>
          <Card.Text className="flex-grow-1">
            {product.description.length > 100
              ? `${product.description.substring(0, 100)}...`
              : product.description}
          </Card.Text>
          <Card.Text className="h5 text-primary mb-3">
            {product.price} ₴
          </Card.Text>
          <div className="d-grid gap-2">
            <Button
              variant="success"
              onClick={handleAddToCart}
            >
              🛒 Додати в кошик
            </Button>
            <Button
              variant="primary"
              onClick={() => setShowContact(true)}
            >
              Купити
            </Button>
            <Button
              variant="outline-secondary"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              Деталі
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showContact} onHide={() => setShowContact(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Контактна інформація</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>{product.name}</h5>
          <p className="mt-3">
            <strong>Контакти для замовлення:</strong>
          </p>
          <p>{product.contactInfo}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowContact(false)}>
            Закрити
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProductCard;

