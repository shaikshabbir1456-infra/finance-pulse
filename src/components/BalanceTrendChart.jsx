import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from 'recharts';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, notation: 'compact' }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(10,10,22,0.97)', border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 14, padding: '12px 16px', boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      fontFamily: 'var(--font-display)',
    }}>
      <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: 10, letterSpacing: '0.04em' }}>{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, display: 'inline-block', boxShadow: `0 0 6px ${entry.color}` }} />
          <span style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'capitalize' }}>{entry.name}:</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, color: entry.color }}>{fmt(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart({ data }) {
  if (!data?.length) {
    return <div style={{ textAlign: 'center', color: '#334155', padding: 60 }}>No data yet</div>;
  }

  return (
    <div className="glass-card animate-fade-up" style={{ padding: 24 }}>
      <div className="section-title" style={{ marginBottom: 2 }}>Balance Trend</div>
      <div className="section-sub" style={{ marginBottom: 24 }}>Monthly income · expenses · net balance</div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            {[
              { id: 'income',   color: '#10b981' },
              { id: 'expenses', color: '#f43f5e' },
              { id: 'balance',  color: '#a855f7' },
            ].map(({ id, color }) => (
              <linearGradient key={id} id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#334155', fontSize: 11, fontFamily: 'var(--font-display)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fill: '#334155', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} width={56} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle" iconSize={7}
            wrapperStyle={{ fontSize: 11, fontFamily: 'var(--font-display)', color: '#475569', paddingTop: 16 }}
          />
          <Area type="monotone" dataKey="income"   name="Income"   stroke="#10b981" strokeWidth={2} fill="url(#grad-income)"   dot={false} activeDot={{ r: 4, fill: '#10b981' }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#grad-expenses)" dot={false} activeDot={{ r: 4, fill: '#f43f5e' }} />
          <Area type="monotone" dataKey="balance"  name="Balance"  stroke="#a855f7" strokeWidth={2.5} fill="url(#grad-balance)" strokeDasharray="6 3" dot={false} activeDot={{ r: 5, fill: '#a855f7', filter: 'drop-shadow(0 0 6px #a855f7)' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
