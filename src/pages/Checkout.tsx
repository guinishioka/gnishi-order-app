import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useOrder } from "../hooks/useOrder";
import { createOrder } from "../api/orderApi";
import type { CartItem } from "../context/OrderContextType";
import "../styles/Checkout.css";

export default function Checkout() {
  const { tableId } = useParams<{ tableId: string }>();
  const navigate = useNavigate();
  const { cart, getCartTotal, resetOrder } = useOrder();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompleteOrder = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const subtotal = getCartTotal();
      const tax = subtotal * 0.1;
      const total = subtotal + tax;

      await createOrder(parseInt(tableId!), cart, subtotal, tax, total);

      alert(`Order from Table ${tableId} completed and saved!`);
      resetOrder();
      navigate("/");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to save order";
      setError(errorMessage);
      console.error("Error saving order:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const tax = getCartTotal() * 0.1;
  const total = getCartTotal() + tax;

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <h1>Order Summary</h1>
        <p className="table-number">Table {tableId}</p>

        <div className="order-details">
          <div className="items-section">
            <h2>Items Ordered</h2>
            <div className="items-list">
              {cart.map((item: CartItem) => (
                <div key={item.id} className="checkout-item">
                  <div className="item-name-qty">
                    <span className="item-name">{item.name}</span>
                    <span className="quantity">x{item.quantity}</span>
                  </div>
                  <span className="item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="billing-section">
            <div className="billing-row">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="billing-row">
              <span>Tax (10%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="billing-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="checkout-actions">
          <button
            className="edit-button"
            onClick={() => navigate(`/cart/${tableId}`)}
          >
            ← Edit Order
          </button>
          <button
            className="complete-button"
            onClick={handleCompleteOrder}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Complete Order ✓"}
          </button>
          {error && <div className="error-message">{error}</div>}
        </div>
      </div>
    </div>
  );
}
