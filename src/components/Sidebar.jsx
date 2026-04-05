import {
  LayoutDashboard, CreditCard, PieChart, Target,
  Shield, Eye, Download, ChevronRight, Zap,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const PAGES = [
  { id: 'overview',      label: 'Overview',      icon: LayoutDashboard },
  { id: 'transactions',  label: 'Transactions',  icon: CreditCard },
  { id: 'budget',        label: 'Budget',         icon: Target },
  { id: 'analytics',     label: 'Analytics',      icon: PieChart },
];

export default function Sidebar() {
  const { activePage, setActivePage, role, setRole, exportCSV } = useFinance();

  return (
    <nav className="sidebar" role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(124,58,237,0.4)',
            flexShrink: 0,
          }}>
            <Zap size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.02em', color: '#f1f5f9' }}>
              Finance<span className="text-aurora-violet" style={{ color: '#a855f7' }}>Pulse</span>
            </div>
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.12em', color: '#334155', textTransform: 'uppercase', fontWeight: 600 }}>
              Aurora Edition
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'var(--border-subtle)', margin: '0 16px 16px' }} />

      {/* Nav items */}
      <div style={{ padding: '0 12px', flex: 1 }}>
        <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', color: '#1e293b', textTransform: 'uppercase', padding: '0 8px 8px' }}>
          Navigation
        </div>
        {PAGES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`nav-${id}`}
            onClick={() => setActivePage(id)}
            className={`nav-item ${activePage === id ? 'active' : ''}`}
            style={{ width: '100%', background: 'none', border: activePage === id ? undefined : 'none', marginBottom: 4 }}
          >
            <Icon size={17} className="nav-icon" style={{ flexShrink: 0, color: activePage === id ? '#a855f7' : '#334155' }} />
            <span>{label}</span>
            {activePage === id && (
              <ChevronRight size={14} style={{ marginLeft: 'auto', color: '#a855f7', opacity: 0.6 }} />
            )}
          </button>
        ))}
      </div>

      {/* Bottom section */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border-subtle)' }}>
        {/* Role switcher */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', color: '#1e293b', textTransform: 'uppercase', padding: '0 4px 8px' }}>
            Access Role
          </div>
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 4, border: '1px solid var(--border-subtle)' }}>
            {[{ value: 'admin', label: 'Admin', icon: Shield }, { value: 'viewer', label: 'Viewer', icon: Eye }].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                id={`sidebar-role-${value}`}
                onClick={() => setRole(value)}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  padding: '6px 4px', borderRadius: 8,
                  fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                  border: 'none',
                  background: role === value
                    ? 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))'
                    : 'transparent',
                  color: role === value ? '#c4b5fd' : '#334155',
                  transition: 'all 0.2s',
                  fontFamily: 'var(--font-display)',
                }}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Export CSV */}
        <button
          id="sidebar-export-csv"
          onClick={exportCSV}
          className="btn-ghost"
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '9px 12px', fontSize: '0.8rem' }}
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>
    </nav>
  );
}
