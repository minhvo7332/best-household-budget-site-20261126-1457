// 3-budget-charts.js — canvas charts, drawn by hand, no library.
// One job: turn numbers into pictures the family can read at a glance.
// Both charts size themselves to their canvas and stay sharp on retina
// screens (devicePixelRatio). They draw nothing from the network.

import { moneyWhole } from './2-budget-store.js';

function fitCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(10, Math.round(rect.width));
  const height = Math.max(10, Math.round(rect.height));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

// Donut: where the month's spending went, with the biggest slice labelled.
export function drawDonut(canvas, slices) {
  const { ctx, width, height } = fitCanvas(canvas);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 8;
  const inner = outer * 0.62;
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet this month', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  // Punch the hole and write the total in the middle.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1f2937';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(moneyWhole(total), cx, cy - 2);
  ctx.fillStyle = '#6b7280';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent', cx, cy + 18);
}

// Grouped bars: income vs spending for each month, tallest bar labelled.
export function drawMonthBars(canvas, months) {
  const { ctx, width, height } = fitCanvas(canvas);
  const pad = { top: 26, right: 8, bottom: 30, left: 8 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spent]));
  const groupW = plotW / months.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  months.forEach((month, i) => {
    const gx = pad.left + i * groupW + groupW / 2;
    const incomeH = (month.income / max) * plotH;
    const spentH = (month.spent / max) * plotH;
    ctx.fillStyle = '#1e7a4c';
    ctx.fillRect(gx - barW - 2, pad.top + plotH - incomeH, barW, incomeH);
    ctx.fillStyle = '#c05621';
    ctx.fillRect(gx + 2, pad.top + plotH - spentH, barW, spentH);
    ctx.fillStyle = '#1f2937';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.fillText(moneyWhole(month.income), gx, pad.top + plotH - incomeH - 6);
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(month.label, gx, height - 10);
  });
  // Legend, drawn once at the top left.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1e7a4c';
  ctx.fillRect(pad.left, 8, 12, 12);
  ctx.fillStyle = '#1f2937';
  ctx.fillText('Money in', pad.left + 17, 18);
  ctx.fillStyle = '#c05621';
  ctx.fillRect(pad.left + 96, 8, 12, 12);
  ctx.fillStyle = '#1f2937';
  ctx.fillText('Money out', pad.left + 113, 18);
}
