// Charts drawn as inline SVG, from the household's own figures — no library,
// no network. Every chart is a pure function of its data, so the site stays
// fast and the first load stays small.

import { money0 } from './format.js';

// Donut: one slice per category, with a legend the reader can follow.
export function donut(slices, size = 220) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  let angle = -Math.PI / 2;
  const paths = slices.map((s) => {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${money0(s.value)}</title></path>`;
  }).join('');
  const legend = slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${money0(s.value)}</b></li>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut">
      ${paths}<circle cx="${cx}" cy="${cy}" r="${inner}" fill="var(--paper)"/>
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${money0(total)}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-cap">spent this month</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Vertical bars: one per month, income against spending.
export function monthBars(months, width = 560, height = 220) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent]), 1);
  const pad = 34, gap = 14;
  const bw = (width - pad * 2 - gap * (months.length - 1)) / months.length / 2 - 3;
  const base = height - 26;
  const scale = (v) => (v / max) * (height - 60);
  let x = pad;
  const bars = months.map((m) => {
    const ih = scale(m.income), sh = scale(m.spent);
    const out = `<rect x="${x.toFixed(1)}" y="${(base - ih).toFixed(1)}" width="${bw}" height="${ih.toFixed(1)}" rx="3" fill="#1f5c46"><title>${m.label} income ${money0(m.income)}</title></rect>
      <rect x="${(x + bw + 3).toFixed(1)}" y="${(base - sh).toFixed(1)}" width="${bw}" height="${sh.toFixed(1)}" rx="3" fill="#e8a13c"><title>${m.label} spent ${money0(m.spent)}</title></rect>
      <text x="${(x + bw).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${m.label}</text>`;
    x += bw * 2 + 3 + gap;
    return out;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income and spending by month" class="bars">
    <line x1="${pad}" y1="${base}" x2="${width - pad}" y2="${base}" stroke="var(--line)" stroke-width="1"/>
    ${bars}
  </svg>
  <p class="chart-key"><span class="key"><i style="background:#1f5c46"></i>Income</span><span class="key"><i style="background:#e8a13c"></i>Spent</span></p>`;
}

// A thin sparkline for the dashboard's savings trend.
export function sparkline(values, width = 260, height = 64) {
  const max = Math.max(...values, 1), min = Math.min(...values, 0);
  const range = max - min || 1;
  const padX = 6;
  const step = (width - padX * 2) / (values.length - 1);
  const x = (i) => padX + i * step;
  const y = (v) => height - 6 - ((v - min) / range) * (height - 14);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Savings trend" class="spark">
    <polyline points="${pts}" fill="none" stroke="#1f5c46" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${values.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#e8a13c"><title>${money0(v)}</title></circle>`).join('')}
  </svg>`;
}
