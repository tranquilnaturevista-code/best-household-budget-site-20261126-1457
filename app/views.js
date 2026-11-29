// One function per page. Each returns the page's HTML from the store's state,
// so every figure on screen is a real figure from the household's own data.

import { BILLS, CATEGORIES, GOALS, INCOME, MONTHS, categoryById, monthLabel, monthTotals, store, totalIncome } from './data.js';
import { bar, escape, money, money0, pct, shortDate } from './format.js';
import { donut, monthBars, sparkline } from './charts.js';

function monthSwitcher() {
  const i = MONTHS.indexOf(store.state.month);
  const prev = MONTHS[Math.max(0, i - 1)];
  const next = MONTHS[Math.min(MONTHS.length - 1, i + 1)];
  return `<div class="month-switch" role="group" aria-label="Choose a month">
    <button data-action="month" data-month="${prev}" ${prev === store.state.month ? 'disabled' : ''} aria-label="Previous month">‹</button>
    <strong>${monthLabel(store.state.month)}</strong>
    <button data-action="month" data-month="${next}" ${next === store.state.month ? 'disabled' : ''} aria-label="Next month">›</button>
  </div>`;
}

function statCard(label, value, note, tone = '') {
  return `<div class="stat ${tone}"><span class="stat-label">${label}</span><strong class="stat-value">${value}</strong><span class="stat-note">${note}</span></div>`;
}

function txRow(t) {
  const cat = categoryById(t.category);
  const isIncome = t.category === 'income';
  return `<li class="tx">
    <span class="tx-date">${shortDate(t.date)}</span>
    <span class="tx-main"><strong>${escape(t.name)}</strong><span class="tx-note">${escape(t.note || cat.label)}</span></span>
    <span class="tx-cat" style="--cat:${cat.color}">${cat.icon} ${cat.label}</span>
    <strong class="tx-amount ${isIncome ? 'in' : 'out'}">${isIncome ? '+' : '−'}${money(t.amount)}</strong>
    <button class="icon-btn" data-action="delete-tx" data-id="${t.id}" aria-label="Delete ${escape(t.name)}" title="Delete">×</button>
  </li>`;
}

export function dashboard() {
  const m = store.state.month;
  const t = monthTotals(m);
  const rate = t.income > 0 ? t.saved / t.income : 0;
  const topCats = CATEGORIES
    .map((c) => ({ ...c, spent: t.byCategory[c.id] ?? 0, budget: store.state.budgets[c.id] ?? 0 }))
    .filter((c) => c.budget > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  const recent = [...store.monthTx(m)].filter((x) => x.category !== 'income')
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = BILLS
    .filter((b) => !store.isBillPaid(b.id))
    .sort((a, b) => a.day - b.day).slice(0, 3);
  const savingsByMonth = MONTHS.map((mm) => monthTotals(mm).saved);
  const goalPreview = store.state.goals.slice(0, 2);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">The Alvarez Household · November budget</p>
      <h1>Where the money went, at a glance.</h1>
      <p class="lede">Income, spending, bills and goals for one household — every figure below is real, from this month's own ledger. Add a transaction and watch the totals move.</p>
    </div>
    ${monthSwitcher()}
  </section>
  <section class="stats" aria-label="This month in numbers">
    ${statCard('Income', money(t.income), `${INCOME.length} paydays and jobs`)}
    ${statCard('Spent', money(t.spent), `of ${money0(t.budgetTotal)} budgeted`, t.spent > t.budgetTotal ? 'warn' : '')}
    ${statCard('Saved', money(t.saved), 'Left over at month end', 'good')}
    ${statCard('Savings rate', pct(rate), 'Target: 30% of income', rate >= 0.3 ? 'good' : '')}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Budget health</h2>
      <p class="card-sub">Biggest categories first — a bar turns amber past 90%, red over budget.</p>
      ${topCats.map((c) => bar(c.label, c.spent, c.budget, c.spent > c.budget ? '#c65b39' : c.spent / c.budget > 0.9 ? '#e8a13c' : c.color)).join('')}
      <p class="card-link"><a href="#/budgets">See every category →</a></p>
    </section>
    <section class="card">
      <h2>Savings trend</h2>
      <p class="card-sub">What stayed in the bank each month, September to December.</p>
      ${sparkline(savingsByMonth)}
      <p class="big-number">${money0(t.saved)} <span>saved in ${monthLabel(m).split(' ')[0]}</span></p>
      <p class="card-link"><a href="#/reports">Full reports →</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>Recent spending</h2>
      <ul class="tx-list">${recent.map(txRow).join('')}</ul>
      <p class="card-link"><a href="#/transactions">All transactions →</a></p>
    </section>
    <section class="card">
      <h2>Coming up</h2>
      <h3 class="mini-head">Bills still to pay</h3>
      ${upcoming.length ? `<ul class="bill-mini">${upcoming.map((b) => `<li><span>${escape(b.name)}</span><span>due ${b.day} ${monthLabel(m).split(' ')[0]}</span><strong>${money(b.amount)}</strong></li>`).join('')}</ul>` : '<p class="empty">Every bill this month is paid. Nicely done.</p>'}
      <h3 class="mini-head">Goals in progress</h3>
      ${goalPreview.map((g) => `<div class="goal-mini"><span>${escape(g.name)}</span>${bar('', g.saved, g.target, '#1f5c46')}</div>`).join('')}
      <p class="card-link"><a href="#/goals">All goals →</a> · <a href="#/bills">All bills →</a></p>
    </section>
  </div>`;
}

export function transactionsView(filter) {
  const m = store.state.month;
  const all = store.monthTx(m);
  const q = (filter.q || '').toLowerCase();
  const list = all.filter((t) =>
    (!filter.category || t.category === filter.category) &&
    (!q || t.name.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q)));
  const income = list.filter((t) => t.category === 'income').reduce((a, t) => a + t.amount, 0);
  const spent = list.filter((t) => t.category !== 'income').reduce((a, t) => a + t.amount, 0);
  return `
  <section class="page-head">
    <div><p class="eyebrow">${monthLabel(m)}</p><h1>Transactions</h1>
    <p class="lede">Every dollar in and out, in the order it happened. Add one below and the dashboard, budgets and reports all update.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="card form-card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input type="date" name="date" value="${m}-28" required></label>
      <label>What was it? <input type="text" name="name" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label class="wide">Note <input type="text" name="note" placeholder="Optional detail" maxlength="120"></label>
      <button type="submit" class="btn">Add transaction</button>
    </form>
  </section>
  <section class="card">
    <div class="filter-row">
      <label>Category <select id="filter-cat">
        <option value="">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.category === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        <option value="income" ${filter.category === 'income' ? 'selected' : ''}>Income</option>
      </select></label>
      <label>Search <input type="search" id="filter-q" placeholder="Search name or note…" value="${escape(filter.q || '')}"></label>
      <span class="filter-total">${list.length} shown · in ${money(income)} · out ${money(spent)}</span>
    </div>
    ${list.length ? `<ul class="tx-list">${[...list].sort((a, b) => b.date.localeCompare(a.date)).map(txRow).join('')}</ul>`
    : '<p class="empty">Nothing matches that filter. Try clearing the search.</p>'}
  </section>`;
}

export function budgetsView() {
  const m = store.state.month;
  const t = monthTotals(m);
  const rows = CATEGORIES.map((c) => ({
    ...c, spent: t.byCategory[c.id] ?? 0, budget: store.state.budgets[c.id] ?? 0,
  }));
  const over = rows.filter((r) => r.spent > r.budget);
  return `
  <section class="page-head">
    <div><p class="eyebrow">${monthLabel(m)}</p><h1>Budgets</h1>
    <p class="lede">A plan for every dollar before the month begins. Set a limit per category, then watch the bars fill as spending lands.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="stats" aria-label="Budget totals">
    ${statCard('Planned', money0(t.budgetTotal), 'Across all categories')}
    ${statCard('Spent', money(t.spent), `${pct(t.spent / t.budgetTotal)} of the plan`, t.spent > t.budgetTotal ? 'warn' : '')}
    ${statCard('Still to spend', money(t.budgetTotal - t.spent), over.length ? `${over.length} categor${over.length === 1 ? 'y' : 'ies'} over budget` : 'Every category inside its limit', over.length ? 'warn' : 'good')}
  </section>
  <section class="card">
    <h2>How the budget is set</h2>
    <p>The plan follows the 50/30/20 rule of thumb, tuned for this household: about half the income covers needs (housing, groceries, utilities, transport), a third is for wants (dining, entertainment, clothing), and the rest goes to savings and goals. Change any limit below — the totals above recalculate at once.</p>
  </section>
  <div class="budget-grid">
    ${rows.map((r) => `<section class="card budget-card">
      <h2><span class="cat-chip" style="--cat:${r.color}">${r.icon}</span> ${r.label}</h2>
      ${bar('', r.spent, r.budget, r.spent > r.budget ? '#c65b39' : r.spent / r.budget > 0.9 ? '#e8a13c' : r.color)}
      <form class="budget-edit" data-category="${r.id}">
        <label>Monthly limit ($) <input type="number" name="limit" min="0" step="5" value="${r.budget}" required></label>
        <button type="submit" class="btn small">Save limit</button>
      </form>
    </section>`).join('')}
  </div>`;
}

export function goalsView() {
  const totalSaved = store.state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = store.state.goals.reduce((a, g) => a + g.target, 0);
  return `
  <section class="page-head">
    <div><p class="eyebrow">Saving with a purpose</p><h1>Goals</h1>
    <p class="lede">Every spare dollar has a job. Add money to a goal whenever there is some left over, and start a new goal when a new plan appears.</p></div>
  </section>
  <section class="stats" aria-label="Goal totals">
    ${statCard('Saved so far', money0(totalSaved), `Across ${store.state.goals.length} goals`, 'good')}
    ${statCard('Still to save', money0(totalTarget - totalSaved), `of ${money0(totalTarget)} in total`)}
    ${statCard('Closest goal', (() => {
    const g = [...store.state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
    return g ? escape(g.name) : '—';
  })(), (() => {
    const g = [...store.state.goals].sort((a, b) => b.saved / b.target - a.saved / a.target)[0];
    return g ? `${pct(g.saved / g.target)} funded` : '';
  })())}
  </section>
  <div class="goal-grid">
    ${store.state.goals.map((g) => `<section class="card goal-card">
      <h2>${escape(g.name)}</h2>
      <p class="card-sub">${escape(g.note || '')}</p>
      <p class="big-number">${money0(g.saved)} <span>of ${money0(g.target)}</span></p>
      ${bar('', g.saved, g.target, '#1f5c46')}
      <form class="contribute" data-goal="${g.id}">
        <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
        <button type="submit" class="btn small">Add money</button>
      </form>
    </section>`).join('')}
  </div>
  <section class="card form-card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label class="wide">Goal name <input type="text" name="name" placeholder="e.g. New bikes for the kids" maxlength="60" required></label>
      <label>Target amount ($) <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      <button type="submit" class="btn">Create goal</button>
    </form>
  </section>`;
}

export function billsView() {
  const m = store.state.month;
  const paid = BILLS.filter((b) => store.isBillPaid(b.id));
  const unpaid = BILLS.filter((b) => !store.isBillPaid(b.id));
  const dueTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const row = (b) => {
    const isPaid = store.isBillPaid(b.id);
    return `<li class="bill ${isPaid ? 'paid' : ''}">
      <span class="bill-main"><strong>${escape(b.name)}</strong><span class="tx-note">${escape(b.note)}${b.autopay ? ' · Autopay on' : ' · Pay by hand'}</span></span>
      <span class="bill-due">Due ${b.day} ${monthLabel(m).split(' ')[0]}</span>
      <strong class="tx-amount">${money(b.amount)}</strong>
      <button class="btn small ${isPaid ? 'ghost' : ''}" data-action="toggle-bill" data-bill="${b.id}">${isPaid ? 'Paid ✓' : 'Mark paid'}</button>
    </li>`;
  };
  return `
  <section class="page-head">
    <div><p class="eyebrow">${monthLabel(m)}</p><h1>Bills</h1>
    <p class="lede">The fixed costs that arrive like clockwork. Tick each one off as it is paid — nothing slips through when the list is in one place.</p></div>
    ${monthSwitcher()}
  </section>
  <section class="stats" aria-label="Bill totals">
    ${statCard('Paid', `${paid.length} of ${BILLS.length}`, `${money0(paid.reduce((a, b) => a + b.amount, 0))} already out the door`, 'good')}
    ${statCard('Still due', money0(dueTotal), `${unpaid.length} bill${unpaid.length === 1 ? '' : 's'} left this month`, unpaid.length ? '' : 'good')}
    ${statCard('Fixed costs', money0(BILLS.reduce((a, b) => a + b.amount, 0)), 'Every month, before anything else')}
  </section>
  <section class="card">
    <h2>Still to pay</h2>
    ${unpaid.length ? `<ul class="bill-list">${unpaid.sort((a, b) => a.day - b.day).map(row).join('')}</ul>` : '<p class="empty">All bills are paid for this month.</p>'}
    <h2 class="section-gap">Paid</h2>
    ${paid.length ? `<ul class="bill-list">${paid.sort((a, b) => a.day - b.day).map(row).join('')}</ul>` : '<p class="empty">Nothing paid yet this month.</p>'}
  </section>`;
}

export function reportsView() {
  const m = store.state.month;
  const t = monthTotals(m);
  const months = MONTHS.map((mm) => ({ label: monthLabel(mm).split(' ')[0].slice(0, 3), income: monthTotals(mm).income, spent: monthTotals(mm).spent }));
  const slices = CATEGORIES
    .map((c) => ({ label: c.label, value: t.byCategory[c.id] ?? 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const biggest = [...store.monthTx(m)].filter((x) => x.category !== 'income')
    .sort((a, b) => b.amount - a.amount).slice(0, 5);
  const topCat = slices[0];
  const dining = t.byCategory.dining ?? 0;
  const rate = t.income > 0 ? t.saved / t.income : 0;
  const emergency = store.state.goals.find((g) => g.id === 'emergency');
  const monthsToTarget = emergency && t.saved > 0
    ? Math.max(1, Math.ceil((emergency.target - emergency.saved) / t.saved)) : null;
  const prev = monthTotals(MONTHS[Math.max(0, MONTHS.indexOf(m) - 1)]);
  const spentChange = prev.spent > 0 ? (t.spent - prev.spent) / prev.spent : 0;
  return `
  <section class="page-head">
    <div><p class="eyebrow">${monthLabel(m)}</p><h1>Reports</h1>
    <p class="lede">The month in charts. Compare months, see which category eats the most, and find the one change that would save the most next month.</p></div>
    ${monthSwitcher()}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Income vs spending</h2>
      <p class="card-sub">Four months side by side — the green bar is money in, the amber bar money out.</p>
      ${monthBars(months)}
    </section>
    <section class="card">
      <h2>Where it went</h2>
      <p class="card-sub">Every dollar spent this month, by category.</p>
      ${donut(slices)}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>${escape(topCat ? topCat.label : '—')}</strong> is the biggest category at ${money0(topCat ? topCat.value : 0)} — ${pct(topCat ? topCat.value / t.spent : 0)} of all spending. Housing is fixed, so the lever is elsewhere.</li>
        <li>Spending is <strong>${spentChange <= 0 ? 'down' : 'up'} ${pct(Math.abs(spentChange))}</strong> on last month (${money0(prev.spent)} → ${money0(t.spent)}).</li>
        <li>Dining out cost ${money0(dining)} this month. Cooking two of those meals at home would save roughly ${money0(dining * 0.6)}.</li>
        <li>The savings rate is <strong>${pct(rate)}</strong>.${emergency && monthsToTarget ? ` At this rate the emergency fund reaches its ${money0(emergency.target)} target in about ${monthsToTarget} month${monthsToTarget === 1 ? '' : 's'}.` : ''}</li>
        <li>Subscriptions total ${money0(t.byCategory.subscriptions ?? 0)} a month. Review them twice a year — the ones nobody uses are the easiest savings of all.</li>
      </ul>
    </section>
    <section class="card">
      <h2>Biggest single expenses</h2>
      <ul class="tx-list">${biggest.map(txRow).join('')}</ul>
      <p class="card-link"><a href="#/transactions">All transactions →</a></p>
    </section>
  </div>`;
}

export function missing() {
  return `<section class="page-head"><div><h1>Page not found</h1>
  <p class="lede">There is no page at this address. The household's pages are all in the menu above.</p></div></section>
  <p><a class="btn" href="#/">Back to the dashboard</a></p>`;
}
