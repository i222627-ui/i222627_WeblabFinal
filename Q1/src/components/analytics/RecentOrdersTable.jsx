import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../../context/DashboardContext';

function getStockStatus(stock) {
  return stock > 0 ? 'in-stock' : 'out-of-stock';
}

function getStockLabel(stock) {
  return stock > 0 ? 'In Stock' : 'Out of Stock';
}

export default function RecentOrdersTable() {
  const { productsList, selectProduct } = useDashboard();
  const navigate = useNavigate();
  const recentProducts = productsList.slice(0, 7);

  const handleProductClick = (id) => {
    selectProduct(id);
    navigate('/products');
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 className="card-title">Recent Orders</h3>
          <p className="card-subtitle" style={{ marginBottom: 0 }}>
            Latest products from store
          </p>
        </div>
        <button type="button" className="btn btn-outline">
          Export
        </button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Status</th>
              <th>ID</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {recentProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <span
                    className="product-link"
                    onClick={() => handleProductClick(product.id)}
                    onKeyDown={(e) => e.key === 'Enter' && handleProductClick(product.id)}
                    role="link"
                    tabIndex={0}
                  >
                    {product.title}
                  </span>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{product.category}</td>
                <td>
                  <span className={`status-badge ${getStockStatus(product.stock)}`}>
                    {getStockLabel(product.stock)}
                  </span>
                </td>
                <td>{product.id}</td>
                <td>${product.price?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
