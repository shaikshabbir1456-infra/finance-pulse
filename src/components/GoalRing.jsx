import { useState } from 'react';
import { Edit3, CheckCircle } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { useCountUp } from '../hooks/useCountUp';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

// Circular SVG ring progress
function RingProgress({ pct, size = 160, stroke = 10, color = '#a855f7', bg = 'rgba(255,255,255,0.05)' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const filled = circ * Math.min(pct, 1);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={`${filled} ${circ}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 1s cubic-bezier(0.4,0,0.2,1)', filter: `drop-shadow(0 0 6px ${color}80)` }}
      />
    </svg>
  );
}

export default function GoalRing() {
  const { totalBalance, goal, setGoal, role } = useFinance();
  const [editing, setEditing] = useState(false);
  const [tempTarget, setTempTarget] = useState('');
  const [tempLabel, setTempLabel] = useState('');

  const saved   = Math.max(0, totalBalance);
  const target  = goal.target || 50000;
  const pct     = Math.min(saved / target, 1);
  const animSaved  = useCountUp(saved, 1300);
  const animTarget = useCountUp(target, 1300);
  const isAdmin = role === 'admin';

  const openEdit = () => {
    setTempTarget(String(goal.target));
    setTempLabel(goal.label);
    setEditing(true);
  };
  const saveEdit = () => {
    const t = parseFloat(tempTarget);
    if (t > 0) setGoal({ target: t, label: tempLabel || goal.label });
    setEditing(false);
  };

  const ring = pct >= 1 ? '#34d399' : pct >= 0.6 ? '#06b6d4' : pct >= 0.3 ? '#a855f7' : '#f97316';

  return (
    <div className="glass-card glow-violet card-lift animate-fade-up" style={{ padding: '24px', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div className="section-title">Savings Goal</div>
          <div className="section-sub">{goal.label}</div>
        </div>
        {isAdmin && !editing && (
          <button onClick={openEdit} title="Edit goal" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 4 }}>
            <Edit3 size={15} />
          </button>
        )}
      </div>

      {/* Ring */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <RingProgress pct={pct} color={ring} size={160} stroke={12} />
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: ring, letterSpacing: '-0.04em' }}>
              {Math.round(pct * 100)}%
            </div>
            <div style={{ fontSize: '0.65rem', color: '#334155', fontWeight: 600, marginTop: 2 }}>
              {pct >= 1 ? '🎉 Goal Reached!' : 'of goal'}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, textAlign: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '10px 8px', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#334155', marginBottom: 4 }}>Saved</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: ring }}>{fmt(animSaved)}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '10px 8px', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#334155', marginBottom: 4 }}>Target</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: '#475569' }}>{fmt(animTarget)}</div>
          </div>
        </div>

        {/* Remaining */}
        {pct < 1 && (
          <div style={{ fontSize: '0.75rem', color: '#475569', textAlign: 'center' }}>
            {fmt(Math.max(target - saved, 0))} remaining to reach your goal
          </div>
        )}
      </div>

      {/* Edit overlay */}
      {editing && (
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 20, padding: 20,
          background: 'rgba(8,8,19,0.96)', display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div className="section-title">Edit Goal</div>

          <div>
            <label className="aurora-label">Goal Label</label>
            <input className="aurora-input" value={tempLabel} onChange={(e) => setTempLabel(e.target.value)} placeholder="e.g. Emergency Fund" />
          </div>
          <div>
            <label className="aurora-label">Target Amount (₹)</label>
            <input className="aurora-input" type="number" value={tempTarget} onChange={(e) => setTempTarget(e.target.value)} placeholder="50000" />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
            <button onClick={() => setEditing(false)} className="btn-ghost" style={{ flex: 1, padding: '9px 0', fontSize: '0.8rem' }}>Cancel</button>
            <button onClick={saveEdit} className="btn-aurora" style={{ flex: 1, padding: '9px 0', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <CheckCircle size={14} /> Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
