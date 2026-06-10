export default function KpiCards({ kpis }) {
  const cards = [
    { label: 'Unique Visitors', value: kpis.uniqueVisitors, change: '+2.4%', positive: true },
    { label: 'Total Pageviews', value: kpis.totalPageviews, change: '+1.8%', positive: true },
    { label: 'Bounce Rate', value: kpis.bounceRate, change: '-0.5%', positive: false },
    { label: 'Visit Duration', value: kpis.visitDuration, change: '+2%', positive: true },
  ];

  return (
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {cards.map((card) => (
        <div key={card.label} className="card kpi-card">
          <div className="kpi-label">{card.label}</div>
          <div className="kpi-value">{card.value}</div>
          <div className={`kpi-change ${card.positive ? 'positive' : 'negative'}`}>
            {card.change} from last period
          </div>
        </div>
      ))}
    </div>
  );
}
