import { getCategoryPerformance } from '../../utils/analyticsData';

export default function CategoryPerformance({ products }) {
  const categories = getCategoryPerformance(products);
  const maxValue = categories[0]?.totalValue ?? 1;

  return (
    <div className="card">
      <h3 className="card-title">Category Performance</h3>
      <p className="card-subtitle">Top categories by total product value</p>

      {categories.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>No product data available.</p>
      ) : (
        categories.map((cat) => (
          <div key={cat.category} className="category-bar">
            <div className="category-bar-header">
              <span style={{ textTransform: 'capitalize' }}>{cat.category}</span>
              <span>
                ${cat.totalValue.toFixed(0)} · {cat.count} products · Stock: {cat.totalStock}
              </span>
            </div>
            <div className="category-bar-track">
              <div
                className="category-bar-fill"
                style={{ width: `${(cat.totalValue / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}
