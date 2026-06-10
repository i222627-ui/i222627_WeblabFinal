import ProductCard from './ProductCard';

export default function ProductGrid({ products, selectedProductId, onEdit, onDelete }) {
  if (!products.length) {
    return <div className="loading-state">No products found.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          highlighted={selectedProductId === product.id}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
