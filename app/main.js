// Boot and routing for NestEgg. Hash routes pick the view; one delegated
// listener on #app handles every button, form and filter on the site.

import { state, addTransaction, deleteTransaction, updateEnvelopeBudget, addEnvelope, addToGoal, addGoal, resetState, toggleBill } from './store.js';
import { dashboardView, budgetView, transactionsView, monthsView, goalsView, insightsView, whatIfHtml } from './views.js';

const app = document.getElementById('app');

// Filter state lives outside the store: it is a view concern, not data.
let txCat = '';
let txQuery = '';

function route() {
  const hash = location.hash || '#/';
  if (hash === '#/' || hash === '') return dashboardView();
  if (hash === '#/budget') return budgetView();
  if (hash.startsWith('#/transactions')) return transactionsView(txCat, txQuery);
  if (hash === '#/months') return monthsView();
  if (hash === '#/goals') return goalsView();
  if (hash === '#/insights') return insightsView();
  return dashboardView();
}

function render() {
  app.innerHTML = route();
  window.scrollTo(0, 0);
}

function rerenderKeepFilters() {
  const cat = document.getElementById('filter-cat');
  const q = document.getElementById('filter-q');
  if (cat) txCat = cat.value;
  if (q) txQuery = q.value;
  render();
  const cat2 = document.getElementById('filter-cat');
  const q2 = document.getElementById('filter-q');
  if (cat2) cat2.value = txCat;
  if (q2) {
    q2.value = txQuery;
    q2.focus();
    q2.setSelectionRange(q2.value.length, q2.value.length);
  }
}

// Recompute the what-if result box in place: the slider and the
// select stay put, so dragging the slider never loses focus.
function refreshWhatIf() {
  const cat = document.getElementById('whatif-cat');
  const cut = document.getElementById('whatif-cut');
  const label = document.getElementById('whatif-cut-label');
  const box = document.getElementById('whatif-result');
  if (!cat || !cut || !box) return;
  if (label) label.textContent = cut.value + '%';
  box.innerHTML = whatIfHtml(cat.value, Number(cut.value));
}

// Budget inputs apply as soon as they change.
app.addEventListener('change', (event) => {
  const input = event.target;
  if (input.dataset.budgetFor) {
    const value = Math.max(0, Number(input.value) || 0);
    updateEnvelopeBudget(input.dataset.budgetFor, value);
    render();
    return;
  }
  if (input.id === 'filter-cat') {
    txCat = input.value;
    render();
  }
  if (input.id === 'whatif-cat') {
    refreshWhatIf();
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'filter-q') {
    txQuery = event.target.value;
    rerenderKeepFilters();
  }
  if (event.target.id === 'whatif-cut') {
    refreshWhatIf();
  }
});

app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'delete-tx') {
    deleteTransaction(btn.dataset.id);
    render();
  }
  if (btn.dataset.action === 'toggle-bill') {
    toggleBill(btn.dataset.id);
    render();
  }
  if (btn.dataset.action === 'reset') {
    if (window.confirm('Reset everything to the sample Alvarez family budget?')) {
      resetState();
      txCat = '';
      txQuery = '';
      render();
    }
  }
});

app.addEventListener('submit', (event) => {
  const form = event.target;
  if (!form.dataset || !form.dataset.form) return;
  event.preventDefault();
  const data = new FormData(form);
  if (form.dataset.form === 'transaction') {
    addTransaction({
      date: data.get('date'),
      desc: String(data.get('desc')).trim(),
      cat: data.get('cat'),
      amount: Number(data.get('amount')),
    });
    txCat = '';
    txQuery = '';
    location.hash = '#/transactions';
  }
  if (form.dataset.form === 'envelope') {
    addEnvelope(String(data.get('label')).trim(), Number(data.get('budget')));
  }
  if (form.dataset.form === 'goal-add') {
    addToGoal(form.dataset.id, Number(data.get('amount')));
  }
  if (form.dataset.form === 'goal-new') {
    addGoal(String(data.get('name')).trim(), Number(data.get('target')));
  }
  render();
});

window.addEventListener('hashchange', render);
render();
