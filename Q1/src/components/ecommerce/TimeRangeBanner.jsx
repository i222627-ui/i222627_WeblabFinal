import { useDashboard } from '../../context/DashboardContext';

export default function TimeRangeBanner() {
  const { timeRange } = useDashboard();

  return (
    <div className="banner-info">
      Displaying insights optimized for the last <strong>{timeRange}</strong>.
    </div>
  );
}
