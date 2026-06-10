import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import CategoryPerformance from '../components/ecommerce/CategoryPerformance';
import DeviceChart from '../components/ecommerce/DeviceChart';
import TimeRangeBanner from '../components/ecommerce/TimeRangeBanner';
import { useDashboard } from '../context/DashboardContext';

const monthlySales = [
  { month: 'Jan', sales: 4200 },
  { month: 'Feb', sales: 3800 },
  { month: 'Mar', sales: 5100 },
  { month: 'Apr', sales: 4600 },
  { month: 'May', sales: 5800 },
  { month: 'Jun', sales: 6200 },
];

export default function EcommercePage() {
  const { productsList, loading } = useDashboard();
  const totalOrders = productsList.length * 765;
  const visitors = 3782;

  if (loading) {
    return <div className="loading-state">Loading e-commerce insights...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div className="breadcrumb">Home &gt; E-commerce</div>
        <h1 className="page-title">E-commerce</h1>
        <p className="page-subtitle">Store performance and customer insights.</p>
      </div>

      <TimeRangeBanner />

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card kpi-card">
          <div className="kpi-label">Visitors</div>
          <div className="kpi-value">{visitors.toLocaleString()}</div>
          <div className="kpi-change positive">+1.2%</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">Orders</div>
          <div className="kpi-value">{totalOrders.toLocaleString()}</div>
          <div className="kpi-change positive">+3.5%</div>
        </div>
        <div className="card kpi-card">
          <div className="kpi-label">Products</div>
          <div className="kpi-value">{productsList.length}</div>
          <div className="kpi-change positive">Synced globally</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 className="card-title">Monthly Sales</h3>
          <p className="card-subtitle">Revenue overview</p>
          <div className="chart-container" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="sales" fill="#1e293b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <DeviceChart />
      </div>

      <CategoryPerformance products={productsList} />
    </div>
  );
}
