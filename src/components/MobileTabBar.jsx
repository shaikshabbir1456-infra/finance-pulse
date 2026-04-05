import { LayoutDashboard, CreditCard, Target, PieChart } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const TABS = [
  { id: 'overview',     label: 'Overview',     icon: LayoutDashboard },
  { id: 'transactions', label: 'Txns',          icon: CreditCard },
  { id: 'budget',       label: 'Budget',        icon: Target },
  { id: 'analytics',   label: 'Analytics',     icon: PieChart },
];

export default function MobileTabBar() {
  const { activePage, setActivePage } = useFinance();

  return (
    <div className="mobile-tabs">
      {TABS.map(({ id, label, icon: Icon }) => {
        const active = activePage === id;
        return (
          <button
            key={id}
            id={`mobile-tab-${id}`}
            onClick={() => setActivePage(id)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 4, background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-display)', fontSize: '0.62rem', fontWeight: 600,
              color: active ? '#a855f7' : '#334155',
              transition: 'color 0.2s',
              padding: '4px 0',
            }}
          >
            <Icon size={20} style={{ filter: active ? 'drop-shadow(0 0 6px #a855f7)' : 'none', transition: 'filter 0.2s' }} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
