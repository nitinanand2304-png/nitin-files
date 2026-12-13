import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

function Explore() {
  return (
    <>
      <Navbar />

      <main className="explore-page">
        <div className="explore-header">
          <div>
            <h1>Explore</h1>
            <p>Find products and businesses near you.</p>
          </div>

          <select>
            <option>Sort: Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
        </div>

        <div className="explore-layout">

          <aside className="filters">
            <h3>Categories</h3>

            <label>
              <input type="checkbox" /> Local Shops
            </label>

            <label>
              <input type="checkbox" /> Food & Vendors
            </label>

            <label>
              <input type="checkbox" /> Second-Hand
            </label>

            <hr />

            <h3>Price</h3>

            <label>
              <input type="checkbox" /> Under ₹500
            </label>

            <label>
              <input type="checkbox" /> ₹500 - ₹2,000
            </label>

            <label>
              <input type="checkbox" /> ₹2,000+
            </label>
          </aside>

          <section className="explore-products">
            <ProductCard
              image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              name="Classic Watch"
              price="999"
              seller="Local Store"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              name="Running Shoes"
              price="1499"
              seller="Sports Shop"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
              name="Digital Camera"
              price="4999"
              seller="Second-Hand Seller"
            />

            <ProductCard
              image="https://images.unsplash.com/photo-1541807084-5c52b6b3adef"
              name="Laptop"
              price="24999"
              seller="Tech Store"
            />
          </section>

        </div>
      </main>
    </>
  );
}

export default Explore;