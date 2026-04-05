import { TrendingUp, TrendingDown, Flame, Lightbulb } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORY_COLORS } from '../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function InsightsPanel() {
  const { thisMonthExpenses, lastMonthExpenses, highestCategory, categorySpending } = useFinance();

  const pctChange = lastMonthExpenses > 0
    ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
    : 0;
  const isUp = pctChange > 0;

  const insights = [
    {
      id: 'top-category',
      icon: Flame,
      iconColor: '#f97316',
      title: 'Highest Spending',
      body: highestCategory
        ? <span>Top category this month: <strong style={{ color: CATEGORY_COLORS[highestCategory.name] ?? '#a855f7' }}>{highestCategory.name}</strong> at {fmt(highestCategory.value)}</span>
        : 'No spending data this month yet.',
    },
    {
      id: 'mom',
      icon: isUp ? TrendingUp : TrendingDown,
      iconColor: isUp ? '#fb7185' : '#34d399',
      title: 'Month vs Last Month',
      body: lastMonthExpenses === 0
        ? 'No comparison data.'
        : <span>
            You spent{' '}
            <strong style={{ color: isUp ? '#fb7185' : '#34d399' }}>
              {Math.abs(pctChange).toFixed(1)}% {isUp ? 'more' : 'less'}
            </strong>{' '}
            this month · {fmt(thisMonthExpenses)} vs {fmt(lastMonthExpenses)}
          </span>,
    },
    {
      id: 'tip',
      icon: Lightbulb,
      iconColor: '#fbbf24',
      title: 'Smart Tip',
      body: categorySpending.length > 1
        ? <span>Consider trimming <strong style={{ color: '#fbbf24' }}>{categorySpending[1]?.name}</strong> ({fmt(categorySpending[1]?.value)}) to boost savings this month.</span>
        : 'Add more transactions to unlock personalised tips.',
    },
  ];

  return (
    <div className="glass-card animate-fade-up" style={{ padding: 24 }}>
      <div className="section-title" style={{ marginBottom: 2 }}>Smart Insights</div>
      <div className="section-sub" style={{ marginBottom: 20 }}>AI-driven observations about your spend</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {insights.map(({ id, icon: Icon, iconColor, title, body }) => (
          <div key={id} style={{
            display: 'flex', gap: 14, padding: '14px 16px',
            background: 'rgba(255,255,255,0.03)', borderRadius: 14,
            border: '1px solid rgba(255,255,255,0.04)',
            transition: 'background 0.2s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
          >
            <div style={{
              width: 38, height: 38, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${iconColor}18`, border: `1px solid ${iconColor}30`, flexShrink: 0,
            }}>
              <Icon size={17} style={{ color: iconColor }} />
            </div>
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#334155', marginBottom: 5 }}>
                {title}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.5 }}>{body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
