import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES } from '../data/mockData';

const today = new Date().toISOString().split('T')[0];
const EMPTY  = { description: '', amount: '', category: CATEGORIES[0], type: 'expense', date: today };

export default function TransactionModal({ isOpen, onClose, editingTxn }) {
  const { addTransaction, editTransaction } = useFinance();
  const [form, setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editingTxn ? { ...editingTxn, amount: String(editingTxn.amount) } : EMPTY);
    setErrors({});
  }, [editingTxn, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    const txn = { ...form, amount: parseFloat(form.amount), id: editingTxn?.id ?? `txn_${Date.now()}` };
    editingTxn ? editTransaction(txn) : addTransaction(txn);
    onClose();
  };

  const F = ({ label, error, children }) => (
    <div>
      <label className="aurora-label">{label}</label>
      {children}
      {error && <p style={{ marginTop: 4, fontSize: '0.72rem', color: '#fb7185' }}>{error}</p>}
    </div>
  );

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.78)' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0 }} />
      <div style={{
        position: 'relative', width: '100%', maxWidth: 440,
        background: '#070712', border: '1px solid rgba(124,58,237,0.3)',
        borderRadius: 24, padding: 28,
        boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 40px 80px rgba(0,0,0,0.7)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <div className="section-title">{editingTxn ? 'Edit Transaction' : 'New Transaction'}</div>
            <div className="section-sub">{editingTxn ? 'Update this record' : 'Add a new income or expense'}</div>
          </div>
          <button
            id="modal-close-btn"
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.06)', border: 'none', cursor: 'pointer', borderRadius: 10, padding: 8, color: '#475569', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#94a3b8'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; }}
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <F label="Description" error={errors.description}>
            <input id="modal-description" type="text" placeholder="e.g. Grocery Shopping"
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="aurora-input" />
          </F>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <F label="Amount (₹)" error={errors.amount}>
              <input id="modal-amount" type="number" min="0" step="0.01" placeholder="0"
                value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="aurora-input" style={{ fontFamily: 'var(--font-mono)' }} />
            </F>
            <F label="Date" error={errors.date}>
              <input id="modal-date" type="date" value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="aurora-input" />
            </F>
          </div>

          <F label="Category">
            <select id="modal-category" value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="aurora-input">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </F>

          <F label="Type">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {['expense', 'income'].map((t) => (
                <button key={t} type="button" id={`modal-type-${t}`}
                  onClick={() => setForm({ ...form, type: t })}
                  style={{
                    padding: '10px 0', borderRadius: 12, cursor: 'pointer',
                    fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 700,
                    border: `1px solid ${form.type === t ? (t === 'income' ? 'rgba(16,185,129,0.5)' : 'rgba(244,63,94,0.5)') : 'var(--border-subtle)'}`,
                    background: form.type === t
                      ? t === 'income' ? 'rgba(16,185,129,0.18)' : 'rgba(244,63,94,0.18)'
                      : 'rgba(255,255,255,0.03)',
                    color: form.type === t
                      ? t === 'income' ? '#34d399' : '#fb7185'
                      : '#334155',
                    transition: 'all 0.2s',
                  }}>
                  {t === 'income' ? '▲ Income' : '▼ Expense'}
                </button>
              ))}
            </div>
          </F>

          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button type="button" onClick={onClose} className="btn-ghost"
              style={{ flex: 1, padding: '11px 0', fontSize: '0.875rem' }}>
              Cancel
            </button>
            <button id="modal-submit-btn" type="submit" className="btn-aurora"
              style={{ flex: 1, padding: '11px 0', fontSize: '0.875rem' }}>
              {editingTxn ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
