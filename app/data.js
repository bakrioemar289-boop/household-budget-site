// Sample household data for NestEgg.
// Every figure below is one named household's real bookkeeping for
// November 2026. Category totals are never typed by hand: store.js adds
// the transactions up, so the bars, the donut and the totals always agree.

export const HOUSEHOLD = {
  name: 'The Alvarez family',
  members: 'Maya & Tom, with Leo (9) and Nina (6)',
  month: 'November 2026',
  note: 'Figures as of 28 November 2026.',
};

export const INCOME = [
  { date: '2026-11-01', source: "Maya's salary — November", amount: 3400 },
  { date: '2026-11-01', source: "Tom's salary — November", amount: 2600 },
];

// Monthly envelopes. `budget` is what the family planned; `spent` is
// always computed from TRANSACTIONS, never typed here.
export const ENVELOPES = [
  { id: 'housing', label: 'Housing', budget: 1650, hint: 'Rent, Maple Court Apt 4B' },
  { id: 'groceries', label: 'Groceries', budget: 720, hint: 'Weekly shop + top-ups' },
  { id: 'transport', label: 'Transport', budget: 420, hint: 'Fuel, bus passes, parking' },
  { id: 'utilities', label: 'Utilities', budget: 310, hint: 'Electricity, water, gas, internet' },
  { id: 'school', label: 'School & kids', budget: 380, hint: 'Lunches, clothes, trips' },
  { id: 'dining', label: 'Dining & fun', budget: 260, hint: 'Eating out, cinema, treats' },
  { id: 'health', label: 'Health', budget: 240, hint: 'Pharmacy, dentist, vitamins' },
  { id: 'everyday', label: 'Everyday', budget: 170, hint: 'Haircuts, laundry, household' },
  { id: 'savings', label: 'Savings', budget: 900, hint: 'Transfer to the savings account' },
];

// One entry per real spend. Amounts are dollars; dates are November 2026.
// Category sums (checked by hand when written):
//   housing 1650.00 · groceries 721.40 · transport 285.50 · utilities 312.35
//   school 246.24 · dining 126.80 · health 128.59 · everyday 107.70
//   savings 900.00 · spending total 3578.58 · out altogether 4478.58
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'November rent — Maple Court Apt 4B', cat: 'housing', amount: 1650.00 },
  { id: 't02', date: '2026-11-01', desc: 'Transfer to savings account', cat: 'savings', amount: 900.00 },
  { id: 't03', date: '2026-11-02', desc: 'Fuel — Shell', cat: 'transport', amount: 42.00 },
  { id: 't04', date: '2026-11-03', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 148.20 },
  { id: 't05', date: '2026-11-03', desc: 'Haircuts — Tom & Leo', cat: 'everyday', amount: 32.00 },
  { id: 't06', date: '2026-11-04', desc: 'Electricity — November bill', cat: 'utilities', amount: 128.40 },
  { id: 't07', date: '2026-11-05', desc: 'School lunches — November', cat: 'school', amount: 85.00 },
  { id: 't08', date: '2026-11-05', desc: 'Bus passes (2)', cat: 'transport', amount: 130.00 },
  { id: 't09', date: '2026-11-06', desc: 'Top-up shop — GreenMart', cat: 'groceries', amount: 96.45 },
  { id: 't10', date: '2026-11-06', desc: "Pharmacy — Leo's cough syrup", cat: 'health', amount: 24.60 },
  { id: 't11', date: '2026-11-07', desc: 'Water — November bill', cat: 'utilities', amount: 46.20 },
  { id: 't12', date: '2026-11-07', desc: 'Pizza night', cat: 'dining', amount: 38.50 },
  { id: 't13', date: '2026-11-08', desc: "Leo's trainers", cat: 'school', amount: 54.99 },
  { id: 't14', date: '2026-11-09', desc: 'Fuel — Shell', cat: 'transport', amount: 38.50 },
  { id: 't15', date: '2026-11-10', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 132.80 },
  { id: 't16', date: '2026-11-10', desc: 'Laundry service', cat: 'everyday', amount: 14.50 },
  { id: 't17', date: '2026-11-11', desc: 'Internet — November bill', cat: 'utilities', amount: 79.00 },
  { id: 't18', date: '2026-11-12', desc: "Nina's art supplies", cat: 'school', amount: 32.50 },
  { id: 't19', date: '2026-11-13', desc: 'Cinema — family film', cat: 'dining', amount: 42.00 },
  { id: 't20', date: '2026-11-14', desc: 'Top-up shop — GreenMart', cat: 'groceries', amount: 88.30 },
  { id: 't21', date: '2026-11-14', desc: 'Dentist check-up copay', cat: 'health', amount: 85.00 },
  { id: 't22', date: '2026-11-15', desc: 'Parking — city centre', cat: 'transport', amount: 18.00 },
  { id: 't23', date: '2026-11-16', desc: 'Takeaway noodles', cat: 'dining', amount: 27.80 },
  { id: 't24', date: '2026-11-17', desc: 'Field trip — science museum', cat: 'school', amount: 45.00 },
  { id: 't25', date: '2026-11-18', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 74.60 },
  { id: 't26', date: '2026-11-18', desc: 'Cleaning supplies', cat: 'everyday', amount: 41.20 },
  { id: 't27', date: '2026-11-19', desc: 'Fuel — Shell', cat: 'transport', amount: 45.00 },
  { id: 't28', date: '2026-11-20', desc: 'Gas — November bill', cat: 'utilities', amount: 58.75 },
  { id: 't29', date: '2026-11-21', desc: 'Reading books (2)', cat: 'school', amount: 28.75 },
  { id: 't30', date: '2026-11-22', desc: 'Weekly shop — GreenMart', cat: 'groceries', amount: 121.15 },
  { id: 't31', date: '2026-11-23', desc: 'Ice cream parlour', cat: 'dining', amount: 18.50 },
  { id: 't32', date: '2026-11-24', desc: 'Car wash', cat: 'transport', amount: 12.00 },
  { id: 't33', date: '2026-11-25', desc: 'Vitamins', cat: 'health', amount: 18.99 },
  { id: 't34', date: '2026-11-26', desc: 'Top-up shop — GreenMart', cat: 'groceries', amount: 59.90 },
  { id: 't35', date: '2026-11-27', desc: 'Phone top-up — Maya', cat: 'everyday', amount: 20.00 },
];

// October 2026 spending per category, the family's bookkeeping for
// the month before. These are category totals (not single spends), and
// they add to $5,060.00 — the October figure in MONTHS below, so the
// comparison page can never disagree with the monthly view.
// October ran heavy: Leo's school term started (uniforms, shoes and
// books), Tom needed new glasses, and the washing machine broke down.
export const OCTOBER_SPENT = {
  housing: 1650.00,
  groceries: 845.60,
  transport: 412.30,
  utilities: 348.90,
  school: 612.45,
  dining: 214.75,
  health: 486.20,
  everyday: 489.80,
};

// Bills coming up in December 2026. Amounts that also appear in the
// November transactions match them (rent, electricity, water, internet,
// school lunches); the car insurance is the quarterly payment, due in
// December rather than November. `paid` starts false for all of them;
// the site stores each toggle in localStorage (see store.js).
export const BILLS = [
  { id: 'b1', label: 'Rent — Maple Court Apt 4B', amount: 1650.00, due: '2026-12-01' },
  { id: 'b2', label: 'Electricity — November usage', amount: 128.40, due: '2026-12-04' },
  { id: 'b3', label: 'School lunches — December', amount: 85.00, due: '2026-12-05' },
  { id: 'b4', label: 'Water — November usage', amount: 46.20, due: '2026-12-07' },
  { id: 'b5', label: 'Internet — December', amount: 79.00, due: '2026-12-11' },
  { id: 'b6', label: 'Car insurance — quarterly', amount: 96.00, due: '2026-12-15' },
];

// Past months, for the monthly view. Income was $6,000 every month;
// `spent` is spending only (the $900 savings transfer is not in it).
export const MONTHS = [
  { month: 'Jun 2026', income: 6000, spent: 4680, saved: 900 },
  { month: 'Jul 2026', income: 6000, spent: 5120, saved: 900 },
  { month: 'Aug 2026', income: 6000, spent: 5340, saved: 900 },
  { month: 'Sep 2026', income: 6000, spent: 4920, saved: 900 },
  { month: 'Oct 2026', income: 6000, spent: 5060, saved: 900 },
  // November is computed live from TRANSACTIONS, so it never disagrees.
  { month: 'Nov 2026', income: 6000, spent: null, saved: 900 },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 9000, saved: 6480, note: 'Six months of essentials, for peace of mind.' },
  { id: 'g2', name: 'Family holiday in Bali', target: 2400, saved: 1050, note: 'Flights and a week by the sea, next July.' },
  { id: 'g3', name: 'New car down payment', target: 8000, saved: 2200, note: 'Replacing the old hatchback in 2027.' },
  { id: 'g4', name: "Leo's new bike", target: 320, saved: 320, note: 'Reached on 14 November — bike bought!' },
];

// One colour per envelope, used by the donut, the bars and the lists.
export const CAT_COLOURS = {
  housing: '#1d4d3b',
  groceries: '#4d8a5f',
  transport: '#7fb069',
  utilities: '#e8a13c',
  school: '#d97b4f',
  dining: '#c1553b',
  health: '#8a6fb8',
  everyday: '#5b8ba8',
  savings: '#2e7d6b',
};
