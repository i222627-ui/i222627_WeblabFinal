import { logisticsShipments } from '../../data/logisticsData';
import { useDashboard } from '../../context/DashboardContext';

const STATUS_TABS = ['All', 'Delivered', 'In Transit', 'Delayed'];

function getStatusClass(status) {
  switch (status) {
    case 'Delivered':
      return 'delivered';
    case 'In Transit':
      return 'in-transit';
    case 'Delayed':
      return 'delayed';
    default:
      return 'pending';
  }
}

export default function DeliveryTable() {
  const { logisticFilters, updateLogisticFilters } = useDashboard();

  const filteredShipments = logisticsShipments.filter((shipment) => {
    if (logisticFilters.showDelayedOnly) {
      return shipment.status === 'Delayed';
    }
    if (logisticFilters.status === 'All') return true;
    return shipment.status === logisticFilters.status;
  });

  const handleTabChange = (status) => {
    updateLogisticFilters({ status, showDelayedOnly: false });
  };

  return (
    <div className="card">
      <h3 className="card-title">Delivery Activities</h3>
      <p className="card-subtitle">Track your current shipping activities</p>

      <div className="filter-tabs">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={logisticFilters.status === tab && !logisticFilters.showDelayedOnly ? 'active' : ''}
            onClick={() => handleTabChange(tab)}
          >
            {tab}
          </button>
        ))}
        {logisticFilters.showDelayedOnly && (
          <button type="button" className="active">
            Delayed Only
          </button>
        )}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Category</th>
              <th>Company</th>
              <th>Carrier</th>
              <th>Arrival Time</th>
              <th>Route</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredShipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>{shipment.id}</td>
                <td>{shipment.category}</td>
                <td>{shipment.company}</td>
                <td>{shipment.carrier}</td>
                <td>{shipment.arrivalTime}</td>
                <td>{shipment.route}</td>
                <td>${shipment.price.toFixed(2)}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 16, fontSize: 13, color: 'var(--text-muted)', textAlign: 'right' }}>
        Showing 1 to {filteredShipments.length} of {logisticsShipments.length}
      </div>
    </div>
  );
}
