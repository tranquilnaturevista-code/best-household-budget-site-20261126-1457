// The household's money: categories, budgets, transactions, bills and goals.
// Everything lives in this file so the site needs no network. The store keeps
// the household's edits in localStorage and falls back to the seed below.
//
// Household: the Alvarez family of four (Maya & Tom, plus Leo, 9, and June, 6),
// in a three-bedroom house. Figures are monthly, in US dollars.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: ['Maya', 'Tom', 'Leo', 'June'],
  home: '3-bed house, Maple Street',
  currency: 'USD',
};

export const MONTHS = ['2026-09', '2026-10', '2026-11', '2026-12'];
export const DEFAULT_MONTH = '2026-11';

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1f5c46', icon: '⌂' },
  { id: 'groceries', label: 'Groceries', color: '#5b8c5a', icon: '◍' },
  { id: 'utilities', label: 'Utilities', color: '#7a9e7e', icon: '≋' },
  { id: 'transport', label: 'Transport', color: '#2e6f8e', icon: '➤' },
  { id: 'dining', label: 'Dining out', color: '#c98a2b', icon: '✦' },
  { id: 'entertainment', label: 'Entertainment', color: '#8a6fb8', icon: '♪' },
  { id: 'health', label: 'Health', color: '#b85c5c', icon: '+' },
  { id: 'kids', label: 'Kids & school', color: '#3f7d6b', icon: '✎' },
  { id: 'clothing', label: 'Clothing', color: '#96684a', icon: '✂' },
  { id: 'pets', label: 'Pets', color: '#a8763e', icon: '●' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#6b7f99', icon: '↻' },
  { id: 'other', label: 'Other', color: '#8a8a7a', icon: '○' },
];

export const INCOME = [
  { source: "Maya's salary (nurse, part-time)", amount: 3150, day: 1 },
  { source: "Tom's salary (teacher)", amount: 2850, day: 15 },
  { source: 'Weekend tutoring', amount: 400, day: 20 },
];

export const BILLS = [
  { id: 'mortgage', name: 'Mortgage', amount: 1850, day: 1, autopay: true, note: 'Fixed rate, 24 years left' },
  { id: 'electric', name: 'Electric — City Power', amount: 132, day: 8, autopay: true, note: 'Varies with the season' },
  { id: 'internet', name: 'Internet — Fiber 500', amount: 79, day: 12, autopay: true, note: 'Includes router rental' },
  { id: 'water', name: 'Water & sewer', amount: 64, day: 15, autopay: false, note: 'Pay by card before the 15th' },
  { id: 'phone', name: 'Phones — two lines', amount: 118, day: 18, autopay: true, note: 'Maya + Tom, unlimited' },
  { id: 'insurance', name: 'Home & car insurance', amount: 214, day: 22, autopay: true, note: 'Bundled policy' },
  { id: 'gym', name: 'Gym — family plan', amount: 45, day: 25, autopay: true, note: 'Cancel anytime' },
  { id: 'streaming', name: 'Streaming bundle', amount: 32, day: 27, autopay: true, note: 'Two services, one bill' },
];

export const BUDGETS = {
  housing: 1850, groceries: 720, utilities: 420, transport: 420, dining: 280,
  entertainment: 180, health: 240, kids: 320, clothing: 150, pets: 90,
  subscriptions: 85, other: 250,
};
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 8000, saved: 5640, note: 'Six months of essentials, nearly there' },
  { id: 'holiday', name: 'Family holiday — coast trip', target: 2400, saved: 1150, note: 'A week by the sea next summer' },
  { id: 'sofa', name: 'New living-room sofa', target: 1200, saved: 640, note: 'The old one has earned its rest' },
  { id: 'college', name: "Kids' college fund", target: 12000, saved: 3900, note: 'A little every month adds up' },
];

// November's real spending, transaction by transaction. October and September
// are the same household a month earlier, with their own figures.
const NOVEMBER_TX = [
  ['2026-11-01', 'Mortgage payment', 'housing', 1850, 'First of the month'],
  ['2026-11-01', "Maya's salary", 'income', 3150, 'Payday'],
  ['2026-11-02', 'GreenMart weekly shop', 'groceries', 164.2, 'Fruit, veg, pantry'],
  ['2026-11-03', 'School lunch money — Leo', 'kids', 25, 'Two weeks'],
  ['2026-11-04', 'Bus passes — monthly', 'transport', 96, 'Maya + Tom'],
  ['2026-11-05', 'Pizza night — Bella Roma', 'dining', 42.5, 'Friday treat'],
  ['2026-11-06', 'Pharmacy — June inhaler', 'health', 28.4, 'Prescription'],
  ['2026-11-07', 'GreenMart weekly shop', 'groceries', 148.75, 'Includes baking supplies'],
  ['2026-11-08', 'Electric — City Power', 'utilities', 132, 'Autopay'],
  ['2026-11-09', 'Cinema — family film', 'entertainment', 54, 'Four tickets + popcorn'],
  ['2026-11-10', 'Pet food & vet check — Biscuit', 'pets', 86.3, 'Dog, annual check'],
  ['2026-11-11', 'Petrol — Tom’s car', 'transport', 58.2, 'Full tank'],
  ['2026-11-12', 'Internet — Fiber 500', 'utilities', 79, 'Autopay'],
  ['2026-11-13', 'Winter coats — Leo & June', 'clothing', 118.9, 'Sale, two coats'],
  ['2026-11-14', 'GreenMart weekly shop', 'groceries', 171.4, 'Thanksgiving prep starts'],
  ['2026-11-15', "Tom's salary", 'income', 2850, 'Payday'],
  ['2026-11-15', 'Water & sewer', 'utilities', 64, 'Paid by card'],
  ['2026-11-16', 'Dentist — Tom check-up', 'health', 85, 'Six-monthly visit'],
  ['2026-11-17', 'School trip — Leo museum', 'kids', 38, 'Coach + entry'],
  ['2026-11-18', 'Phones — two lines', 'utilities', 118, 'Autopay'],
  ['2026-11-19', 'Takeaway — Thai Garden', 'dining', 36.8, 'Busy Wednesday'],
  ['2026-11-20', 'Weekend tutoring', 'income', 400, 'Four sessions'],
  ['2026-11-21', 'GreenMart weekly shop', 'groceries', 159.6, 'Weekly shop'],
  ['2026-11-22', 'Insurance — home & car', 'other', 214, 'Bundled, autopay'],
  ['2026-11-23', 'Board games — family night', 'entertainment', 42.95, 'Two games, second-hand'],
  ['2026-11-24', 'Petrol — Maya’s car', 'transport', 52.4, 'Full tank'],
  ['2026-11-25', 'Gym — family plan', 'health', 45, 'Autopay'],
  ['2026-11-26', 'Thanksgiving groceries', 'groceries', 96.35, 'Turkey and trimmings'],
  ['2026-11-27', 'Streaming bundle', 'subscriptions', 32, 'Autopay'],
  ['2026-11-28', 'Bookshop — June birthday books', 'kids', 44.5, 'Three picture books'],
  ['2026-11-28', 'Coffee & cake — Corner Café', 'dining', 24.6, 'Saturday morning'],
];

// A small deterministic shuffle, so October and September feel like real
// months of the same household instead of copies of November.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function monthTransactions(month) {
  if (month === '2026-11') {
    return NOVEMBER_TX.map(([date, name, category, amount, note], i) => (
      { id: `tx-${month}-${i}`, date, name, category, amount, note }));
  }
  const rand = mulberry32(month === '2026-10' ? 41 : month === '2026-12' ? 29 : 17);
  const base = NOVEMBER_TX.filter((t) => t[2] !== 'income' && t[2] !== 'housing');
  const txs = base.map(([date, name, category, amount, note], i) => {
    const day = Math.min(28, Math.max(1, Number(date.slice(8)) + Math.floor(rand() * 5) - 2));
    const varied = Math.round(amount * (0.82 + rand() * 0.36) * 100) / 100;
    return {
      id: `tx-${month}-${i}`, date: `${month}-${String(day).padStart(2, '0')}`,
      name, category, amount: varied, note,
    };
  });
  const payday1 = { id: `tx-${month}-p1`, date: `${month}-01`, name: "Maya's salary", category: 'income', amount: 3150, note: 'Payday' };
  const payday2 = { id: `tx-${month}-p2`, date: `${month}-15`, name: "Tom's salary", category: 'income', amount: 2850, note: 'Payday' };
  const tutor = { id: `tx-${month}-p3`, date: `${month}-20`, name: 'Weekend tutoring', category: 'income', amount: 400, note: 'Four sessions' };
  const mortgage = { id: `tx-${month}-m`, date: `${month}-01`, name: 'Mortgage payment', category: 'housing', amount: 1850, note: 'First of the month' };
  return [mortgage, payday1, payday2, tutor, ...txs].sort((a, b) => a.date.localeCompare(b.date));
}

const SEED = {
  version: 1,
  month: DEFAULT_MONTH,
  transactions: Object.fromEntries(MONTHS.map((m) => [m, monthTransactions(m)])),
  budgets: { ...BUDGETS },
  goals: GOALS.map((g) => ({ ...g })),
  paidBills: { '2026-11': ['mortgage', 'electric', 'internet', 'water', 'phone', 'insurance', 'gym'] },
};

const KEY = 'hearth-and-ledger-v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(SEED);
    const parsed = JSON.parse(raw);
    return parsed && parsed.version === 1 ? parsed : structuredClone(SEED);
  } catch {
    return structuredClone(SEED);
  }
}

function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
}

export const store = {
  state: load(),
  persist() { save(this.state); },
  reset() {
    this.state = structuredClone(SEED);
    this.persist();
  },
  setMonth(month) {
    if (MONTHS.includes(month)) { this.state.month = month; this.persist(); }
  },
  monthTx(month = this.state.month) {
    return this.state.transactions[month] ?? [];
  },
  addTransaction({ date, name, category, amount, note }) {
    const tx = {
      id: `tx-user-${Date.now()}`,
      date, name, category, amount: Math.round(amount * 100) / 100, note: note || '',
    };
    this.state.transactions[this.state.month] ??= [];
    this.state.transactions[this.state.month].push(tx);
    this.state.transactions[this.state.month].sort((a, b) => a.date.localeCompare(b.date));
    this.persist();
    return tx;
  },
  removeTransaction(id) {
    const list = this.state.transactions[this.state.month] ?? [];
    this.state.transactions[this.state.month] = list.filter((t) => t.id !== id);
    this.persist();
  },
  setBudget(category, amount) {
    this.state.budgets[category] = Math.max(0, Math.round(amount));
    this.persist();
  },
  contribute(goalId, amount) {
    const goal = this.state.goals.find((g) => g.id === goalId);
    if (!goal) return;
    goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
    this.persist();
  },
  addGoal({ name, target }) {
    const goal = { id: `goal-user-${Date.now()}`, name, target: Math.round(target), saved: 0, note: 'Added by the household' };
    this.state.goals.push(goal);
    this.persist();
    return goal;
  },
  toggleBillPaid(billId) {
    const month = this.state.month;
    this.state.paidBills[month] ??= [];
    const list = this.state.paidBills[month];
    const i = list.indexOf(billId);
    if (i === -1) list.push(billId); else list.splice(i, 1);
    this.persist();
  },
  isBillPaid(billId, month = this.state.month) {
    return (this.state.paidBills[month] ?? []).includes(billId);
  },
};

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: '#8a8a7a', icon: '○' };
}

export function monthLabel(month) {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function monthTotals(month) {
  const txs = store.monthTx(month);
  let income = 0, spent = 0;
  const byCategory = {};
  for (const t of txs) {
    if (t.category === 'income') income += t.amount;
    else {
      spent += t.amount;
      byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
    }
  }
  const budgetTotal = Object.values(store.state.budgets).reduce((a, b) => a + b, 0);
  return { income, spent, saved: income - spent, byCategory, budgetTotal };
}

export function totalIncome() {
  return INCOME.reduce((a, b) => a + b.amount, 0);
}
