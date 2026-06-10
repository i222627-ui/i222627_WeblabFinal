import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EditProductModal from '../components/products/EditProductModal';
import ProductGrid from '../components/products/ProductGrid';
import { useDashboard } from '../context/DashboardContext';
import { deleteProduct, searchProducts } from '../services/productApi';

export default function ProductsPage() {
  const { id: editId } = useParams();
  const {
    productsList,
    selectedProductId,
    clearSelectedProduct,
    removeProductFromList,
  } = useDashboard();

  const [displayProducts, setDisplayProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    setDisplayProducts(productsList);
  }, [productsList]);

  useEffect(() => {
    if (editId) {
      const product = productsList.find((p) => p.id === Number(editId));
      if (product) setEditingProduct(product);
    }
  }, [editId, productsList]);

  useEffect(() => {
    if (!selectedProductId) return;
    const el = document.getElementById(`product-${selectedProductId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [selectedProductId, displayProducts]);

  const handleSearch = useCallback(
    async (query) => {
      setSearchQuery(query);
      if (!query.trim()) {
        setDisplayProducts(productsList);
        return;
      }

      setSearching(true);
      try {
        const results = await searchProducts(query);
        setDisplayProducts(results);
      } catch {
        setDisplayProducts([]);
      } finally {
        setSearching(false);
      }
    },
    [productsList],
  );

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteProduct(productId);
      removeProductFromList(productId);
      setDisplayProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch {
      alert('Failed to delete product');
    }
  };

  const handleCloseModal = () => {
    setEditingProduct(null);
    clearSelectedProduct();
  };

  return (
    <div>
      <div className="page-header">
        <div className="breadcrumb">Home &gt; Products</div>
        <h1 className="page-title">Products</h1>
        <p className="page-subtitle">Track your store&apos;s progress for better performance.</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button type="button" className="btn btn-outline">
            Export
          </button>
          <Link to="/add-product" className="btn btn-primary">
            + ADD PRODUCT
          </Link>
        </div>
      </div>

      {searching ? (
        <div className="loading-state">Searching...</div>
      ) : (
        <ProductGrid
          products={displayProducts}
          selectedProductId={selectedProductId}
          onEdit={setEditingProduct}
          onDelete={handleDelete}
        />
      )}

      {editingProduct && (
        <EditProductModal product={editingProduct} onClose={handleCloseModal} />
      )}
    </div>
  );
}
