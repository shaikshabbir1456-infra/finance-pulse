import { Search, SlidersHorizontal, ChevronUp, ChevronDown } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const TYPE_OPTIONS = [
  { value: 'all',     label: 'All' },
  { value: 'income',  label: '▲ Income' },
  { value: 'expense', label: '▼ Expense' },
];

export default function TransactionFilters() {
  const { filters, setFilter } = useFinance();

  const toggleDir = () => setFilter({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' });

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      {/* Search */}
      <div style={{ position: 'relative', flex: '1 1 200px' }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#334155', pointerEvents: 'none' }} />
        <input
          id="transaction-search"
          type="text"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
          className="aurora-input"
          style={{ paddingLeft: 36 }}
        />
      </div>

      {/* Type pills */}
      <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: 4, gap: 4 }}>
        {TYPE_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            id={`filter-type-${value}`}
            onClick={() => setFilter({ type: value })}
            style={{
              padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: 600,
              transition: 'all 0.2s',
              background: filters.type === value
                ? value === 'income' ? 'rgba(16,185,129,0.25)' : value === 'expense' ? 'rgba(244,63,94,0.25)' : 'linear-gradient(135deg, rgba(124,58,237,0.35), rgba(6,182,212,0.2))'
                : 'transparent',
              color: filters.type === value
                ? value === 'income' ? '#34d399' : value === 'expense' ? '#fb7185' : '#a855f7'
                : '#334155',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <SlidersHorizontal size={14} style={{ color: '#334155' }} />
        <select
          id="sort-field-select"
          value={filters.sortField}
          onChange={(e) => setFilter({ sortField: e.target.value })}
          className="aurora-input"
          style={{ width: 'auto', paddingRight: 28 }}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
        <button
          id="sort-dir-toggle"
          onClick={toggleDir}
          style={{
            display: 'flex', alignItems: 'center', gap: 4, padding: '7px 10px',
            background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)',
            borderRadius: 10, cursor: 'pointer', fontFamily: 'var(--font-display)',
            fontSize: '0.72rem', color: '#475569',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#94a3b8'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; }}
        >
          {filters.sortDir === 'asc' ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {filters.sortDir === 'asc' ? 'Asc' : 'Desc'}
        </button>
      </div>
    </div>
  );
}
