import { useState } from "react";

function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const [coupon, setCoupon] = useState("");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.18;

  let discount = 0;
  if (coupon === "SAVE10") {
    discount = subtotal * 0.1;
  }

  const finalTotal = subtotal + gst - discount;

  return (
    <div className="cart-container">
      <div className="cart-left">
        <h2>Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty 🛒</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item-box">
              <div>
                <h4>{item.name}</h4>
                <p>₹ {item.price}</p>
              </div>

              <div className="cart-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      {/* ORDER SUMMARY */}
      {cart.length > 0 && (
        <div className="cart-right">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>GST (18%)</span>
            <span>₹ {gst.toFixed(2)}</span>
          </div>

          <div className="coupon-section">
            <input
              type="text"
              placeholder="Enter coupon (SAVE10)"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
          </div>

          {discount > 0 && (
            <div className="summary-row discount">
              <span>Discount</span>
              <span>- ₹ {discount.toFixed(2)}</span>
            </div>
          )}

          <hr />

          <div className="summary-row total">
            <span>Total</span>
            <span>₹ {finalTotal.toFixed(2)}</span>
          </div>

          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;