function ProductCard({ image, name, price, seller }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-info">
        <h3>{name}</h3>
        <p className="seller">{seller}</p>
        <p className="price">₹{price}</p>
        <p className="rating">⭐ 4.5</p>
      </div>
    </div>
  );
}

export default ProductCard;
