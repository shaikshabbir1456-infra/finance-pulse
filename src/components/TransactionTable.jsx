import { Pencil, Trash2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORY_COLORS } from '../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const fmtDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export default function TransactionTable({ onEdit }) {
  const { filteredTransactions, deleteTransaction, role } = useFinance();
  const isAdmin = role === 'admin';

  if (filteredTransactions.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
        <div style={{ fontSize: '1rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>No transactions found</div>
        <div style={{ fontSize: '0.8rem', color: '#1e293b' }}>Try changing your search query or filters</div>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="aurora-table" style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>Date</th>
            <th style={{ textAlign: 'left' }}>Description</th>
            <th style={{ textAlign: 'left' }}>Category</th>
            <th style={{ textAlign: 'left' }}>Type</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
            {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((txn) => {
            const catColor = CATEGORY_COLORS[txn.category] ?? '#6b7280';
            return (
              <tr key={txn.id}>
                <td style={{ color: '#475569', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  {fmtDate(txn.date)}
                </td>
                <td style={{ fontWeight: 600, color: '#cbd5e1', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {txn.description}
                </td>
                <td>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '3px 10px', borderRadius: 99,
                    background: `${catColor}18`,
                    border: `1px solid ${catColor}30`,
                    fontSize: '0.72rem', fontWeight: 600, color: catColor,
                    whiteSpace: 'nowrap',
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: catColor, display: 'inline-block', boxShadow: `0 0 4px ${catColor}` }} />
                    {txn.category}
                  </span>
                </td>
                <td>
                  <span className={txn.type === 'income' ? 'pill-income' : 'pill-expense'}>
                    {txn.type === 'income' ? '▲' : '▼'} {txn.type}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.9rem',
                    color: txn.type === 'income' ? '#34d399' : '#fb7185',
                  }}>
                    {txn.type === 'income' ? '+' : '−'}{fmt(txn.amount)}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                      <button
                        id={`edit-btn-${txn.id}`}
                        onClick={() => onEdit(txn)}
                        title="Edit"
                        style={{
                          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
                          borderRadius: 8, color: '#334155', transition: 'all 0.15s',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(124,58,237,0.2)'; e.currentTarget.style.color = '#a855f7'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#334155'; }}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        id={`delete-btn-${txn.id}`}
                        onClick={() => { if (window.confirm('Delete this transaction?')) deleteTransaction(txn.id); }}
                        title="Delete"
                        style={{
                          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
                          borderRadius: 8, color: '#334155', transition: 'all 0.15s',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(244,63,94,0.2)'; e.currentTarget.style.color = '#fb7185'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#334155'; }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
