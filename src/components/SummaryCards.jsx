import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import { useFinance } from '../context/FinanceContext';

const CURRENCY = '₹';

function fmt(n) {
  if (n >= 100000) return `${CURRENCY}${(n / 100000).toFixed(1)}L`;
  if (n >= 1000)   return `${CURRENCY}${(n / 1000).toFixed(1)}K`;
  return `${CURRENCY}${Math.round(n).toLocaleString('en-IN')}`;
}

// Inline SVG sparkline — renders a polyline path from an array of numbers
function Sparkline({ data, color, height = 40 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 100;
  const step = w / (data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${height - ((v - min) / range) * (height - 6) - 3}`)
    .join(' ');
  return (
    <svg viewBox={`0 0 100 ${height}`} style={{ width: '100%', height, overflow: 'visible' }} preserveAspectRatio="none">
      {/* gradient fill under line */}
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill={`url(#sg-${color.replace('#','')})`}
        stroke="none"
        points={`0,${height} ${points} ${w},${height}`}
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      {/* last dot */}
      {data.length > 0 && (() => {
        const last = data[data.length - 1];
        const x = (data.length - 1) * step;
        const y = height - ((last - min) / range) * (height - 6) - 3;
        return <circle cx={x} cy={y} r="2.5" fill={color} />;
      })()}
    </svg>
  );
}

const CARDS = [
  {
    key: 'balance',
    label: 'Net Balance',
    icon: Wallet,
    color: '#a855f7',
    glowClass: 'glow-violet',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.18), rgba(6,182,212,0.08))',
    border: 'rgba(124,58,237,0.35)',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    color: '#34d399',
    glowClass: 'glow-green',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.06))',
    border: 'rgba(16,185,129,0.3)',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: '#fb7185',
    glowClass: 'glow-coral',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.15), rgba(249,115,22,0.06))',
    border: 'rgba(244,63,94,0.3)',
  },
];

function StatCard({ definition, value, sparkline }) {
  const { label, icon: Icon, color, gradient, border } = definition;
  const count = useCountUp(Math.abs(value), 1200);

  return (
    <div
      className="glass-card card-lift animate-fade-up"
      style={{ background: gradient, borderColor: border, padding: '22px 22px 16px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background ambient glow */}
      <div style={{
        position: 'absolute', right: -20, top: -20, width: 100, height: 100,
        borderRadius: '50%',
        background: color,
        opacity: 0.06,
        filter: 'blur(30px)',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 8 }}>
            {label}
          </div>
          <div className="stat-number" style={{ color }}>
            {value < 0 ? '-' : ''}{fmt(count)}
          </div>
        </div>
        <div style={{
          width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `${color}20`,
          border: `1px solid ${color}30`,
          flexShrink: 0,
        }}>
          <Icon size={18} style={{ color }} />
        </div>
      </div>

      {/* Sparkline */}
      <div style={{ marginTop: 4, opacity: 0.8 }}>
        <Sparkline data={sparkline} color={color} height={38} />
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses, monthlyTrend } = useFinance();

  const incomeSparkline   = monthlyTrend.map((m) => m.income);
  const expenseSparkline  = monthlyTrend.map((m) => m.expenses);
  const balanceSparkline  = monthlyTrend.map((m) => m.balance);

  const values = { balance: totalBalance, income: totalIncome, expenses: totalExpenses };
  const sparklines = { balance: balanceSparkline, income: incomeSparkline, expenses: expenseSparkline };

  return (
    <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      {CARDS.map((def) => (
        <StatCard key={def.key} definition={def} value={values[def.key]} sparkline={sparklines[def.key]} />
      ))}
    </div>
  );
}
