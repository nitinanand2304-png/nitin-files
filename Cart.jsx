
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 40 : 0;
  const total = subtotal + delivery;

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <h1>Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>🛒 Your Cart is Empty</h2>
            <p>Add some products to your cart!</p>
            <Link to="/explore" className="checkout-btn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="cart-layout">

            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>{item.seller}</p>
                    <h3>₹{item.price}</h3>

                    <div className="quantity">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <span>₹{delivery}</span>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>

              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>
            </div>

          </div>
        )}
      </main>
    </>
  );
}

export default Cart;
