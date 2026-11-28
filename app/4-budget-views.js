// 4-budget-views.js — the five pages of the site, as HTML strings.
// One job: turn the store's numbers into pages. Every page is reachable by
// a link, shows real figures, and every button on it works (see
// 5-budget-app.js for the wiring). No page is ever empty or placeholder.

import { CATEGORIES, HOUSEHOLD } from './1-household-data.js';
import {
  budgetRows,
  currentMonth,
  esc,
  goalProgress,
  money,
  moneyWhole,
  monthLabel,
  monthSummary,
  monthsAvailable,
  shortDate,
  store,
  transactionsFor,
} from './2-budget-store.js';

function categoryLabel(key) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

function categoryColor(key) {
  return CATEGORIES.find((c) => c.key === key)?.color ?? '#4a5568';
}

function monthNav() {
  const months = monthsAvailable();
  const i = months.indexOf(currentMonth);
  const prev = i > 0 ? months[i - 1] : null;
  const next = i < months.length - 1 ? months[i + 1] : null;
  return `<nav class="month-nav" aria-label="Choose a month">
    ${prev ? `<a class="month-btn" href="#/month/${prev}">← ${monthLabel(prev)}</a>` : '<span class="month-btn disabled">← Earlier</span>'}
    <strong>${monthLabel(currentMonth)}</strong>
    ${next ? `<a class="month-btn" href="#/month/${next}">${monthLabel(next)} →</a>` : '<span class="month-btn disabled">Later →</span>'}
  </nav>`;
}

function budgetBar(row, big = false) {
  const pct = Math.min(100, row.pct);
  const cls = row.over ? 'bar over' : pct > 85 ? 'bar warm' : 'bar';
  return `<div class="budget-line${big ? ' big' : ''}">
    <div class="budget-head"><span><span class="dot" style="background:${row.color}"></span>${row.label}</span>
    <span>${moneyWhole(row.spent)} of ${moneyWhole(row.limit)}</span></div>
    <div class="${cls}"><span style="width:${pct}%"></span></div>
    <div class="budget-foot">${row.over
      ? `<strong class="over-text">${moneyWhole(-row.remaining)} over budget</strong> — time to pull back`
      : `${moneyWhole(row.remaining)} left · ${row.pct}% used`}</div>
  </div>`;
}

function txnRows(txns) {
  if (txns.length === 0) return '<p class="empty">Nothing here yet — add the first one below.</p>';
  return `<ul class="txn-list">${txns
    .map(
      (t) => `<li>
        <span class="txn-date">${shortDate(t.date)}</span>
        <span class="txn-label">${esc(t.label)}</span>
        <span class="txn-cat" style="--cat:${categoryColor(t.category)}">${categoryLabel(t.category)}</span>
        <span class="txn-amount ${t.amount > 0 ? 'in' : 'out'}">${money(t.amount)}</span>
        <button class="del" data-delete="${t.id}" aria-label="Delete ${esc(t.label)}">×</button>
      </li>`,
    )
    .join('')}</ul>`;
}

// ---- Dashboard: the whole month at a glance ----
export function dashboardPage() {
  const s = monthSummary(currentMonth);
  const rows = budgetRows(currentMonth).filter((r) => r.limit > 0);
  // Savings is money moved, not money spent: the donut and the "biggest
  // budgets" list show spending only, so their totals agree with the hero.
  const spendRows = rows.filter((r) => r.key !== 'savings');
  const topSpend = [...spendRows].sort((a, b) => b.spent - a.spent).slice(0, 5);
  const over = rows.filter((r) => r.over);
  const recent = transactionsFor(currentMonth).slice(0, 6);
  const donutSlices = spendRows.filter((r) => r.spent > 0).map((r) => ({ label: r.label, value: r.spent, color: r.color }));
  const savePct = s.income > 0 ? Math.round(((s.saved + s.left) / s.income) * 100) : 0;
  const insights = [];
  if (over.length > 0) {
    insights.push(`<li><strong>${over.map((r) => r.label).join(' and ')} ${over.length > 1 ? 'are' : 'is'} over budget.</strong> ${over.map((r) => `${r.label} is ${moneyWhole(-r.remaining)} over — cook at home twice more this week and it balances.`).join(' ')}</li>`);
  }
  const groceries = rows.find((r) => r.key === 'groceries');
  if (groceries && !groceries.over) insights.push(`<li><strong>Groceries are on track</strong> — ${moneyWhole(groceries.remaining)} left for the last week of the month.</li>`);
  insights.push(`<li><strong>You're keeping ${savePct}% of what comes in.</strong> ${moneyWhole(s.saved)} already moved to savings, and ${moneyWhole(s.left)} is still unspent.</li>`);
  return `
  <section class="hero">
    <p class="eyebrow">${esc(HOUSEHOLD.name)} · ${monthLabel(currentMonth)}</p>
    <h1>${moneyWhole(s.left)} left after everything</h1>
    <p class="hero-sub">November's money, in one line: <strong>${moneyWhole(s.income)} came in</strong>, <strong>${moneyWhole(s.spent)} went out</strong>, and <strong>${moneyWhole(s.saved)} moved to savings</strong>. Every figure below is live — add a transaction and watch it move.</p>
    ${monthNav()}
    <div class="stat-grid">
      <div class="stat"><span>Money in</span><strong class="in">${moneyWhole(s.income)}</strong><small>2 paydays</small></div>
      <div class="stat"><span>Money out</span><strong class="out">${moneyWhole(s.spent)}</strong><small>${s.count} transactions</small></div>
      <div class="stat"><span>Moved to savings</span><strong>${moneyWhole(s.saved)}</strong><small>3 goals funded</small></div>
      <div class="stat highlight"><span>Left to save</span><strong>${moneyWhole(s.left)}</strong><small>${savePct}% of income kept</small></div>
    </div>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Where November's money went</h2>
      <canvas id="donut" width="520" height="300" role="img" aria-label="Donut chart of spending by category"></canvas>
      <ul class="legend">${donutSlices.map((d) => `<li><span class="dot" style="background:${d.color}"></span>${d.label} — <strong>${moneyWhole(d.value)}</strong></li>`).join('')}</ul>
    </section>
    <section class="card">
      <h2>Budgets — biggest first</h2>
      ${topSpend.map((r) => budgetBar(r)).join('')}
      <p class="card-link"><a href="#/budgets">See all 10 budgets →</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>Savings goals</h2>
      ${store.goals.map((g) => {
        const p = goalProgress(g);
        return `<div class="goal-mini"><div class="goal-head"><strong>${esc(p.name)}</strong><span>${moneyWhole(p.saved)} of ${moneyWhole(p.target)}</span></div>
        <div class="bar"><span style="width:${p.pct}%"></span></div>
        <p>${p.pct}% there — ${moneyWhole(p.remaining)} to go.</p></div>`;
      }).join('')}
      <p class="card-link"><a href="#/goals">Open goals & add money →</a></p>
    </section>
    <section class="card">
      <h2>What this month is telling us</h2>
      <ul class="insights">${insights.join('')}</ul>
      <h2 class="sub">Latest spending</h2>
      ${txnRows(recent)}
      <p class="card-link"><a href="#/transactions">All ${s.count} November transactions →</a></p>
    </section>
  </div>`;
}

// ---- Transactions: the full ledger, filterable, with an add form ----
export function transactionsPage(filter = {}) {
  const all = transactionsFor(currentMonth);
  const cats = CATEGORIES.filter((c) => c.key !== 'income');
  let shown = all;
  if (filter.category) shown = shown.filter((t) => t.category === filter.category);
  if (filter.q) shown = shown.filter((t) => t.label.toLowerCase().includes(filter.q.toLowerCase()));
  const totalOut = shown.filter((t) => t.amount < 0 && t.category !== 'savings').reduce((s, t) => s - t.amount, 0);
  const totalSaved = shown.filter((t) => t.amount < 0 && t.category === 'savings').reduce((s, t) => s - t.amount, 0);
  const totalIn = shown.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p>Every dollar in and out, ${monthLabel(currentMonth)}. ${all.length} entries — ${moneyWhole(totalIn)} in, ${moneyWhole(totalOut)} out${totalSaved > 0 ? `, ${moneyWhole(totalSaved)} to savings` : ''}.</p>
    ${monthNav()}
  </section>
  <section class="card">
    <form id="filter-form" class="filters">
      <label>Category
        <select name="category">
          <option value="">All categories</option>
          ${cats.map((c) => `<option value="${c.key}"${filter.category === c.key ? ' selected' : ''}>${c.label}</option>`).join('')}
          <option value="income"${filter.category === 'income' ? ' selected' : ''}>Income</option>
        </select>
      </label>
      <label>Search
        <input type="search" name="q" placeholder="e.g. GreenMart" value="${esc(filter.q ?? '')}">
      </label>
      <button type="submit">Filter</button>
      <a class="btn-ghost" href="#/transactions">Clear</a>
    </form>
    ${txnRows(shown)}
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" name="date" value="${currentMonth}-28" required></label>
      <label>What was it? <input type="text" name="label" placeholder="e.g. GreenMart — weekly shop" required></label>
      <label>Category
        <select name="category">
          ${cats.map((c) => `<option value="${c.key}">${c.label}</option>`).join('')}
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount ($) <input type="number" name="amount" step="0.01" placeholder="Use a minus for spending, e.g. -42.50" required></label>
      <button type="submit">Add it to the ledger</button>
      <p class="form-note">It saves in this browser and updates the dashboard, budgets and reports at once.</p>
    </form>
  </section>`;
}

// ---- Budgets: every category's limit, spent, and room left ----
export function budgetsPage() {
  const rows = budgetRows(currentMonth);
  const spendRows = rows.filter((r) => r.key !== 'savings');
  const savingsRow = rows.find((r) => r.key === 'savings');
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalSpent = spendRows.reduce((s, r) => s + r.spent, 0);
  return `
  <section class="page-head">
    <h1>Budgets for ${monthLabel(currentMonth)}</h1>
    <p>The limits the family agreed on: <strong>${moneyWhole(totalSpent)} spent${savingsRow ? ` and ${moneyWhole(savingsRow.spent)} moved to savings` : ''}, of ${moneyWhole(totalLimit)} planned</strong>. Change a limit and the dashboard follows.</p>
    ${monthNav()}
  </section>
  <section class="card">
    ${rows.map((r) => `<div class="budget-edit">
      ${budgetBar(r, true)}
      <form class="limit-form" data-category="${r.key}">
        <label>Monthly limit ($) <input type="number" name="limit" min="0" step="10" value="${r.limit}"></label>
        <button type="submit">Save limit</button>
      </form>
    </div>`).join('')}
  </section>
  <section class="card tip">
    <h2>How the Riveras set a budget</h2>
    <p>Fixed costs first (rent, utilities, insurance), then food, then everything else gets what's left. A budget is a plan, not a punishment — when Health ran over in November, the family moved $40 from Fun rather than pretending it didn't happen. <a href="#/reports">See the four-month picture →</a></p>
  </section>`;
}

// ---- Goals: the three things the family is saving for ----
export function goalsPage() {
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p>Three things worth waiting for. Adding money moves it from this month's leftover into the goal — the dashboard updates with it.</p>
  </section>
  <div class="grid-3">
  ${store.goals.map((g) => {
    const p = goalProgress(g);
    return `<section class="card goal-card">
      <h2>${esc(p.name)}</h2>
      <p class="goal-note">${esc(p.note)}</p>
      <p class="goal-big">${moneyWhole(p.saved)} <span>of ${moneyWhole(p.target)}</span></p>
      <div class="bar big-bar"><span style="width:${p.pct}%"></span></div>
      <p><strong>${p.pct}% there</strong> — ${moneyWhole(p.remaining)} to go.</p>
      <div class="goal-add">
        ${[25, 50, 100].map((a) => `<button data-goal="${p.id}" data-amount="${a}">Add $${a}</button>`).join('')}
      </div>
    </section>`;
  }).join('')}
  </div>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="goal-form" class="add-form">
      <label>Goal name <input type="text" name="name" placeholder="e.g. Sofia's bike" required></label>
      <label>Target ($) <input type="number" name="target" min="1" step="10" placeholder="500" required></label>
      <label>Already saved ($) <input type="number" name="saved" min="0" step="10" value="0"></label>
      <button type="submit">Create goal</button>
    </form>
  </section>`;
}

// ---- Reports: the four-month picture ----
export function reportsPage() {
  const months = monthsAvailable().map((m) => {
    const s = monthSummary(m);
    return { label: monthLabel(m).split(' ')[0].slice(0, 3), income: s.income, spent: s.spent, saved: s.saved };
  });
  const rows = budgetRows(currentMonth).filter((r) => r.spent > 0).sort((a, b) => b.spent - a.spent);
  const s = monthSummary(currentMonth);
  const avgSpent = Math.round(months.reduce((sum, m) => sum + m.spent, 0) / months.length);
  const bestMonth = [...months].sort((a, b) => a.spent - b.spent)[0];
  return `
  <section class="page-head">
    <h1>Reports</h1>
    <p>Four months of the Rivera budget, August to November 2026. Average month out: <strong>${moneyWhole(avgSpent)}</strong>. Cheapest month so far: <strong>${bestMonth.label}</strong> at ${moneyWhole(bestMonth.spent)}.</p>
  </section>
  <section class="card">
    <h2>Money in vs money out, by month</h2>
    <canvas id="bars" width="900" height="300" role="img" aria-label="Bar chart of income versus spending by month"></canvas>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Biggest spending, ${monthLabel(currentMonth)}</h2>
      <ol class="ranked">${rows.map((r) => `<li><span class="dot" style="background:${r.color}"></span>${r.label} — <strong>${moneyWhole(r.spent)}</strong> <small>(${r.pct}% of its budget)</small></li>`).join('')}</ol>
    </section>
    <section class="card">
      <h2>Month by month</h2>
      <table class="month-table">
        <thead><tr><th>Month</th><th>In</th><th>Out</th><th>Saved</th><th>Left</th></tr></thead>
        <tbody>${months.map((m) => `<tr><td>${m.label}</td><td>${moneyWhole(m.income)}</td><td>${moneyWhole(m.spent)}</td><td>${moneyWhole(m.saved)}</td><td><strong>${moneyWhole(m.income - m.spent - m.saved)}</strong></td></tr>`).join('')}</tbody>
      </table>
      <p class="card-link"><a href="#/transactions">Open the ledger →</a></p>
    </section>
  </div>
  <section class="card tip">
    <h2>What four months say</h2>
    <p>Rent never moves — it's the anchor. Groceries are the lever: the weeks the family shops with a list come in about $30 cheaper. November kept ${moneyWhole(s.left + s.saved)} of ${moneyWhole(s.income)} (${Math.round(((s.left + s.saved) / s.income) * 100)}%), the best month yet, because the vacation and car funds were paid first, on payday, instead of with whatever was left.</p>
  </section>`;
}

export function notFoundPage() {
  return `<section class="page-head"><h1>That page isn't in the budget</h1>
  <p>HomeLedger has five pages — dashboard, transactions, budgets, goals and reports. <a href="#/">Back to the dashboard →</a></p></section>`;
}
