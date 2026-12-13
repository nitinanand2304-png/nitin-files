import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Checkout() {
  const { cart } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 40 : 0;
  const total = subtotal + delivery;

  return (
    <>
      <Navbar />

      <main className="checkout-page">
        <h1>Checkout</h1>

        <div className="checkout-layout">

          <div className="checkout-form">
            <h2>Delivery Details</h2>

            <input placeholder="Full Name" />
            <input placeholder="Phone Number" />
            <input placeholder="Address" />
            <input placeholder="City" />
            <input placeholder="Pincode" />

            <h2>Payment Method</h2>

            <label className="payment-option">
              <input type="radio" name="payment" defaultChecked />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              UPI
            </label>

            <Link to="/order-success" className="place-order-btn">
             Place Order
            </Link>
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>₹{delivery}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}

export default Checkout;