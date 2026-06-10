import { logisticsShipments } from '../../data/logisticsData';

export default function LogisticsKpis({ onDelayedClick }) {
  const inTransit = logisticsShipments.filter((s) => s.status === 'In Transit').length;
  const delayed = logisticsShipments.filter((s) => s.status === 'Delayed').length;

  return (
    <div className="grid-3" style={{ marginBottom: 24 }}>
      <div className="card kpi-card">
        <div className="kpi-label">Total Orders</div>
        <div className="kpi-value">12,384</div>
        <div className="kpi-change positive">+20%</div>
      </div>
      <div className="card kpi-card">
        <div className="kpi-label">Orders in Transit</div>
        <div className="kpi-value">{inTransit}</div>
        <div className="kpi-change positive">+15%</div>
      </div>
      <div
        className="card kpi-card metric-indicator"
        onClick={onDelayedClick}
        onKeyDown={(e) => e.key === 'Enter' && onDelayedClick()}
        role="button"
        tabIndex={0}
        style={{ borderColor: 'var(--warning)' }}
      >
        <div className="kpi-label">Delayed Shipments</div>
        <div className="kpi-value" style={{ color: 'var(--warning)' }}>
          {delayed}
        </div>
        <div className="kpi-change" style={{ color: 'var(--warning)' }}>
          Click to filter delayed packages
        </div>
      </div>
    </div>
  );
}
