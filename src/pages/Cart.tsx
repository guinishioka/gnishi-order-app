import { useParams, useNavigate } from "react-router-dom";
import { useOrder } from "../hooks/useOrder";
import type { CartItem } from "../context/OrderContextType";
import "../styles/Cart.css";

export default function Cart() {
  const { tableId } = useParams<{ tableId: string }>();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useOrder();

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Go back to the menu to add items</p>
          <button
            className="back-button"
            onClick={() => navigate(`/menu/${tableId}`)}
          >
            ← Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <header className="cart-header">
        <button
          className="back-button"
          onClick={() => navigate(`/menu/${tableId}`)}
        >
          ← Back to Menu
        </button>
        <h1>Your Cart - Table {tableId}</h1>
        <div style={{ width: "60px" }}></div>
      </header>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item: CartItem) => (
            <div key={item.id} className="cart-item">
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="quantity-control">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <div className="item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="remove-button"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
          </div>
          <button
            className="checkout-button"
            onClick={() => navigate(`/checkout/${tableId}`)}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
