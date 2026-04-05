import { useFinance } from '../context/FinanceContext';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

// Interpolate from #111 (empty) → red → orange → violet (very busy)
function intensityColor(pct) {
  if (pct === 0) return 'rgba(255,255,255,0.04)';
  if (pct < 0.25) return 'rgba(124,58,237,0.2)';
  if (pct < 0.5)  return 'rgba(124,58,237,0.45)';
  if (pct < 0.75) return 'rgba(249,115,22,0.55)';
  return 'rgba(244,63,94,0.7)';
}

const SHORT_DAY = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function SpendHeatmap() {
  const { dailySpending, maxDailySpend, daysThisMonth } = useFinance();

  const now = new Date();
  const year  = now.getFullYear();
  const month = now.getMonth();

  // Offset: which weekday does the 1st fall on?
  const firstDay = new Date(year, month, 1).getDay();

  const cells = [];

  // Empty leading cells
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: null, amount: 0 });
  }

  // Day cells
  for (let d = 1; d <= daysThisMonth; d++) {
    cells.push({ day: d, amount: dailySpending[d] || 0 });
  }

  const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="glass-card animate-fade-up" style={{ padding: 24 }}>
      <div className="section-title" style={{ marginBottom: 2 }}>Spending Heatmap</div>
      <div className="section-sub" style={{ marginBottom: 20 }}>{monthName} — daily spend intensity</div>

      {/* Day-of-week headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 6 }}>
        {SHORT_DAY.map((d) => (
          <div key={d} style={{ textAlign: 'center', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.06em', color: '#1e293b', textTransform: 'uppercase' }}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {cells.map((cell, i) => {
          if (!cell.day) {
            return <div key={`empty-${i}`} />;
          }
          const pct = cell.amount / maxDailySpend;
          const isToday = cell.day === now.getDate() && month === now.getMonth();
          return (
            <div
              key={cell.day}
              title={cell.amount > 0 ? `${cell.day}: ${fmt(cell.amount)}` : `${cell.day}: no spend`}
              style={{
                aspectRatio: '1',
                borderRadius: 8,
                background: intensityColor(pct),
                border: isToday ? '2px solid #a855f7' : '1px solid rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.65rem',
                fontFamily: 'var(--font-mono)',
                color: pct > 0.3 ? '#f1f5f9' : '#334155',
                fontWeight: 600,
                cursor: 'default',
                transition: 'transform 0.15s',
                boxShadow: isToday ? '0 0 10px rgba(168,85,247,0.4)' : 'none',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.15)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              {cell.day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.65rem', color: '#334155' }}>Low</span>
        {['rgba(124,58,237,0.2)', 'rgba(124,58,237,0.45)', 'rgba(249,115,22,0.55)', 'rgba(244,63,94,0.7)'].map((c, i) => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: 4, background: c, border: '1px solid rgba(255,255,255,0.06)' }} />
        ))}
        <span style={{ fontSize: '0.65rem', color: '#334155' }}>High</span>
      </div>
    </div>
  );
}
