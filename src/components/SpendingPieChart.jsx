import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
} from 'recharts';
import { CATEGORY_COLORS } from '../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  const color = CATEGORY_COLORS[name] ?? '#6b7280';
  return (
    <div style={{
      background: 'rgba(10,10,22,0.97)', border: `1px solid ${color}40`,
      borderRadius: 12, padding: '10px 14px', fontFamily: 'var(--font-display)',
      boxShadow: `0 0 20px ${color}25`,
    }}>
      <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', marginBottom: 4 }}>{name}</p>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700, color }}>{fmt(value)}</p>
    </div>
  );
};

// Only show label > 8%
const RADIAN = Math.PI / 180;
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  if (percent < 0.08) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={11} fontWeight={700} fontFamily="var(--font-mono)">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SpendingPieChart({ data }) {
  if (!data?.length) {
    return (
      <div className="glass-card animate-fade-up" style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>📭</div>
        <div style={{ color: '#334155', fontSize: '0.875rem' }}>No spending this month</div>
      </div>
    );
  }

  return (
    <div className="glass-card animate-fade-up" style={{ padding: 24 }}>
      <div className="section-title" style={{ marginBottom: 2 }}>Category Breakdown</div>
      <div className="section-sub" style={{ marginBottom: 12 }}>Current month expenses</div>

      <ResponsiveContainer width="100%" height={290}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="48%"
            innerRadius={58} outerRadius={98}
            paddingAngle={4}
            dataKey="value"
            labelLine={false}
            label={renderLabel}
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={CATEGORY_COLORS[entry.name] ?? '#6b7280'}
                stroke="transparent"
                style={{ filter: 'drop-shadow(0 0 4px currentColor)' }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle" iconSize={7}
            wrapperStyle={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', color: '#475569', paddingTop: 8 }}
            formatter={(v) => <span style={{ color: '#94a3b8' }}>{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
