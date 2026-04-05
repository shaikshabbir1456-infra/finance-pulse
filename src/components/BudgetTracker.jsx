import { useState } from 'react';
import { AlertTriangle, CheckCircle, Edit3 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORY_COLORS } from '../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function BudgetRow({ item }) {
  const { category, spent, budget, pct, over } = item;
  const color = over ? '#fb7185' : pct > 0.75 ? '#fbbf24' : CATEGORY_COLORS[category] ?? '#6366f1';

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {over
            ? <AlertTriangle size={13} style={{ color: '#fb7185', flexShrink: 0 }} />
            : pct >= 1
            ? <CheckCircle size={13} style={{ color: '#34d399', flexShrink: 0 }} />
            : <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block', boxShadow: `0 0 6px ${color}80` }} />
          }
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1' }}>{category}</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color, fontWeight: 700 }}>
            {fmt(spent)}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#334155' }}>
            {' '}/ {fmt(budget)}
          </span>
        </div>
      </div>
      <div className="aurora-progress">
        <div
          className="aurora-progress-fill"
          style={{
            width: `${Math.min(pct, 1) * 100}%`,
            background: over
              ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
              : pct > 0.75
              ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
              : `linear-gradient(90deg, ${color}aa, ${color})`,
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      </div>
      {over && (
        <div style={{ marginTop: 5, fontSize: '0.7rem', color: '#fb7185', fontWeight: 600 }}>
          ⚠ Over budget by {fmt(spent - budget)}
        </div>
      )}
    </div>
  );
}

// ── Budget Edit Modal ─────────────────────────────────────────────────────────
function BudgetsModal({ isOpen, onClose }) {
  const { budgets, setBudgets } = useFinance();
  const [vals, setVals] = useState(() => ({ ...budgets }));

  if (!isOpen) return null;

  const save = () => {
    const cleaned = {};
    Object.entries(vals).forEach(([k, v]) => {
      const n = parseFloat(v);
      if (!isNaN(n) && n >= 0) cleaned[k] = n;
    });
    setBudgets(cleaned);
    onClose();
  };

  const budgetCategories = Object.keys(budgets);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.75)' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0 }} />
      <div style={{
        position: 'relative', background: '#0a0a14', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24, padding: 24, width: '100%', maxWidth: 440,
        maxHeight: '80vh', overflowY: 'auto',
        boxShadow: '0 0 60px rgba(124,58,237,0.15)',
      }}>
        <div className="section-title" style={{ marginBottom: 4 }}>Set Monthly Budgets</div>
        <div className="section-sub" style={{ marginBottom: 20 }}>Define spending limits per category (₹)</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {budgetCategories.map((cat) => (
            <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                background: CATEGORY_COLORS[cat] ?? '#6b7280',
                boxShadow: `0 0 6px ${CATEGORY_COLORS[cat] ?? '#6b7280'}80`,
              }} />
              <span style={{ fontSize: '0.875rem', color: '#94a3b8', flex: 1, minWidth: 0 }}>{cat}</span>
              <input
                id={`budget-input-${cat.replace(/\s/g, '-')}`}
                type="number"
                min="0"
                value={vals[cat] ?? ''}
                onChange={(e) => setVals({ ...vals, [cat]: e.target.value })}
                className="aurora-input"
                style={{ width: 110, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button onClick={onClose} className="btn-ghost" style={{ flex: 1, padding: '10px 0', fontSize: '0.85rem' }}>Cancel</button>
          <button onClick={save} className="btn-aurora" style={{ flex: 1, padding: '10px 0', fontSize: '0.85rem' }}>Save Budgets</button>
        </div>
      </div>
    </div>
  );
}

// ── Main Budget Tracker ───────────────────────────────────────────────────────
export default function BudgetTracker() {
  const { budgetUtilisation, role } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);
  const isAdmin = role === 'admin';

  const overBudget = budgetUtilisation.filter((b) => b.over).length;

  return (
    <>
      <div className="glass-card animate-fade-up" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div className="section-title">Monthly Budgets</div>
            <div className="section-sub">
              {overBudget > 0
                ? <span style={{ color: '#fb7185' }}>⚠ {overBudget} categor{overBudget > 1 ? 'ies' : 'y'} over budget</span>
                : 'All within limits ✓'}
            </div>
          </div>
          {isAdmin && (
            <button
              id="edit-budgets-btn"
              onClick={() => setModalOpen(true)}
              className="btn-ghost"
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', fontSize: '0.78rem' }}
            >
              <Edit3 size={13} /> Edit Budgets
            </button>
          )}
        </div>

        {budgetUtilisation.length === 0 ? (
          <div style={{ color: '#334155', textAlign: 'center', padding: '30px 0', fontSize: '0.875rem' }}>
            No budgets set yet. Click "Edit Budgets" to get started.
          </div>
        ) : (
          budgetUtilisation.map((item) => <BudgetRow key={item.category} item={item} />)
        )}
      </div>

      <BudgetsModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
