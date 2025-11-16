import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./components.css";

export default function Cart() {
  const { cart, removeItem, updateQuantity, total, clearCart } = useContext(
    CartContext
  );

  function checkoutWithWhatsApp() {
    if (cart.length === 0) return;
    const lines = cart.map((i) => `– ${i.name} × ${i.qty}`);
    const message = `Hello, I'd like to order these tote bags:\n${lines.join(
      "\n"
    )}\n\nTotal: ₦${total.toLocaleString()}\n\nPlease confirm availability.`;
    const phoneNumber = "+2347073479071";
    const encoded = encodeURIComponent(message);
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encoded}`;
    window.open(url, "_blank");
  }

  return (
    <main className="page-container">
      <h1 className="page-title">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-cart-animation">
          <div className="empty-icon">🛍️</div>
          <p className="muted">
            Your cart is empty. Head to the shop to add some totes.
          </p>
        </div>
      ) : (
        <div className="cart-wrap">
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-body">
                  <h4>{item.name}</h4>
                  <p className="muted">₦{item.price.toLocaleString()}</p>
                  <div className="cart-controls">
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        updateQuantity(item.id, Number(e.target.value))
                      }
                      className="qty-input small"
                    />
                    <button
                      className="btn small danger"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  ₦{(item.price * item.qty).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <h3>Summary</h3>
            <p className="muted">
              Total: <strong>₦{total.toLocaleString()}</strong>
            </p>
            <button className="btn full" onClick={checkoutWithWhatsApp}>
              Checkout with WhatsApp
            </button>
            <button className="btn ghost full" onClick={clearCart}>
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
