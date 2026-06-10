import ActiveUsersChart from '../components/analytics/ActiveUsersChart';
import AnalyticsBarChart from '../components/analytics/AnalyticsBarChart';
import KpiCards from '../components/analytics/KpiCards';
import RecentOrdersTable from '../components/analytics/RecentOrdersTable';
import TimeRangeToggle from '../components/analytics/TimeRangeToggle';
import { useDashboard } from '../context/DashboardContext';

export default function AnalyticsPage() {
  const { analyticsData, timeRange, loading } = useDashboard();

  if (loading) {
    return <div className="loading-state">Loading analytics...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div className="breadcrumb">Home &gt; Analytics</div>
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Track your store&apos;s performance and visitor insights.</p>
      </div>

      <KpiCards kpis={analyticsData.kpis} />

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <TimeRangeToggle />
      </div>

      <AnalyticsBarChart data={analyticsData.barChartData} timeRange={timeRange} />

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <ActiveUsersChart data={analyticsData.activeUsersData} />
        <div className="card">
          <h3 className="card-title">Top Channels</h3>
          <p className="card-subtitle">Traffic sources overview</p>
          <ul style={{ listStyle: 'none', fontSize: 14 }}>
            {[
              { name: 'Direct', value: '4.2K' },
              { name: 'Google', value: '3.1K' },
              { name: 'Facebook', value: '2.4K' },
              { name: 'LinkedIn', value: '1.8K' },
              { name: 'YouTube', value: '1.2K' },
            ].map((channel) => (
              <li
                key={channel.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <span>{channel.name}</span>
                <strong>{channel.value}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <RecentOrdersTable />
    </div>
  );
}
