import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <>
      <Navbar />

      <main className="success-page">
        <div className="success-card">
          <div className="success-icon">✓</div>

          <h1>Order Placed Successfully!</h1>

          <p>
            Thank you for shopping with Go-Local.
            Your order has been received.
          </p>

          <div className="order-info">
            <p>
              <strong>Order ID:</strong> GL-2026-001
            </p>

            <p>
              <strong>Status:</strong> Confirmed
            </p>
          </div>

          <div className="success-actions">
            <Link to="/explore" className="continue-btn">
              Continue Shopping
            </Link>

            <Link to="/profile" className="orders-btn">
              View My Orders
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

export default OrderSuccess;