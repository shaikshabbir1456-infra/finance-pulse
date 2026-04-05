// Mock transactions data for FinancePulse dashboard

export const CATEGORIES = [
  'Food & Dining',
  'Rent',
  'Travel',
  'Entertainment',
  'Shopping',
  'Healthcare',
  'Utilities',
  'Salary',
  'Freelance',
  'Investment',
  'Education',
  'Other',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Rent': '#8b5cf6',
  'Travel': '#06b6d4',
  'Entertainment': '#ec4899',
  'Shopping': '#f59e0b',
  'Healthcare': '#10b981',
  'Utilities': '#6366f1',
  'Salary': '#22c55e',
  'Freelance': '#14b8a6',
  'Investment': '#3b82f6',
  'Education': '#a855f7',
  'Other': '#78716c',
};

let idCounter = 1;

function makeId() {
  return `txn_${String(idCounter++).padStart(4, '0')}`;
}

function dateStr(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export const MOCK_TRANSACTIONS = [
  // ── March 2026 (last month) ─────────────────────────────────────
  { id: makeId(), date: dateStr(2026, 3, 1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2026, 3, 2),  description: 'Apartment Rent',         category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2026, 3, 3),  description: 'Grocery Shopping',       category: 'Food & Dining',  type: 'expense', amount: 210 },
  { id: makeId(), date: dateStr(2026, 3, 5),  description: 'Netflix & Spotify',      category: 'Entertainment',  type: 'expense', amount: 28 },
  { id: makeId(), date: dateStr(2026, 3, 7),  description: 'Freelance Project',      category: 'Freelance',      type: 'income',  amount: 800 },
  { id: makeId(), date: dateStr(2026, 3, 9),  description: 'Restaurant Dinner',      category: 'Food & Dining',  type: 'expense', amount: 85 },
  { id: makeId(), date: dateStr(2026, 3, 11), description: 'Flight to Mumbai',       category: 'Travel',         type: 'expense', amount: 220 },
  { id: makeId(), date: dateStr(2026, 3, 13), description: 'Electricity Bill',       category: 'Utilities',      type: 'expense', amount: 95 },
  { id: makeId(), date: dateStr(2026, 3, 15), description: 'Online Course',          category: 'Education',      type: 'expense', amount: 49 },
  { id: makeId(), date: dateStr(2026, 3, 17), description: 'Doctor Visit',           category: 'Healthcare',     type: 'expense', amount: 120 },
  { id: makeId(), date: dateStr(2026, 3, 19), description: 'Amazon Shopping',        category: 'Shopping',       type: 'expense', amount: 175 },
  { id: makeId(), date: dateStr(2026, 3, 21), description: 'Dividend Income',        category: 'Investment',     type: 'income',  amount: 340 },
  { id: makeId(), date: dateStr(2026, 3, 22), description: 'Swiggy Food Order',      category: 'Food & Dining',  type: 'expense', amount: 45 },
  { id: makeId(), date: dateStr(2026, 3, 24), description: 'Movie Tickets',          category: 'Entertainment',  type: 'expense', amount: 60 },
  { id: makeId(), date: dateStr(2026, 3, 26), description: 'Gym Membership',         category: 'Healthcare',     type: 'expense', amount: 50 },
  { id: makeId(), date: dateStr(2026, 3, 28), description: 'Cab Rides (Ola/Uber)',   category: 'Travel',         type: 'expense', amount: 70 },
  { id: makeId(), date: dateStr(2026, 3, 30), description: 'Water & Internet Bill',  category: 'Utilities',      type: 'expense', amount: 60 },

  // ── April 2026 (current month) ──────────────────────────────────
  { id: makeId(), date: dateStr(2026, 4, 1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2026, 4, 1),  description: 'Apartment Rent',         category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2026, 4, 2),  description: 'Grocery Run',            category: 'Food & Dining',  type: 'expense', amount: 190 },
  { id: makeId(), date: dateStr(2026, 4, 3),  description: 'Bus Pass Monthly',       category: 'Travel',         type: 'expense', amount: 40 },
  { id: makeId(), date: dateStr(2026, 4, 4),  description: 'Side Project Payment',   category: 'Freelance',      type: 'income',  amount: 1200 },
  { id: makeId(), date: dateStr(2026, 4, 5),  description: 'Coffee Shop',            category: 'Food & Dining',  type: 'expense', amount: 15 },
  { id: makeId(), date: dateStr(2026, 4, 5),  description: 'Electricity Bill',       category: 'Utilities',      type: 'expense', amount: 88 },

  // ── February 2026 ──────────────────────────────────────────────
  { id: makeId(), date: dateStr(2026, 2, 1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2026, 2, 2),  description: 'Apartment Rent',         category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2026, 2, 4),  description: 'Grocery Shopping',       category: 'Food & Dining',  type: 'expense', amount: 185 },
  { id: makeId(), date: dateStr(2026, 2, 6),  description: 'Freelance Design Work',  category: 'Freelance',      type: 'income',  amount: 600 },
  { id: makeId(), date: dateStr(2026, 2, 8),  description: 'Weekend Trip',           category: 'Travel',         type: 'expense', amount: 350 },
  { id: makeId(), date: dateStr(2026, 2, 10), description: 'Phone Subscription',     category: 'Utilities',      type: 'expense', amount: 30 },
  { id: makeId(), date: dateStr(2026, 2, 14), description: 'Valentine Dinner',       category: 'Food & Dining',  type: 'expense', amount: 110 },
  { id: makeId(), date: dateStr(2026, 2, 16), description: 'Stock Investment',       category: 'Investment',     type: 'expense', amount: 500 },
  { id: makeId(), date: dateStr(2026, 2, 20), description: 'Clothes Shopping',       category: 'Shopping',       type: 'expense', amount: 220 },
  { id: makeId(), date: dateStr(2026, 2, 24), description: 'Dividend Payout',        category: 'Investment',     type: 'income',  amount: 280 },

  // ── January 2026 ───────────────────────────────────────────────
  { id: makeId(), date: dateStr(2026, 1, 1),  description: 'Monthly Salary',        category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2026, 1, 2),  description: 'New Year Celebration',  category: 'Entertainment',  type: 'expense', amount: 200 },
  { id: makeId(), date: dateStr(2026, 1, 3),  description: 'Apartment Rent',         category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2026, 1, 7),  description: 'Airport Cab',            category: 'Travel',         type: 'expense', amount: 55 },
  { id: makeId(), date: dateStr(2026, 1, 10), description: 'Grocery Shopping',       category: 'Food & Dining',  type: 'expense', amount: 240 },
  { id: makeId(), date: dateStr(2026, 1, 15), description: 'Freelance Project',      category: 'Freelance',      type: 'income',  amount: 950 },
  { id: makeId(), date: dateStr(2026, 1, 18), description: 'Medical Checkup',        category: 'Healthcare',     type: 'expense', amount: 80 },
  { id: makeId(), date: dateStr(2026, 1, 22), description: 'Online Shopping',        category: 'Shopping',       type: 'expense', amount: 130 },
  { id: makeId(), date: dateStr(2026, 1, 28), description: 'Electricity & Gas',      category: 'Utilities',      type: 'expense', amount: 110 },

  // ── December 2025 ──────────────────────────────────────────────
  { id: makeId(), date: dateStr(2025, 12, 1),  description: 'Monthly Salary',       category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2025, 12, 3),  description: 'Apartment Rent',        category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2025, 12, 5),  description: 'Christmas Shopping',    category: 'Shopping',       type: 'expense', amount: 380 },
  { id: makeId(), date: dateStr(2025, 12, 10), description: 'Grocery Shopping',      category: 'Food & Dining',  type: 'expense', amount: 195 },
  { id: makeId(), date: dateStr(2025, 12, 15), description: 'Year-End Bonus',        category: 'Salary',         type: 'income',  amount: 1500 },
  { id: makeId(), date: dateStr(2025, 12, 20), description: 'Holiday Travel',        category: 'Travel',         type: 'expense', amount: 480 },
  { id: makeId(), date: dateStr(2025, 12, 25), description: 'Christmas Dinner',      category: 'Food & Dining',  type: 'expense', amount: 145 },
  { id: makeId(), date: dateStr(2025, 12, 28), description: 'Utilities',             category: 'Utilities',      type: 'expense', amount: 90 },

  // ── November 2025 ──────────────────────────────────────────────
  { id: makeId(), date: dateStr(2025, 11, 1),  description: 'Monthly Salary',       category: 'Salary',         type: 'income',  amount: 5200 },
  { id: makeId(), date: dateStr(2025, 11, 2),  description: 'Apartment Rent',        category: 'Rent',           type: 'expense', amount: 1100 },
  { id: makeId(), date: dateStr(2025, 11, 10), description: 'Grocery Shopping',      category: 'Food & Dining',  type: 'expense', amount: 175 },
  { id: makeId(), date: dateStr(2025, 11, 15), description: 'Freelance',             category: 'Freelance',      type: 'income',  amount: 700 },
  { id: makeId(), date: dateStr(2025, 11, 20), description: 'Shopping Mall',         category: 'Shopping',       type: 'expense', amount: 250 },
  { id: makeId(), date: dateStr(2025, 11, 25), description: 'Utilities',             category: 'Utilities',      type: 'expense', amount: 85 },
];
