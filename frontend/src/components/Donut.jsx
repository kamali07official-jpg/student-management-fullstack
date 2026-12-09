import { PALETTE } from '../utils.js';

// Pure SVG donut chart, no chart library needed
export default function Donut({ data, total }) {
  let offset = 25;
  return (
    <svg viewBox="0 0 42 42" className="donut" role="img" aria-label="Students by department">
      <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#e3e9e2" strokeWidth="6" />
      {data.map((d, i) => {
        const pct = (d.count / total) * 100;
        const el = (
          <circle key={d.department} cx="21" cy="21" r="15.9155" fill="none" stroke={PALETTE[i % PALETTE.length]}
            strokeWidth="6" strokeDasharray={`${Math.max(pct - 0.6, 0.1)} ${100 - Math.max(pct - 0.6, 0.1)}`} strokeDashoffset={offset} />
        );
        offset -= pct;
        return el;
      })}
      <text x="21" y="22.5" textAnchor="middle" className="donut-n">{total}</text>
      <text x="21" y="27" textAnchor="middle" className="donut-l">students</text>
    </svg>
  );
}
