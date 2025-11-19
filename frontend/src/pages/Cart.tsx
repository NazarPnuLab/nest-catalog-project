import React, { useState } from 'react';
import { Container, Card, Button, Table, Modal, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      return;
    }
    setShowCheckout(true);
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <Container className="mt-5">
        <Card>
          <Card.Body className="text-center py-5">
            <h3>Кошик порожній</h3>
            <p className="text-muted">Додайте товари до кошика, щоб продовжити</p>
            <Button variant="primary" onClick={() => navigate('/')}>
              Перейти до каталогу
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  // Збираємо всі унікальні контакти
  const allContacts = Array.from(
    new Set(cartItems.map((item) => item.contactInfo).filter(Boolean))
  );

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Кошик</h1>
      <Card>
        <Card.Body>
          <Table responsive>
            <thead>
              <tr>
                <th>Товар</th>
                <th>Назва</th>
                <th>Ціна</th>
                <th>Кількість</th>
                <th>Сума</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img
                      src={item.image || 'https://via.placeholder.com/100x100?text=No+Image'}
                      alt={item.name}
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                  </td>
                  <td>
                    <strong>{item.name}</strong>
                    <br />
                    <small className="text-muted">{item.description.substring(0, 50)}...</small>
                  </td>
                  <td>{item.price} ₴</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </td>
                  <td>{item.price * item.quantity} ₴</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Видалити
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={4} className="text-end">
                  <strong>Загальна сума:</strong>
                </td>
                <td colSpan={2}>
                  <strong className="h4 text-primary">{getTotalPrice()} ₴</strong>
                </td>
              </tr>
            </tfoot>
          </Table>
          <div className="d-flex justify-content-between mt-4">
            <Button variant="outline-secondary" onClick={() => navigate('/')}>
              Продовжити покупки
            </Button>
            <Button variant="primary" size="lg" onClick={handleCheckout}>
              Оформити замовлення
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showCheckout} onHide={handleCloseCheckout} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Оформлення замовлення</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="success" className="mb-4">
            <h5>Ваше замовлення:</h5>
          </Alert>

          <div className="mb-4">
            <h6>Товари в замовленні:</h6>
            <Table striped bordered>
              <thead>
                <tr>
                  <th>Товар</th>
                  <th>Назва</th>
                  <th>Кількість</th>
                  <th>Ціна</th>
                  <th>Сума</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.image || 'https://via.placeholder.com/50x50?text=No+Image'}
                        alt={item.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price} ₴</td>
                    <td>{item.price * item.quantity} ₴</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4} className="text-end">
                    <strong>Загальна сума:</strong>
                  </td>
                  <td>
                    <strong>{getTotalPrice()} ₴</strong>
                  </td>
                </tr>
              </tfoot>
            </Table>
          </div>

          <div className="mb-4">
            <h6>Контактна інформація для замовлення:</h6>
            {allContacts.length > 0 ? (
              <Card>
                <Card.Body>
                  {allContacts.map((contact, index) => (
                    <div key={index} className="mb-3">
                      <strong>Контакти {index + 1}:</strong>
                      <p className="mb-0">{contact}</p>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            ) : (
              <Alert variant="warning">
                Контактна інформація відсутня для деяких товарів
              </Alert>
            )}
          </div>

          <Alert variant="info">
            <strong>Інструкція:</strong> Зв'яжіться з наданими контактами для завершення покупки.
            Опишіть товари, які ви хочете придбати, та загальну суму замовлення.
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseCheckout}>
            Закрити
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Cart;

