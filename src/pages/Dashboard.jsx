import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import SummaryCards from '../components/SummaryCards';
import QuickStats from '../components/QuickStats';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingPieChart from '../components/SpendingPieChart';
import InsightsPanel from '../components/InsightsPanel';
import GoalRing from '../components/GoalRing';
import TransactionFilters from '../components/TransactionFilters';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import BudgetTracker from '../components/BudgetTracker';
import SpendHeatmap from '../components/SpendHeatmap';
import CategoryBars from '../components/CategoryBars';

// ── Overview Page ─────────────────────────────────────────────────────────────
function OverviewPage() {
  const { monthlyTrend, categorySpending, role } = useFinance();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Welcome strip */}
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#f1f5f9', marginBottom: 4 }}>
          Welcome back 👋
        </h1>
        <p style={{ fontSize: '0.875rem', color: '#334155' }}>
          Here's your financial snapshot · {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      <SummaryCards />
      <QuickStats />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        <div style={{ gridColumn: 'span 2' }}>
          <BalanceTrendChart data={monthlyTrend} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        <SpendingPieChart data={categorySpending} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <GoalRing />
        </div>
      </div>

      <InsightsPanel />
    </div>
  );
}

// ── Transactions Page ─────────────────────────────────────────────────────────
function TransactionsPage() {
  const [modalOpen, setModalOpen]   = useState(false);
  const [editingTxn, setEditingTxn] = useState(null);
  const { filteredTransactions, role } = useFinance();
  const isAdmin = role === 'admin';

  const handleEdit  = (txn) => { setEditingTxn(txn); setModalOpen(true); };
  const handleClose = ()    => { setModalOpen(false); setEditingTxn(null); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#f1f5f9', marginBottom: 4 }}>Transactions</h1>
          <p style={{ fontSize: '0.875rem', color: '#334155' }}>{filteredTransactions.length} records found</p>
        </div>
        {isAdmin && (
          <button
            id="add-transaction-btn"
            onClick={() => { setEditingTxn(null); setModalOpen(true); }}
            className="btn-aurora"
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', fontSize: '0.875rem' }}
          >
            <Plus size={16} /> New Transaction
          </button>
        )}
      </div>

      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ marginBottom: 16 }}><TransactionFilters /></div>
        <TransactionTable onEdit={handleEdit} />
      </div>

      <TransactionModal isOpen={modalOpen} onClose={handleClose} editingTxn={editingTxn} />
    </div>
  );
}

// ── Budget Page ────────────────────────────────────────────────────────────────
function BudgetPage() {
  const { categorySpending } = useFinance();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#f1f5f9', marginBottom: 4 }}>Budget Tracker</h1>
        <p style={{ fontSize: '0.875rem', color: '#334155' }}>Set limits and monitor your monthly spending</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ gridColumn: 'span 2', minWidth: 0 }}>
          <BudgetTracker />
        </div>
        <SpendingPieChart data={categorySpending} />
      </div>
    </div>
  );
}

// ── Analytics Page ────────────────────────────────────────────────────────────
function AnalyticsPage() {
  const { monthlyTrend } = useFinance();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#f1f5f9', marginBottom: 4 }}>Analytics</h1>
        <p style={{ fontSize: '0.875rem', color: '#334155' }}>Deep dive into your spending patterns</p>
      </div>

      <BalanceTrendChart data={monthlyTrend} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <CategoryBars />
        <SpendHeatmap />
      </div>

      <InsightsPanel />
    </div>
  );
}

// ── Page Router ───────────────────────────────────────────────────────────────
const PAGES = {
  overview:     OverviewPage,
  transactions: TransactionsPage,
  budget:       BudgetPage,
  analytics:    AnalyticsPage,
};

export default function Dashboard() {
  const { activePage } = useFinance();
  const Page = PAGES[activePage] ?? OverviewPage;
  return (
    <main style={{ padding: '28px 28px 40px', maxWidth: 1200, width: '100%' }}>
      <Page />
    </main>
  );
}
