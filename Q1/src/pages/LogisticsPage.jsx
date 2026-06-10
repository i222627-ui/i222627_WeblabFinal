import DeliveryTable from '../components/logistics/DeliveryTable';
import LogisticsKpis from '../components/logistics/LogisticsKpis';
import { useDashboard } from '../context/DashboardContext';

export default function LogisticsPage() {
  const { filterDelayedShipments } = useDashboard();

  return (
    <div>
      <div className="page-header">
        <div className="breadcrumb">Home &gt; Logistics</div>
        <h1 className="page-title">Logistics</h1>
        <p className="page-subtitle">Track shipments, carriers, and delivery status.</p>
      </div>

      <LogisticsKpis onDelayedClick={filterDelayedShipments} />
      <DeliveryTable />
    </div>
  );
}
