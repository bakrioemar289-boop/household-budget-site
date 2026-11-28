// State and arithmetic for NestEgg.
// The store owns the envelopes, the transactions and the goals, keeps them
// in localStorage when it can, and derives every total from the raw rows
// so no two numbers on the site can disagree.

import { ENVELOPES, TRANSACTIONS, GOALS, INCOME, MONTHS } from './data.js';

const KEY = 'nestegg-state-v1';

function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

function freshState() {
  return {
    envelopes: clone(ENVELOPES),
    transactions: clone(TRANSACTIONS),
    goals: clone(GOALS),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.envelopes)) {
      return freshState();
    }
    return parsed;
  } catch (err) {
    return freshState();
  }
}

function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    // Private mode or a blocked store: the site still works in memory.
  }
}

export const state = load();

export function resetState() {
  const next = freshState();
  state.envelopes = next.envelopes;
  state.transactions = next.transactions;
  state.goals = next.goals;
  save(state);
}

// --- Derived figures. Every total on every page comes from these. ---

export function incomeTotal() {
  return INCOME.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory() {
  const out = {};
  for (const env of state.envelopes) out[env.id] = 0;
  for (const tx of state.transactions) {
    if (out[tx.cat] === undefined) out[tx.cat] = 0;
    out[tx.cat] += tx.amount;
  }
  return out;
}

export function spendingTotal() {
  // Spending is everything except the savings transfer.
  return state.transactions
    .filter((tx) => tx.cat !== 'savings')
    .reduce((sum, tx) => sum + tx.amount, 0);
}

export function savingsTotal() {
  return state.transactions
    .filter((tx) => tx.cat === 'savings')
    .reduce((sum, tx) => sum + tx.amount, 0);
}

export function budgetTotal() {
  return state.envelopes.reduce((sum, env) => sum + env.budget, 0);
}

export function leftToSpend() {
  return incomeTotal() - spendingTotal() - savingsTotal();
}

export function monthRows() {
  // Past months come from data.js; November is computed live so the
  // chart and the dashboard always show the same November.
  const spent = spentByCategory();
  return MONTHS.map((m) => {
    if (m.spent !== null) return m;
    return { ...m, spent: spendingTotal() };
  });
}

export function envelopeRows() {
  const spent = spentByCategory();
  return state.envelopes.map((env) => ({
    ...env,
    spent: spent[env.id] || 0,
    left: env.budget - (spent[env.id] || 0),
  }));
}

// --- Mutations. Each one saves, so a reload keeps the change. ---

export function addTransaction(tx) {
  const id = 't' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  state.transactions.push({ id, ...tx });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  save(state);
  return id;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((tx) => tx.id !== id);
  save(state);
}

export function updateEnvelopeBudget(id, budget) {
  const env = state.envelopes.find((e) => e.id === id);
  if (env) {
    env.budget = budget;
    save(state);
  }
}

export function addEnvelope(label, budget) {
  const id = 'env-' + Date.now().toString(36);
  state.envelopes.push({ id, label, budget, hint: 'Added by the family' });
  save(state);
  return id;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) {
    goal.saved = Math.min(goal.target, goal.saved + amount);
    save(state);
  }
}

export function addGoal(name, target) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, name, target, saved: 0, note: 'Added by the family.' });
  save(state);
  return id;
}

// --- Formatting ---

export function money(n) {
  const sign = n < 0 ? '−$' : '$';
  return sign + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  const sign = n < 0 ? '−$' : '$';
  return sign + Math.abs(Math.round(n)).toLocaleString('en-US');
}

export function pct(n) {
  return Math.round(n * 100) + '%';
}

export function shortDate(iso) {
  const [, m, d] = iso.split('-');
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return names[Number(m) - 1] + ' ' + Number(d);
}
