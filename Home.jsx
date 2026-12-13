import Navbar from "../components/Navbar";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <p className="hero-tag">YOUR LOCAL MARKETPLACE</p>

          <h1>
            Discover Everything <span>Near You.</span>
          </h1>

          <p>
            Shop from local businesses, discover food vendors,
            and find great second-hand products around you.
          </p>

          <div className="hero-search">
            🔍
            <input placeholder="What are you looking for?" />
            <button>Search</button>
          </div>
        </section>

        <section className="section">
          <h2>Explore Categories</h2>

          <div className="categories">
            <CategoryCard icon="🛍️" title="Local Shops" />
            <CategoryCard icon="🍔" title="Food & Vendors" />
            <CategoryCard icon="♻️" title="Second-Hand" />
            <CategoryCard icon="📦" title="Everything" />
          </div>
        </section>

        <section className="section">
          <h2>Near You</h2>

          <div className="products">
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
              name="Camera"
              price="4999"
              seller="Second-Hand Seller"
            />
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
