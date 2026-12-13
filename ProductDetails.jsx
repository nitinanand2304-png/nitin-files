
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function ProductDetails() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const product = {
    id: 1,
    name: "Classic Watch",
    price: 999,
    seller: "Local Store",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart!");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <>
      <Navbar />

      <main className="product-details">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-content">
          <span className="product-category">Local Shop</span>

          <h1>{product.name}</h1>

          <div className="product-rating">
            ⭐ 4.5 (24 reviews)
          </div>

          <h2>₹{product.price}</h2>

          <p className="product-description">
            A stylish classic watch available from a local seller
            near you. Perfect for everyday use.
          </p>

          <div className="seller-box">
            <h3>Seller</h3>
            <p>{product.seller}</p>
            <p>📍 2.4 km away</p>
          </div>

          <div className="product-actions">
            <button
              className="cart-button"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              className="buy-button"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>

          <div className="ai-box">
            <h3>🤖 Ask Go-Local AI</h3>
            <p>Have a question about this product?</p>

            <div className="ai-input">
              <input placeholder="Ask something..." />
              <button>Ask</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default ProductDetails;
