// 5-budget-app.js — the router and the wiring. One job: read the address,
// show the right page, and make every control on it do what it says.
// Pages render from 4-budget-views.js; charts draw from 3-budget-charts.js;
// numbers come from 2-budget-store.js. window.__shotReady tells a
// screenshot script the page has finished rendering.

import { CATEGORIES } from './1-household-data.js';
import { drawDonut, drawMonthBars } from './3-budget-charts.js';
import {
  addToGoal,
  addTransaction,
  budgetRows,
  currentMonth,
  deleteTransaction,
  goalProgress,
  moneyWhole,
  monthSummary,
  monthsAvailable,
  saveStore,
  setMonth,
  store,
} from './2-budget-store.js';
import { budgetsPage, dashboardPage, goalsPage, notFoundPage, reportsPage, transactionsPage } from './4-budget-views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

function drawCharts(route) {
  const donut = document.getElementById('donut');
  if (donut) {
    // Spending only — savings is money moved, not money spent (same rule
    // as the dashboard view's legend, so the chart and the text agree).
    const rows = budgetRows(currentMonth).filter((r) => r.spent > 0 && r.key !== 'savings');
    drawDonut(donut, rows.map((r) => ({ label: r.label, value: r.spent, color: r.color })));
  }
  const bars = document.getElementById('bars');
  if (bars) {
    const months = monthsAvailable().map((m) => {
      const s = monthSummary(m);
      return { label: m.slice(5) === '08' ? 'Aug' : m.slice(5) === '09' ? 'Sep' : m.slice(5) === '10' ? 'Oct' : 'Nov', income: s.income, spent: s.spent };
    });
    drawMonthBars(bars, months);
  }
}

function markNav(route) {
  for (const a of navLinks) {
    const href = a.getAttribute('href');
    const active = route === 'dashboard' ? href === '#/' : href === `#/${route}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

function wirePage(route, filter) {
  // Delete buttons on any transaction list.
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (deleteTransaction(btn.dataset.delete)) render();
    });
  });
  // Filter form (transactions page).
  const filterForm = document.getElementById('filter-form');
  if (filterForm) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(filterForm);
      const params = new URLSearchParams();
      if (data.get('category')) params.set('category', data.get('category'));
      if (data.get('q')) params.set('q', data.get('q'));
      location.hash = `#/transactions${params.toString() ? `?${params}` : ''}`;
    });
  }
  // Add-transaction form.
  const addForm = document.getElementById('add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      const txn = addTransaction({
        date: data.get('date'),
        label: data.get('label'),
        category: data.get('category'),
        amount: data.get('amount'),
      });
      if (txn) {
        setMonth(txn.date.slice(0, 7));
        location.hash = '#/transactions';
        render();
      }
    });
  }
  // Budget limit forms.
  app.querySelectorAll('.limit-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const limit = Number(new FormData(form).get('limit'));
      if (Number.isFinite(limit) && limit >= 0) {
        store.limits[form.dataset.category] = limit;
        saveStore();
        render();
      }
    });
  });
  // Goal "add money" buttons.
  app.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (addToGoal(btn.dataset.goal, Number(btn.dataset.amount))) render();
    });
  });
  // New-goal form.
  const goalForm = document.getElementById('goal-form');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(goalForm);
      const name = String(data.get('name') ?? '').trim();
      const target = Number(data.get('target'));
      const saved = Number(data.get('saved') ?? 0);
      if (!name || !Number.isFinite(target) || target <= 0) return;
      store.goals.push({ id: `g${Date.now()}`, name, note: 'A new goal the family just set.', target, saved: Math.max(0, saved) });
      saveStore();
      render();
    });
  }
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, params: new URLSearchParams(query ?? '') };
}

export function render() {
  window.__shotReady = false;
  const { parts, params } = parseHash();
  let route = parts[0] ?? '';
  let html;
  let title;
  if (parts[0] === 'month' && parts[1]) {
    setMonth(parts[1]);
    route = 'dashboard';
  }
  const filter = { category: params.get('category') ?? '', q: params.get('q') ?? '' };
  if (route === '' || route === 'dashboard') {
    html = dashboardPage();
    title = 'HomeLedger — the Rivera family budget';
  } else if (route === 'transactions') {
    html = transactionsPage(filter);
    title = 'Transactions | HomeLedger';
  } else if (route === 'budgets') {
    html = budgetsPage();
    title = 'Budgets | HomeLedger';
  } else if (route === 'goals') {
    html = goalsPage();
    title = 'Savings goals | HomeLedger';
  } else if (route === 'reports') {
    html = reportsPage();
    title = 'Reports | HomeLedger';
  } else {
    html = notFoundPage();
    title = 'Not found | HomeLedger';
  }
  document.title = title;
  app.innerHTML = html;
  markNav(route === '' ? 'dashboard' : route);
  drawCharts(route);
  wirePage(route, filter);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
