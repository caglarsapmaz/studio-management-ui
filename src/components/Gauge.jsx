// 3/4 halka gösterge: value / total oranını yüzde olarak çizer.
export default function Gauge({ value, total, unit }) {
  const percent = total === 0 ? 0 : Math.round((value / total) * 100);

  return (
    <div className="gauge">
      <svg viewBox="0 0 120 104" aria-hidden="true">
        <defs>
          <linearGradient id="gauge-fill" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f9c9ac" />
            <stop offset="1" stopColor="#ef9a72" />
          </linearGradient>
        </defs>
        <path
          className="gauge-track"
          d="M26.06 93.94A48 48 0 1 1 93.94 93.94"
          pathLength="100"
        />
        <path
          className="gauge-value"
          d="M26.06 93.94A48 48 0 1 1 93.94 93.94"
          pathLength="100"
          strokeDasharray={`${percent} 100`}
        />
      </svg>
      <p className="gauge-label">
        <strong>%{percent}</strong>
        <span>
          {value}/{total} {unit}
        </span>
      </p>
    </div>
  );
}
