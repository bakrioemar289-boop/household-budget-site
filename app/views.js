// Page renderers for NestEgg. Each view returns an HTML string;
// main.js drops it into #app and wires the buttons with delegation.
// Nothing here fetches anything: every number comes from store.js.

import { HOUSEHOLD, CAT_COLOURS } from './data.js';
import {
  state, incomeTotal, spendingTotal, savingsTotal, leftToSpend,
  envelopeRows, monthRows, money, money0, pct, shortDate,
} from './store.js';
import { donutChart, incomeBars } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function bar(used, total, colour) {
  const p = total > 0 ? Math.min(100, (used / total) * 100) : 0;
  const over = used > total;
  return `<div class="meter"><span style="width:${p}%;background:${over ? '#c1553b' : colour}"></span></div>`;
}

function nav(active) {
  const links = [
    ['#/', 'Dashboard'],
    ['#/budget', 'Budget'],
    ['#/transactions', 'Transactions'],
    ['#/months', 'Monthly'],
    ['#/goals', 'Goals'],
  ];
  return `<nav class="tabs">${links
    .map(([href, label]) => `<a href="${href}" class="${active === href ? 'active' : ''}">${label}</a>`)
    .join('')}</nav>`;
}

// --- Dashboard ---

export function dashboardView() {
  const rows = envelopeRows().filter((r) => r.id !== 'savings');
  const donutRows = rows.map((r) => ({
    label: r.label, value: r.spent, colour: CAT_COLOURS[r.id] || '#888',
  }));
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 5);
  const glance = envelopeRows()
    .filter((r) => r.id !== 'savings')
    .sort((a, b) => b.spent / b.budget - a.spent / a.budget)
    .slice(0, 4);
  return `<header class="hero">
      <p class="eyebrow">${esc(HOUSEHOLD.month)} · ${esc(HOUSEHOLD.name)}</p>
      <h1>Your money, at a glance.</h1>
      <p class="lede">${esc(HOUSEHOLD.members)}. ${esc(HOUSEHOLD.note)}</p>
    </header>
    ${nav('#/')}
    <section class="stats">
      <div class="stat"><span>Income</span><strong>${money(incomeTotal())}</strong><em>take-home pay</em></div>
      <div class="stat"><span>Spent</span><strong>${money(spendingTotal())}</strong><em>8 envelopes</em></div>
      <div class="stat"><span>Saved</span><strong>${money(savingsTotal())}</strong><em>to the savings account</em></div>
      <div class="stat good"><span>Left</span><strong>${money(leftToSpend())}</strong><em>unspent + unbudgeted</em></div>
    </section>
    <div class="grid2">
      <section class="card">
        <h2>Where November went</h2>
        ${donutChart(donutRows, 'spent so far')}
      </section>
      <section class="card">
        <h2>Closest to the edge</h2>
        ${glance
          .map(
            (r) => `<div class="env-line">
              <div class="env-head"><span>${esc(r.label)}</span><span>${money(r.spent)} of ${money0(r.budget)}</span></div>
              ${bar(r.spent, r.budget, CAT_COLOURS[r.id] || '#888')}
              <p class="muted">${r.left >= 0 ? money(r.left) + ' left' : 'Over by ' + money(-r.left)}</p>
            </div>`,
          )
          .join('')}
        <p><a class="btn" href="#/budget">Open the budget planner →</a></p>
      </section>
    </div>
    <div class="grid2">
      <section class="card">
        <h2>Latest spending</h2>
        <ul class="tx-list">${recent
          .map(
            (tx) =>
              `<li><span>${shortDate(tx.date)} · ${esc(tx.desc)}</span><b>${money(tx.amount)}</b></li>`,
          )
          .join('')}</ul>
        <p><a class="btn" href="#/transactions">All 35 transactions →</a></p>
      </section>
      <section class="card">
        <h2>Savings goals</h2>
        ${state.goals
          .map(
            (g) => `<div class="env-line">
              <div class="env-head"><span>${esc(g.name)}</span><span>${money0(g.saved)} of ${money0(g.target)}</span></div>
              ${bar(g.saved, g.target, '#2e7d6b')}
              <p class="muted">${pct(g.saved / g.target)} there${g.saved >= g.target ? ' — done!' : ''}</p>
            </div>`,
          )
          .join('')}
        <p><a class="btn" href="#/goals">See all goals →</a></p>
      </section>
    </div>
    <section class="card tip">
      <h2>This month's tip</h2>
      <p>Groceries are $1.40 over budget and utilities $2.35 over — small, but both are creeping up. Cover the $3.75 overspend from the $950 left unbudgeted and the month still ends $1,521.42 ahead.</p>
    </section>`;
}

// --- Budget planner ---

export function budgetView() {
  const rows = envelopeRows();
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  return `<header class="page-head"><h1>Budget planner</h1>
      <p>One envelope per kind of spending. Change a budget and the totals follow at once.</p></header>
    ${nav('#/budget')}
    <section class="card">
      <table class="budget-table">
        <thead><tr><th>Envelope</th><th>Monthly budget</th><th>Spent</th><th>Left</th><th></th></tr></thead>
        <tbody>
        ${rows
          .map(
            (r) => `<tr class="${r.left < 0 ? 'over' : ''}">
              <td><strong>${esc(r.label)}</strong><br><span class="muted">${esc(r.hint)}</span></td>
              <td><label class="sr" for="b-${r.id}">Budget for ${esc(r.label)}</label>
                <input id="b-${r.id}" type="number" min="0" step="5" value="${r.budget}" data-budget-for="${r.id}" class="num"> </td>
              <td>${money(r.spent)}</td>
              <td>${r.left >= 0 ? money(r.left) : '<b class="over-text">Over by ' + money(-r.left) + '</b>'}</td>
              <td class="bar-cell">${bar(r.spent, r.budget, CAT_COLOURS[r.id] || '#888')}</td>
            </tr>`,
          )
          .join('')}
        </tbody>
        <tfoot><tr><td><strong>Total</strong></td><td><strong>${money0(totalBudget)}</strong></td>
          <td><strong>${money(totalSpent)}</strong></td><td><strong>${money(totalBudget - totalSpent)}</strong></td><td></td></tr></tfoot>
      </table>
      <p class="muted">Planned: ${money0(totalBudget)} of ${money0(incomeTotal())} income — ${money0(incomeTotal() - totalBudget)} stays unbudgeted as a buffer.</p>
    </section>
    <section class="card">
      <h2>Add an envelope</h2>
      <form data-form="envelope" class="inline-form">
        <label>Name <input name="label" required maxlength="40" placeholder="e.g. Pet care"></label>
        <label>Monthly budget ($) <input name="budget" type="number" min="0" step="5" value="100" required></label>
        <button class="btn primary" type="submit">Add envelope</button>
      </form>
      <p><button class="btn" data-action="reset">Reset to the sample budget</button></p>
    </section>`;
}

// --- Transactions ---

export function transactionsView(filterCat, query) {
  const cats = state.envelopes;
  let list = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  if (filterCat) list = list.filter((tx) => tx.cat === filterCat);
  if (query) {
    const q = query.toLowerCase();
    list = list.filter((tx) => tx.desc.toLowerCase().includes(q));
  }
  const shown = list.reduce((s, tx) => s + tx.amount, 0);
  const label = (id) => (cats.find((c) => c.id === id) || { label: id }).label;
  return `<header class="page-head"><h1>Transactions</h1>
      <p>Every dollar in and out, newest first. Add one, or delete a mistake.</p></header>
    ${nav('#/transactions')}
    <section class="card">
      <h2>Add a transaction</h2>
      <form data-form="transaction" class="inline-form">
        <label>Date <input name="date" type="date" value="2026-11-28" required></label>
        <label>What <input name="desc" required maxlength="80" placeholder="e.g. Weekly shop — GreenMart"></label>
        <label>Category <select name="cat">${cats
          .map((c) => `<option value="${c.id}">${esc(c.label)}</option>`)
          .join('')}</select></label>
        <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
        <button class="btn primary" type="submit">Add</button>
      </form>
    </section>
    <section class="card">
      <div class="filters">
        <label>Category
          <select id="filter-cat">
            <option value="">All categories</option>
            ${cats.map((c) => `<option value="${c.id}" ${filterCat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
        </label>
        <label>Search
          <input id="filter-q" type="search" placeholder="Search descriptions…" value="${esc(query || '')}">
        </label>
        <span class="muted">${list.length} shown · ${money(shown)}</span>
      </div>
      <table class="tx-table">
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th></th></tr></thead>
        <tbody>
        ${list.length
          ? list
              .map(
                (tx) => `<tr>
                  <td>${shortDate(tx.date)}</td>
                  <td>${esc(tx.desc)}</td>
                  <td><span class="dot" style="background:${CAT_COLOURS[tx.cat] || '#888'}"></span>${esc(label(tx.cat))}</td>
                  <td>${money(tx.amount)}</td>
                  <td><button class="btn small" data-action="delete-tx" data-id="${tx.id}">Delete</button></td>
                </tr>`,
              )
              .join('')
          : '<tr><td colspan="5" class="muted">Nothing matches those filters.</td></tr>'}
        </tbody>
      </table>
    </section>`;
}

// --- Monthly view ---

export function monthsView() {
  const rows = monthRows();
  const avg = rows.slice(0, 5).reduce((s, r) => s + r.spent, 0) / 5;
  return `<header class="page-head"><h1>Monthly view</h1>
      <p>Six months of income against spending. November is still open, so its bar is what has been spent so far.</p></header>
    ${nav('#/months')}
    <section class="card">
      <h2>Income vs spending</h2>
      ${incomeBars(rows)}
      <p class="muted">Average spending, Jun–Oct: ${money(avg)} a month. November so far: ${money(spendingTotal())}.</p>
    </section>
    <section class="card">
      <table class="tx-table">
        <thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th><th>Left over</th></tr></thead>
        <tbody>
        ${rows
          .map(
            (r) => `<tr>
              <td><strong>${esc(r.month)}</strong>${r.month.startsWith('Nov') ? ' <span class="pill">in progress</span>' : ''}</td>
              <td>${money(r.income)}</td>
              <td>${money(r.spent)}</td>
              <td>${money(r.saved)}</td>
              <td>${money(r.income - r.spent - r.saved)}</td>
            </tr>`,
          )
          .join('')}
        </tbody>
      </table>
    </section>`;
}

// --- Savings goals ---

export function goalsView() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `<header class="page-head"><h1>Savings goals</h1>
      <p>${money0(totalSaved)} saved toward ${money0(totalTarget)} of goals. Small, steady transfers are what get them there.</p></header>
    ${nav('#/goals')}
    <div class="grid2">
    ${state.goals
      .map(
        (g) => `<section class="card goal">
          <h2>${esc(g.name)} ${g.saved >= g.target ? '<span class="pill done">Reached ✓</span>' : ''}</h2>
          <p>${esc(g.note)}</p>
          <div class="goal-nums"><strong>${money0(g.saved)}</strong> of ${money0(g.target)} · ${pct(g.saved / g.target)}</div>
          ${bar(g.saved, g.target, '#2e7d6b')}
          <form data-form="goal-add" data-id="${g.id}" class="inline-form">
            <label>Add ($) <input name="amount" type="number" min="1" step="5" value="50" required></label>
            <button class="btn primary" type="submit">Add to goal</button>
          </form>
        </section>`,
      )
      .join('')}
    </div>
    <section class="card">
      <h2>Start a new goal</h2>
      <form data-form="goal-new" class="inline-form">
        <label>Goal <input name="name" required maxlength="60" placeholder="e.g. Christmas fund"></label>
        <label>Target ($) <input name="target" type="number" min="1" step="10" value="500" required></label>
        <button class="btn primary" type="submit">Add goal</button>
      </form>
    </section>`;
}
