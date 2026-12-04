import { useId } from 'react';

// Inline SVG line chart — no chart library. series: [{price}] or [number].
export function PriceChart({ series = [], height = 120, className = '', showDots = false }) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const values = series.map((p) => (typeof p === 'number' ? p : p.price));
  if (values.length < 2) return null;
  const w = 300;
  const h = 100;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.01, max - min);
  const pts = values.map((v, i) => ({
    x: Math.round(6 + (i * (w - 12)) / (values.length - 1)),
    y: Math.round(8 + (1 - (v - min) / span) * (h - 16)),
  }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${pts[pts.length - 1].x} ${h} L ${pts[0].x} ${h} Z`;
  const up = values[values.length - 1] >= values[0];
  const color = up ? '#16a34a' : '#dc2626';
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} style={{ height }} role="img" aria-label="Price chart" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`g${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {showDots && pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="2" fill={color} />)}
      <circle cx={last.x} cy={last.y} r="4" fill={color} stroke="var(--color-surface)" strokeWidth="1.5" />
    </svg>
  );
}

export function changePct(series) {
  const values = (series || []).map((p) => (typeof p === 'number' ? p : p.price));
  if (values.length < 2) return 0;
  return ((values[values.length - 1] - values[0]) / values[0]) * 100;
}
export function slicePeriod(series, period) {
  const n = { '1D': 1, '1W': 7, '1M': 30, '3M': 90, All: 9999 }[period] ?? 90;
  return (series || []).slice(-n);
}
