import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import MobileTabBar from './components/MobileTabBar';
import Dashboard from './pages/Dashboard';

function AppShell() {
  return (
    <div className="app-shell">
      {/* Sidebar (desktop) */}
      <Sidebar />

      {/* Main content area */}
      <div className="main-content">
        <Dashboard />
      </div>

      {/* Bottom tab bar (mobile) */}
      <MobileTabBar />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppShell />
    </FinanceProvider>
  );
}
