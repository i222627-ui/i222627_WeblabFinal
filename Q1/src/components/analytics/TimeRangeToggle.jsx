import { useDashboard } from '../../context/DashboardContext';

const TIME_RANGES = ['12 months', '30 days', '7 days', '24 hours'];

export default function TimeRangeToggle() {
  const { timeRange, setTimeRange } = useDashboard();

  return (
    <div className="time-toggle">
      {TIME_RANGES.map((range) => (
        <button
          key={range}
          type="button"
          className={timeRange === range ? 'active' : ''}
          onClick={() => setTimeRange(range)}
        >
          {range}
        </button>
      ))}
    </div>
  );
}
