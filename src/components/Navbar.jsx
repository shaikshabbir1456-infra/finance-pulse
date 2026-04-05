import { Moon, Sun, Shield, Eye, Download, BarChart2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const ROLES = [
  { value: 'admin', label: 'Admin', icon: Shield },
  { value: 'viewer', label: 'Viewer', icon: Eye },
];

export default function Navbar() {
  const { role, setRole, darkMode, toggleDarkMode, exportCSV } = useFinance();

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-gray-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
            <BarChart2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-100">
            Finance<span className="text-indigo-400">Pulse</span>
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Export CSV */}
          <button
            id="export-csv-btn"
            onClick={exportCSV}
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-400 hover:bg-white/10 hover:text-gray-200 transition"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>

          {/* Role switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
            {ROLES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                id={`role-${value}`}
                onClick={() => setRole(value)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  role === value
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <button
            id="dark-mode-toggle"
            onClick={toggleDarkMode}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200 transition"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
