// Charts drawn with plain SVG — no library, no network.
// Both helpers return an SVG string; views.js drops them into the page.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Donut of spending by category. `rows` is [{label, value, colour}].
// The centre carries the total, and the legend beside it lists each slice.
export function donutChart(rows, totalLabel) {
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  if (total <= 0) {
    return '<p class="muted">No spending yet this month.</p>';
  }
  const cx = 110, cy = 110, r = 82, hole = 52;
  let angle = -Math.PI / 2;
  const slices = [];
  for (const row of rows) {
    if (row.value <= 0) continue;
    const frac = row.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ix1 = cx + hole * Math.cos(a1), iy1 = cy + hole * Math.sin(a1);
    const ix0 = cx + hole * Math.cos(a0), iy0 = cy + hole * Math.sin(a0);
    slices.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${hole} ${hole} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${row.colour}"><title>${esc(row.label)}: $${row.value.toFixed(2)}</title></path>`,
    );
  }
  const legend = rows
    .filter((r) => r.value > 0)
    .map(
      (r) =>
        `<li><span class="dot" style="background:${r.colour}"></span>${esc(r.label)} <b>$${r.value.toFixed(2)}</b> <span class="muted">${Math.round((r.value / total) * 100)}%</span></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Spending by category">
      ${slices.join('')}
      <text x="110" y="104" text-anchor="middle" class="donut-total">$${total.toLocaleString('en-US', { maximumFractionDigits: 0 })}</text>
      <text x="110" y="126" text-anchor="middle" class="donut-label">${esc(totalLabel)}</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Grouped bars: income (green) vs spending (amber) per month.
// `rows` is [{label, income, spent}]; values are dollars.
export function incomeBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent))) * 1.1;
  const W = 640, H = 260, base = 220, top = 16;
  const groupW = W / rows.length;
  const barW = Math.min(34, (groupW - 28) / 2);
  const scale = (v) => base - (v / max) * (base - top);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Income versus spending by month">`;
  svg += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" class="axis"/>`;
  rows.forEach((r, i) => {
    const gx = i * groupW + groupW / 2;
    const ih = scale(r.income), sh = scale(r.spent);
    svg += `<rect x="${(gx - barW - 3).toFixed(1)}" y="${ih.toFixed(1)}" width="${barW}" height="${(base - ih).toFixed(1)}" fill="#1d4d3b" rx="3"><title>${esc(r.label)} income $${r.income}</title></rect>`;
    svg += `<rect x="${(gx + 3).toFixed(1)}" y="${sh.toFixed(1)}" width="${barW}" height="${(base - sh).toFixed(1)}" fill="#e8a13c" rx="3"><title>${esc(r.label)} spending $${r.spent.toFixed(2)}</title></rect>`;
    svg += `<text x="${gx.toFixed(1)}" y="${base + 20}" text-anchor="middle" class="chart-label">${esc(r.label)}</text>`;
    svg += `<text x="${gx.toFixed(1)}" y="${Math.min(ih, sh) - 8}" text-anchor="middle" class="chart-value">$${Math.round(r.spent).toLocaleString('en-US')}</text>`;
  });
  svg += '</svg>';
  return `<div class="bars">${svg}
    <p class="chart-key"><span class="dot" style="background:#1d4d3b"></span> Income
    <span class="dot" style="background:#e8a13c"></span> Spending</p></div>`;
}
