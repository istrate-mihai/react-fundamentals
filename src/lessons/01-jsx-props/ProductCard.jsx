// src/01-jsx-props/ProductCard.jsx
export default function ProductCard({
  name,
  priceCents,
  inStock = true,
  children,
}) {
  const formatLei = (cents) => `${(cents / 100).toFixed(2)} lei`;

  return (
    <div>
      <article className="product-card">
        <h2>{name}</h2>
        <p>{formatLei(priceCents)}</p>
        {!inStock && <span className="badge">Out of stock</span>}
        <button type="button" disabled={!inStock}>
          Add to cart
        </button>
        {children && <footer>{children}</footer>}
      </article>
    </div>
  );
}
