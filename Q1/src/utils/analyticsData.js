const TIME_RANGE_CONFIG = {
  '12 months': { points: 12, label: 'month', max: 15000 },
  '30 days': { points: 30, label: 'day', max: 12000 },
  '7 days': { points: 7, label: 'day', max: 8000 },
  '24 hours': { points: 24, label: 'hour', max: 3000 },
};

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateAnalyticsData(timeRange) {
  const config = TIME_RANGE_CONFIG[timeRange] ?? TIME_RANGE_CONFIG['30 days'];
  const barChartData = Array.from({ length: config.points }, (_, i) => ({
    name: `${config.label} ${i + 1}`,
    visitors: randomBetween(config.max * 0.3, config.max),
  }));

  const activeUsersData = Array.from({ length: Math.min(config.points, 12) }, (_, i) => ({
    name: `${i + 1}`,
    users: randomBetween(200, 600),
  }));

  const kpiMultipliers = {
    '12 months': 1,
    '30 days': 0.35,
    '7 days': 0.12,
    '24 hours': 0.04,
  };
  const multiplier = kpiMultipliers[timeRange] ?? 0.35;

  return {
    barChartData,
    activeUsersData,
    kpis: {
      uniqueVisitors: `${(24.7 * multiplier).toFixed(1)}K`,
      totalPageviews: `${(55.9 * multiplier).toFixed(1)}K`,
      bounceRate: `${randomBetween(48, 58)}%`,
      visitDuration: `${randomBetween(2, 4)}m ${randomBetween(10, 59)}s`,
    },
  };
}

export function getDeviceSessions() {
  return [
    { name: 'Desktop', value: 45, color: '#465fff' },
    { name: 'Mobile', value: 38, color: '#7592ff' },
    { name: 'Tablet', value: 17, color: '#c2d6ff' },
  ];
}

export function getCategoryPerformance(products) {
  const categoryMap = {};

  products.forEach((product) => {
    const category = product.category ?? 'Other';
    if (!categoryMap[category]) {
      categoryMap[category] = { category, totalValue: 0, totalStock: 0, count: 0 };
    }
    categoryMap[category].totalValue += product.price ?? 0;
    categoryMap[category].totalStock += product.stock ?? 0;
    categoryMap[category].count += 1;
  });

  return Object.values(categoryMap)
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, 6);
}
