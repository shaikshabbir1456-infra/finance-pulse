import { useFinance } from '../context/FinanceContext';
import { CATEGORY_COLORS } from '../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function CategoryBars() {
  const { allTimeCategorySpending } = useFinance();

  const top6   = allTimeCategorySpending.slice(0, 6);
  const maxVal = top6[0]?.value || 1;

  if (!top6.length) {
    return <div style={{ color: '#334155', textAlign: 'center', padding: 40 }}>No expense data</div>;
  }

  return (
    <div className="glass-card animate-fade-up" style={{ padding: '24px' }}>
      <div className="section-title" style={{ marginBottom: 4 }}>Top Spending Categories</div>
      <div className="section-sub" style={{ marginBottom: 20 }}>All-time ranked by total amount</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {top6.map(({ name, value }, i) => {
          const pct  = value / maxVal;
          const color = CATEGORY_COLORS[name] ?? '#6b7280';

          return (
            <div key={name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#334155',
                    width: 20, textAlign: 'right', flexShrink: 0,
                  }}>
                    #{i + 1}
                  </span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1' }}>{name}</span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, color }}>
                  {fmt(value)}
                </span>
              </div>
              <div className="aurora-progress">
                <div
                  className="aurora-progress-fill"
                  style={{
                    width: `${pct * 100}%`,
                    background: `linear-gradient(90deg, ${color}cc, ${color})`,
                    boxShadow: `0 0 6px ${color}60`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
