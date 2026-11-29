// Small formatting helpers: money, dates and safe HTML.

export const money = (n) => {
  const sign = n < 0 ? '−' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const money0 = (n) => {
  const sign = n < 0 ? '−' : '';
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
};

export const pct = (n) => `${Math.round(n * 100)}%`;

export function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

export function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A progress bar that reads well at a glance: label, value and a filled track.
export function bar(label, used, limit, color) {
  const ratio = limit > 0 ? Math.min(used / limit, 1) : 0;
  const over = used > limit;
  return `<div class="bar-row">
    <div class="bar-head"><span>${escape(label)}</span><span><strong>${money0(used)}</strong> of ${money0(limit)}</span></div>
    <div class="bar-track"><div class="bar-fill" style="width:${Math.round(ratio * 100)}%;background:${color}"></div></div>
    <div class="bar-foot">${over ? `<span class="over">${money0(used - limit)} over budget</span>` : `<span class="left">${money0(limit - used)} left</span>`}<span>${pct(ratio)}</span></div>
  </div>`;
}
