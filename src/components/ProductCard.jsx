function ProductCard({ coffee }) {
  return (
    <article className="product-card">
      <img
        src={coffee.image}
        alt={coffee.name}
        className="product-image"
      />

      <p className="product-origin">{coffee.origin}</p>
      <h3>{coffee.name}</h3>
      <p>{coffee.description}</p>
      <p className="product-category">{coffee.category}</p>
      <strong>KSh {coffee.price.toLocaleString()}</strong>
    </article>
  );
}

export default ProductCard;
