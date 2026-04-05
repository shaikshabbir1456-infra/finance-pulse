import { createContext, useContext, useEffect, useReducer } from 'react';
import { MOCK_TRANSACTIONS, CATEGORIES } from '../data/mockData';

// ─── Default budgets (₹ per month per category) ──────────────────────────────
const DEFAULT_BUDGETS = {
  'Food & Dining':  5000,
  'Rent':           12000,
  'Travel':         3000,
  'Entertainment':  2000,
  'Shopping':       4000,
  'Healthcare':     2000,
  'Utilities':      1500,
  'Education':      1000,
  'Other':          1000,
};

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState = {
  transactions: [],
  filters: {
    search: '',
    type: 'all',
    sortField: 'date',
    sortDir: 'desc',
  },
  role:    'admin',
  budgets: DEFAULT_BUDGETS,
  goal: { target: 50000, label: 'Emergency Fund' },
  activePage: 'overview',
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function financeReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.payload) };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_BUDGETS':
      return { ...state, budgets: { ...state.budgets, ...action.payload } };
    case 'SET_GOAL':
      return { ...state, goal: { ...state.goal, ...action.payload } };
    case 'SET_PAGE':
      return { ...state, activePage: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('fp_transactions');
      const savedRole = localStorage.getItem('fp_role');
      const savedBudgets = localStorage.getItem('fp_budgets');
      const savedGoal = localStorage.getItem('fp_goal');
      return {
        ...init,
        transactions: saved ? JSON.parse(saved) : MOCK_TRANSACTIONS,
        role: savedRole ?? init.role,
        budgets: savedBudgets ? JSON.parse(savedBudgets) : init.budgets,
        goal: savedGoal ? JSON.parse(savedGoal) : init.goal,
      };
    } catch {
      return { ...init, transactions: MOCK_TRANSACTIONS };
    }
  });

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem('fp_transactions', JSON.stringify(state.transactions));
      localStorage.setItem('fp_role', state.role);
      localStorage.setItem('fp_budgets', JSON.stringify(state.budgets));
      localStorage.setItem('fp_goal', JSON.stringify(state.goal));
    } catch { /* quota */ }
  }, [state.transactions, state.role, state.budgets, state.goal]);

  // ─── Derived data ─────────────────────────────────────────────────────────
  const { transactions, filters, role, budgets, goal, activePage } = state;

  // Filtered + sorted list
  const filteredTransactions = transactions
    .filter((t) => {
      const s = filters.search.toLowerCase();
      return (
        (!s || t.description.toLowerCase().includes(s) || t.category.toLowerCase().includes(s)) &&
        (filters.type === 'all' || t.type === filters.type)
      );
    })
    .sort((a, b) => {
      const dir = filters.sortDir === 'asc' ? 1 : -1;
      if (filters.sortField === 'amount') return (a.amount - b.amount) * dir;
      return (new Date(a.date) - new Date(b.date)) * dir;
    });

  // Summary
  const totalIncome   = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const totalBalance  = totalIncome - totalExpenses;

  // Monthly trend
  const monthlyTrend = (() => {
    const map = {};
    transactions.forEach((t) => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (!map[key]) map[key] = { income: 0, expenses: 0 };
      if (t.type === 'income') map[key].income += t.amount;
      else map[key].expenses += t.amount;
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, { income, expenses }]) => ({
        month: new Date(month + '-01').toLocaleString('default', { month: 'short', year: '2-digit' }),
        income,
        expenses,
        balance: income - expenses,
      }));
  })();

  // Balance sparkline (last 7 months net)
  const balanceSparkline = monthlyTrend.slice(-7).map((m) => m.balance);

  // Current month
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear  = now.getFullYear();

  const thisMonthTxns = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const thisMonthExpenses = thisMonthTxns.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const thisMonthIncome   = thisMonthTxns.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  // Last month
  const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
  const lastMonthExpenses = transactions
    .filter((t) => {
      const d = new Date(t.date);
      return t.type === 'expense' && d.getMonth() === lastMonthDate.getMonth() && d.getFullYear() === lastMonthDate.getFullYear();
    })
    .reduce((s, t) => s + t.amount, 0);

  // Category spending (this month)
  const categorySpending = (() => {
    const map = {};
    thisMonthTxns.filter((t) => t.type === 'expense').forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  })();

  const highestCategory = categorySpending[0] ?? null;

  // All-time category spending
  const allTimeCategorySpending = (() => {
    const map = {};
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  })();

  // Budget utilisation (this month vs budget)
  const budgetUtilisation = CATEGORIES.filter((c) => budgets[c]).map((cat) => {
    const spent = thisMonthTxns.filter((t) => t.type === 'expense' && t.category === cat).reduce((s, t) => s + t.amount, 0);
    const budget = budgets[cat] || 0;
    return { category: cat, spent, budget, pct: budget > 0 ? Math.min(spent / budget, 1) : 0, over: spent > budget };
  }).filter((b) => b.budget > 0).sort((a, b) => b.pct - a.pct);

  // Quick stats
  const savingsRate = thisMonthIncome > 0 ? ((thisMonthIncome - thisMonthExpenses) / thisMonthIncome) * 100 : 0;
  const daysThisMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysPassed = Math.max(1, now.getDate());
  const avgDailySpend = thisMonthExpenses / daysPassed;
  const biggestTxn = transactions.reduce((prev, cur) => (!prev || cur.amount > prev.amount ? cur : prev), null);

  // Daily spending for heatmap (current month)
  const dailySpending = (() => {
    const map = {};
    transactions
      .filter((t) => {
        const d = new Date(t.date);
        return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .forEach((t) => {
        const day = new Date(t.date).getDate();
        map[day] = (map[day] || 0) + t.amount;
      });
    return map;
  })();

  const maxDailySpend = Math.max(...Object.values(dailySpending), 1);

  // Actions
  const addTransaction    = (txn) => dispatch({ type: 'ADD_TRANSACTION', payload: txn });
  const editTransaction   = (txn) => dispatch({ type: 'EDIT_TRANSACTION', payload: txn });
  const deleteTransaction = (id)  => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const setFilter         = (p)   => dispatch({ type: 'SET_FILTER', payload: p });
  const setRole           = (r)   => dispatch({ type: 'SET_ROLE', payload: r });
  const setBudgets        = (b)   => dispatch({ type: 'SET_BUDGETS', payload: b });
  const setGoal           = (g)   => dispatch({ type: 'SET_GOAL', payload: g });
  const setActivePage     = (pg)  => dispatch({ type: 'SET_PAGE', payload: pg });

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map((t) => [t.date, `"${t.description}"`, t.category, t.type, t.amount]);
    const csv  = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <FinanceContext.Provider value={{
      transactions, filteredTransactions, filters, role, budgets, goal, activePage,
      totalBalance, totalIncome, totalExpenses,
      monthlyTrend, balanceSparkline,
      categorySpending, allTimeCategorySpending,
      thisMonthExpenses, thisMonthIncome, lastMonthExpenses,
      highestCategory, budgetUtilisation,
      savingsRate, avgDailySpend, biggestTxn,
      dailySpending, maxDailySpend, daysThisMonth,
      addTransaction, editTransaction, deleteTransaction,
      setFilter, setRole, setBudgets, setGoal, setActivePage, exportCSV,
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
};
