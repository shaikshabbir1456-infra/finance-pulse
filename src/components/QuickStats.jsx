import { TrendingUp, TrendingDown, Zap, ShoppingBag } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { useCountUp } from '../hooks/useCountUp';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function QuickStat({ icon: Icon, label, value, sub, accentColor, mono }) {
  return (
    <div className="glass-card animate-fade-up" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 44, height: 44, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `${accentColor}18`, border: `1px solid ${accentColor}30`, flexShrink: 0,
      }}>
        <Icon size={19} style={{ color: accentColor }} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#475569', marginBottom: 4 }}>
          {label}
        </div>
        <div style={{
          fontFamily: mono ? 'var(--font-mono)' : 'var(--font-display)',
          fontSize: mono ? '1rem' : '1.05rem',
          fontWeight: 700,
          color: accentColor,
          letterSpacing: mono ? '-0.03em' : 'normal',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {value}
        </div>
        {sub && <div style={{ fontSize: '0.72rem', color: '#334155', marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

export default function QuickStats() {
  const { savingsRate, avgDailySpend, biggestTxn } = useFinance();

  const animatedSavings = useCountUp(Math.round(savingsRate), 1000);
  const animatedDaily   = useCountUp(Math.round(avgDailySpend), 1000);

  const isGoodSavings = savingsRate >= 20;
  const isBadSavings  = savingsRate < 0;

  const savingsColor = isBadSavings ? '#fb7185' : isGoodSavings ? '#34d399' : '#fbbf24';

  return (
    <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
      <QuickStat
        icon={isGoodSavings ? TrendingUp : TrendingDown}
        label="Savings Rate"
        value={`${animatedSavings}%`}
        sub={isGoodSavings ? '🎉 Great job!' : isBadSavings ? '⚠ Overspending' : '📊 Keep it up'}
        accentColor={savingsColor}
        mono
      />
      <QuickStat
        icon={Zap}
        label="Avg Daily Spend"
        value={fmt(animatedDaily)}
        sub="Based on this month"
        accentColor="#f97316"
        mono
      />
      <QuickStat
        icon={ShoppingBag}
        label="Biggest Transaction"
        value={biggestTxn ? fmt(biggestTxn.amount) : '—'}
        sub={biggestTxn ? biggestTxn.description : 'No data'}
        accentColor="#06b6d4"
        mono
      />
    </div>
  );
}
