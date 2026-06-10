export default function ProductCard({ product, highlighted, onEdit, onDelete }) {
  const inStock = product.stock > 0;

  return (
    <div
      id={`product-${product.id}`}
      className={`card product-card${highlighted ? ' highlighted' : ''}`}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-card-image"
      />
      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-meta">
          <span style={{ textTransform: 'capitalize' }}>{product.category}</span>
          <span className={`status-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div className="product-card-price">${product.price?.toFixed(2)}</div>
        <div className="product-card-actions">
          <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => onEdit(product)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
