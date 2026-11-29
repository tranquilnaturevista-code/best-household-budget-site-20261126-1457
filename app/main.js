// The router and the page's wiring. Hash routes keep every page a real link:
//   #/                Dashboard
//   #/transactions    Transactions
//   #/budgets         Budgets
//   #/goals           Goals
//   #/bills           Bills
//   #/reports         Reports
// All buttons and forms work through one delegated listener, so nothing on
// the page is a dead control. window.__shotReady tells a screenshot script
// when the page has finished rendering.

import { store } from './data.js';
import { budgetsView, billsView, dashboard, goalsView, missing, reportsView, transactionsView } from './views.js';

const app = document.getElementById('app');
const filter = { category: '', q: '' };

const ROUTES = [
  { pattern: /^#\/$/, view: () => dashboard() },
  { pattern: /^#\/transactions$/, view: () => transactionsView(filter) },
  { pattern: /^#\/budgets$/, view: () => budgetsView() },
  { pattern: /^#\/goals$/, view: () => goalsView() },
  { pattern: /^#\/bills$/, view: () => billsView() },
  { pattern: /^#\/reports$/, view: () => reportsView() },
];

function currentView() {
  const hash = location.hash || '#/';
  const route = ROUTES.find((r) => r.pattern.test(hash));
  return route ? route.view() : missing();
}

function render() {
  window.__shotReady = false;
  app.innerHTML = currentView();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const active = (location.hash || '#/') === href || (href === '#/' && (location.hash === '' || location.hash === '#/'));
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function toast(message) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const el = document.createElement('p');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'month') {
    store.setMonth(button.dataset.month);
    render();
  } else if (action === 'delete-tx') {
    store.removeTransaction(button.dataset.id);
    render();
    toast('Transaction deleted.');
  } else if (action === 'toggle-bill') {
    store.toggleBillPaid(button.dataset.bill);
    render();
    toast(store.isBillPaid(button.dataset.bill) ? 'Bill marked as paid.' : 'Bill marked as unpaid.');
  } else if (action === 'reset') {
    store.reset();
    render();
    toast('Demo data restored to the original month.');
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.id === 'add-tx') {
    const data = new FormData(form);
    store.addTransaction({
      date: data.get('date'), name: data.get('name'), category: data.get('category'),
      amount: Number(data.get('amount')), note: data.get('note'),
    });
    render();
    toast('Transaction added — totals updated everywhere.');
  } else if (form.id === 'add-goal') {
    const data = new FormData(form);
    store.addGoal({ name: data.get('name'), target: Number(data.get('target')) });
    render();
    toast('New goal created.');
  } else if (form.classList.contains('budget-edit')) {
    const data = new FormData(form);
    store.setBudget(form.dataset.category, Number(data.get('limit')));
    render();
    toast('Budget limit saved.');
  } else if (form.classList.contains('contribute')) {
    const data = new FormData(form);
    store.contribute(form.dataset.goal, Number(data.get('amount')));
    render();
    toast('Money added to the goal.');
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'filter-cat') {
    filter.category = event.target.value;
    render();
    document.getElementById('filter-cat')?.focus();
  } else if (event.target.id === 'filter-q') {
    filter.q = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const again = document.getElementById('filter-q');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  }
});

window.addEventListener('hashchange', render);
render();
