import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function ActiveUsersChart({ data }) {
  const latestUsers = data[data.length - 1]?.users ?? 396;

  return (
    <div className="card">
      <h3 className="card-title">Active Users</h3>
      <p className="card-subtitle">
        <strong style={{ fontSize: 24, color: 'var(--text)' }}>{latestUsers}</strong> User visitors
      </p>
      <div className="chart-container" style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="users"
              stroke="#465fff"
              fill="#c2d6ff"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 13 }}>
        <div>
          <div style={{ color: 'var(--text-muted)' }}>Avg. Daily</div>
          <strong>45K</strong>
        </div>
        <div>
          <div style={{ color: 'var(--text-muted)' }}>Avg. Weekly</div>
          <strong>1.6K</strong>
        </div>
        <div>
          <div style={{ color: 'var(--text-muted)' }}>Avg. Monthly</div>
          <strong>22.3K</strong>
        </div>
      </div>
    </div>
  );
}
