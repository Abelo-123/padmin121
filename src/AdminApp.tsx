import { useState, useCallback, createContext, useContext, useRef } from 'react';
import { DashboardPage } from './pages/admin/DashboardPage';
import { UsersPage } from './pages/admin/UsersPage';
import { OrdersPage } from './pages/admin/OrdersPage';
import { DepositsPage } from './pages/admin/DepositsPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import { ServicesPage } from './pages/admin/ServicesPage';
import { ChatPage } from './pages/admin/ChatPage';
import { WithdrawalsPage } from './pages/admin/WithdrawalsPage';
import { FinancePage } from './pages/admin/FinancePage';
import { BroadcastPage } from './pages/admin/BroadcastPage';
import { loginAdmin, logoutAdmin, isLoggedIn } from './adminApi';

function LoginScreen({ onLoginSuccess }: { onLoginSuccess: () => void }) {
  const [botToken, setBotToken] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(false);
    if (!botToken || !password) return;

    setLoading(true);
    try {
      await loginAdmin(botToken, password);
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Invalid password or Bot Token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'radial-gradient(circle at top right, #1e1b4b, #09090b)',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      padding: 20
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 16,
        padding: '40px 32px',
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 100px rgba(99,102,241,0.15)',
        textAlign: 'center'
      }}>
        <div style={{
          width: 64,
          height: 64,
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          borderRadius: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          margin: '0 auto 24px',
          boxShadow: '0 0 30px rgba(99,102,241,0.4)'
        }}>🔑</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>Admin Access</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28 }}>Please enter your Bot Token and password</p>
        
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#ef4444',
            padding: '10px 14px',
            borderRadius: 8,
            fontSize: 13,
            marginBottom: 20,
            textAlign: 'left'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left', marginBottom: 20 }}>
            <label className="form-label" style={{ display: 'block', marginBottom: 8 }}>Bot Token</label>
            <input
              type="text"
              className="form-input"
              placeholder="123456789:AA..."
              value={botToken}
              onChange={e => setBotToken(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: 'rgba(0, 0, 0, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '12px 16px',
                borderRadius: 8,
                color: '#fff',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 0.2s',
                marginBottom: 16
              }}
              autoFocus
            />
            <label className="form-label" style={{ display: 'block', marginBottom: 8 }}>Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: 'rgba(0, 0, 0, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '12px 16px',
                borderRadius: 8,
                color: '#fff',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
          </div>
          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={loading || !botToken || !password}
            style={{
              padding: '12px 20px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              width: '100%',
              display: 'block'
            }}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}


// ─── Toast System ──────────────────────────────────────────────
type ToastType = 'success' | 'error' | 'info';
interface Toast { id: number; type: ToastType; message: string; }

interface AdminContextType {
  showToast: (type: ToastType, message: string) => void;
  navigate: (page: string, state?: any) => void;
  navState?: any;
  clearNavState: () => void;
}

export const AdminContext = createContext<AdminContextType>({
  showToast: () => {},
  navigate: () => {},
  navState: null,
  clearNavState: () => {},
});

export const useAdmin = () => useContext(AdminContext);

// ─── Page Type ─────────────────────────────────────────────────
type Page = 'dashboard' | 'finance' | 'users' | 'orders' | 'deposits' | 'settings' | 'services' | 'chat' | 'withdrawals' | 'broadcast';

const NAV_ITEMS: { id: Page; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'finance', label: 'Finance', icon: '💵' },
  { id: 'users', label: 'Users', icon: '👥' },
  { id: 'chat', label: 'Support Chat', icon: '💬' },
  { id: 'orders', label: 'Orders', icon: '📦' },
  { id: 'deposits', label: 'Deposits', icon: '💰' },
  { id: 'withdrawals', label: 'Withdrawals', icon: '💸' },
  { id: 'broadcast', label: 'Broadcasting', icon: '📢' },
  { id: 'services', label: 'Services', icon: '⚡' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

const PAGE_TITLES: Record<Page, string> = {
  dashboard: 'Dashboard',
  finance: 'Financial Overview',
  users: 'User Management',
  chat: 'Support Chat',
  orders: 'Order History',
  deposits: 'Deposit History',
  withdrawals: 'Withdrawals',
  broadcast: 'Real-time Telegram Broadcasting',
  services: 'Service Rates',
  settings: 'App Settings',
};

// ─── Main Admin App ────────────────────────────────────────────
export function AdminApp() {
  const [authenticated, setAuthenticated] = useState(isLoggedIn());
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [navState, setNavState] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const showToast = useCallback((type: ToastType, message: string) => {
    const id = ++toastId.current;
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const navigate = useCallback((page: string, state?: any) => {
    setCurrentPage(page as Page);
    setNavState(state || null);
    setSidebarOpen(false);
  }, []);

  const clearNavState = useCallback(() => {
    setNavState(null);
  }, []);


  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardPage />;
      case 'finance': return <FinancePage />;
      case 'users': return <UsersPage />;
      case 'chat': return <ChatPage />;
      case 'orders': return <OrdersPage />;
      case 'deposits': return <DepositsPage />;
      case 'withdrawals': return <WithdrawalsPage />;
      case 'broadcast': return <BroadcastPage />;
      case 'services': return <ServicesPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  if (!authenticated) {
    return <LoginScreen onLoginSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <AdminContext.Provider value={{ showToast, navigate, navState, clearNavState }}>
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'sidebar--open' : ''}`}>
          <div className="sidebar__brand">
            <div className="sidebar__logo">P</div>
            <div>
              <div className="sidebar__title">Paxyo</div>
              <div className="sidebar__subtitle">Admin Panel</div>
            </div>
          </div>

          <nav className="sidebar__nav" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 70px)' }}>
            <div className="sidebar__section-label">Main</div>
            {NAV_ITEMS.slice(0, 5).map(item => (
              <div
                key={item.id}
                className={`sidebar__link ${currentPage === item.id ? 'sidebar__link--active' : ''}`}
                onClick={() => { setCurrentPage(item.id); setSidebarOpen(false); }}
              >
                <span className="sidebar__link-icon">{item.icon}</span>
                {item.label}
              </div>
            ))}
            <div className="sidebar__section-label">Configuration</div>
            {NAV_ITEMS.slice(5).map(item => (
              <div
                key={item.id}
                className={`sidebar__link ${currentPage === item.id ? 'sidebar__link--active' : ''}`}
                onClick={() => { setCurrentPage(item.id); setSidebarOpen(false); }}
              >
                <span className="sidebar__link-icon">{item.icon}</span>
                {item.label}
              </div>
            ))}

            <div
              className="sidebar__link"
              style={{ marginTop: 'auto', color: '#ef4444' }}
              onClick={() => { logoutAdmin(); setAuthenticated(false); }}
            >
              <span className="sidebar__link-icon">🚪</span>
              Sign Out
            </div>
          </nav>


        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="main-content">
          <header className="header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
              <h1 className="header__title">{PAGE_TITLES[currentPage]}</h1>
            </div>
            <div className="header__actions">
              <div className="user-info">
                <div>
                  <div className="user-info__name">Admin</div>
                  <div className="user-info__sub">Paxyo Panel</div>
                </div>
                <div className="user-avatar">A</div>
              </div>
            </div>
          </header>

          <div className="page-content">
            {renderPage()}
          </div>
        </main>

        {/* Toasts */}
        <div className="toast-container">
          {toasts.map(t => (
            <div key={t.id} className={`toast toast--${t.type}`}>
              {t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'} {t.message}
            </div>
          ))}
        </div>
      </div>
    </AdminContext.Provider>
  );
}
