import React, { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './PlaceOrders.css';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    country: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentMethod = (method) => {
    setSelectedPayment(method);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا يمكن إضافة منطق إرسال البيانات
    console.log('Order submitted:', formData);
    alert('Order placed successfully!');
    navigate('/');
  };

  return (
    <form className='place-order' onSubmit={handleSubmit}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input
            type="text"
            placeholder='First Name'
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            placeholder='Last Name'
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
          />
        </div>
        <input
          type="email"
          placeholder='Email'
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          placeholder='Street'
          name="street"
          value={formData.street}
          onChange={handleInputChange}
          required
        />
        <div className="multi-fields">
          <input
            type="text"
            placeholder='City'
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            placeholder='Country'
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            required
          />
        </div>
        <input
          type="text"
          placeholder='Phone'
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          required
        />

        {/* Payment Methods Section */}
        <div className="payment-section">
          <p className="title">Payment Method</p>

          <div className="payment-methods">
            <div
              className={`payment-option ${selectedPayment === 'card' ? 'selected' : ''}`}
              onClick={() => handlePaymentMethod('card')}
            >
              <div className="payment-icon">💳</div>
              <span>Credit/Debit Card</span>
            </div>

            <div
              className={`payment-option ${selectedPayment === 'paypal' ? 'selected' : ''}`}
              onClick={() => handlePaymentMethod('paypal')}
            >
              <div className="payment-icon paypal-icon">PP</div>
              <span>PayPal</span>
            </div>

            <div
              className={`payment-option ${selectedPayment === 'apple' ? 'selected' : ''}`}
              onClick={() => handlePaymentMethod('apple')}
            >
              <div className="payment-icon apple-icon">🍎</div>
              <span>Apple Pay</span>
            </div>

            <div
              className={`payment-option ${selectedPayment === 'google' ? 'selected' : ''}`}
              onClick={() => handlePaymentMethod('google')}
            >
              <div className="payment-icon google-icon">G</div>
              <span>Google Pay</span>
            </div>
          </div>

          {/* Card Payment Form */}
          {selectedPayment === 'card' && (
            <div className="card-payment-form">
              <input
                type="text"
                placeholder='Card Number'
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleInputChange}
                maxLength="19"
                required
              />
              <div className="multi-fields">
                <input
                  type="text"
                  placeholder='MM/YY'
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  maxLength="5"
                  required
                />
                <input
                  type="text"
                  placeholder='CVV'
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  maxLength="4"
                  required
                />
              </div>
              <input
                type="text"
                placeholder='Cardholder Name'
                name="cardName"
                value={formData.cardName}
                onChange={handleInputChange}
                required
              />
            </div>
          )}

          {/* PayPal Payment */}
          {selectedPayment === 'paypal' && (
            <div className="paypal-payment">
              <div className="paypal-info">
                <p>You will be redirected to PayPal to complete your payment securely.</p>
                <div className="paypal-button">
                  <div className="paypal-logo">PayPal</div>
                </div>
              </div>
            </div>
          )}

          {/* Apple Pay */}
          {selectedPayment === 'apple' && (
            <div className="apple-payment">
              <div className="apple-info">
                <p>Pay securely with Apple Pay using Touch ID or Face ID.</p>
                <div className="apple-button">
                  <div className="apple-logo">🍎 Pay</div>
                </div>
              </div>
            </div>
          )}

          {/* Google Pay */}
          {selectedPayment === 'google' && (
            <div className="google-payment">
              <div className="google-info">
                <p>Pay securely with Google Pay.</p>
                <div className="google-button">
                  <div className="google-logo">G Pay</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Total</p>
              <p>${getTotalCartAmount() + 2}</p>
            </div>
          </div >
          <button type="submit">PLACE ORDER</button>
        </div>
      </div>

    </form>
  );
};

export default PlaceOrder;
