// 2-budget-store.js — the household's state: load, save, and every number
// the pages show. One job: turn transactions + budgets + goals into totals.
// Persistence is localStorage only, so the site works with no network and
// remembers what the family adds. Seed data is copied, never mutated.

import { BUDGET_LIMITS, CATEGORIES, GOALS, SEED_TRANSACTIONS } from './1-household-data.js';

const STORAGE_KEY = 'homeledger-v1';

function cloneSeed() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    limits: { ...BUDGET_LIMITS },
    goals: GOALS.map((g) => ({ ...g })),
  };
}

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !parsed.limits || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const store = loadStored() ?? cloneSeed();

export function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Private mode or a full store: the site still works for this visit.
  }
}

export function resetStore() {
  const fresh = cloneSeed();
  store.transactions = fresh.transactions;
  store.limits = fresh.limits;
  store.goals = fresh.goals;
  saveStore();
}

// ---- the month the family is looking at ("2026-11") ----
export let currentMonth = '2026-11';

export function setMonth(month) {
  currentMonth = month;
}

export function monthLabel(month) {
  const [y, m] = month.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function monthsAvailable() {
  const months = [...new Set(store.transactions.map((t) => t.date.slice(0, 7)))];
  return months.sort();
}

export function transactionsFor(month) {
  return store.transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

// ---- money math for one month ----
export function monthSummary(month) {
  const txns = store.transactions.filter((t) => t.date.startsWith(month));
  let income = 0;
  let spent = 0; // everything out except money moved to savings
  let saved = 0;
  const byCategory = {};
  for (const category of CATEGORIES) byCategory[category.key] = 0;
  for (const t of txns) {
    if (t.amount > 0) {
      income += t.amount;
    } else if (t.category === 'savings') {
      saved += -t.amount;
    } else {
      spent += -t.amount;
      byCategory[t.category] = (byCategory[t.category] ?? 0) + -t.amount;
    }
    if (t.category === 'savings' && t.amount < 0) byCategory.savings += -t.amount;
  }
  return { income, spent, saved, left: income - spent - saved, byCategory, count: txns.length };
}

// ---- budgets: spent vs the limit the family set ----
export function budgetRows(month) {
  const summary = monthSummary(month);
  return CATEGORIES.filter((c) => c.key !== 'income').map((category) => {
    const limit = store.limits[category.key] ?? 0;
    const spent = summary.byCategory[category.key] ?? 0;
    return {
      ...category,
      limit,
      spent,
      remaining: limit - spent,
      pct: limit > 0 ? Math.round((spent / limit) * 100) : 0,
      over: spent > limit,
    };
  });
}

// ---- goals ----
export function goalProgress(goal) {
  return {
    ...goal,
    pct: Math.min(100, Math.round((goal.saved / goal.target) * 100)),
    remaining: Math.max(0, goal.target - goal.saved),
  };
}

export function addToGoal(goalId, amount) {
  const goal = store.goals.find((g) => g.id === goalId);
  if (!goal || amount <= 0) return false;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  const today = currentMonth + '-28';
  store.transactions.push({
    id: `u${Date.now()}`,
    date: today,
    label: `To ${goal.name.toLowerCase()}`,
    category: 'savings',
    amount: -amount,
  });
  saveStore();
  return true;
}

// ---- transactions: add / delete ----
export function addTransaction({ date, label, category, amount }) {
  const value = Number(amount);
  if (!date || !label.trim() || !category || !Number.isFinite(value) || value === 0) return null;
  const txn = { id: `u${Date.now()}`, date, label: label.trim(), category, amount: value };
  store.transactions.push(txn);
  saveStore();
  return txn;
}

export function deleteTransaction(id) {
  const index = store.transactions.findIndex((t) => t.id === id);
  if (index === -1) return false;
  store.transactions.splice(index, 1);
  saveStore();
  return true;
}

// ---- formatting ----
export function money(amount) {
  const sign = amount < 0 ? '−$' : '$';
  return sign + Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyWhole(amount) {
  const sign = amount < 0 ? '−$' : '$';
  return sign + Math.abs(Math.round(amount)).toLocaleString('en-US');
}

export function shortDate(iso) {
  const [, m, d] = iso.split('-').map(Number);
  return new Date(2026, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
