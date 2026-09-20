import { useState, useEffect } from 'react';
import { getDashboardStats, getOrders, type DashboardStats, type AdminOrder } from '../../adminApi';
import { useAdmin } from '../../AdminApp';

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderSearch, setOrderSearch] = useState('');
  const [dashOrders, setDashOrders] = useState<AdminOrder[]>([]);
  const [dashLoading, setDashLoading] = useState(false);
  const { showToast, navigate } = useAdmin();

  useEffect(() => {
    loadStats();
  }, []);

  useEffect(() => {
    if (!stats) return;
    const term = orderSearch.trim();
    if (term === '') {
      setDashOrders(stats.recentOrders);
      setDashLoading(false);
      return;
    }
    const t = setTimeout(() => {
      setDashLoading(true);
      getOrders(1, term, '').then(res => {
        setDashOrders(res.orders.slice(0, 10));
      }).catch(() => {
        setDashOrders([]);
      }).finally(() => setDashLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [orderSearch, stats]);

  async function loadStats() {
    try {
      setLoading(true);
      const data = await getDashboardStats();
      setStats(data);
      setDashOrders(data.recentOrders);
    } catch (err: any) {
      showToast('error', 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!stats) return <div className="loading-center">No data</div>;

  return (
    <>
      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card" onClick={() => navigate('users')} style={{ cursor: 'pointer' }}>
          <div className="stat-card__header">
            <span className="stat-card__label">Total Users</span>
            <div className="stat-card__icon stat-card__icon--purple">👥</div>
          </div>
          <div className="stat-card__value">{stats.totalUsers.toLocaleString()}</div>
          <div className="stat-card__change">Registered accounts</div>
        </div>

        <div className="stat-card" onClick={() => navigate('orders')} style={{ cursor: 'pointer' }}>
          <div className="stat-card__header">
            <span className="stat-card__label">Total Orders</span>
            <div className="stat-card__icon stat-card__icon--blue">📦</div>
          </div>
          <div className="stat-card__value">{stats.totalOrders.toLocaleString()}</div>
          <div className="stat-card__change">All time orders</div>
        </div>

        <div className="stat-card" onClick={() => navigate('deposits')} style={{ cursor: 'pointer' }}>
          <div className="stat-card__header">
            <span className="stat-card__label">Total Deposits</span>
            <div className="stat-card__icon stat-card__icon--green">💰</div>
          </div>
          <div className="stat-card__value">{stats.totalDeposits.toLocaleString()}</div>
          <div className="stat-card__change">Completed deposits</div>
        </div>

        <div className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Revenue (ETB)</span>
            <div className="stat-card__icon stat-card__icon--orange">📈</div>
          </div>
          <div className="stat-card__value">{stats.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
          <div className="stat-card__change">Total deposited amount</div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="data-table-wrapper" style={{ marginBottom: 20 }}>
        <div className="data-table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h3 className="data-table-header__title" style={{ margin: 0 }}>Recent Orders</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div className="search-bar" style={{ marginBottom: 0 }}>
              <span className="search-bar__icon">🔍</span>
              <input className="search-bar__input" placeholder="Search orders..." value={orderSearch} onChange={e => setOrderSearch(e.target.value)} />
            </div>
            <button className="btn btn--secondary btn--sm" onClick={() => navigate('orders')}>View All</button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Service Name</th>
              <th>Link</th>
              <th>Starting From</th>
              <th>Qty</th>
              <th>Remains</th>
              <th>Cost (ETB)</th>
              <th>Status</th>
              <th>Provider ID</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {dashLoading ? (
              <tr><td colSpan={11} className="loading-center"><div className="spinner" /></td></tr>
            ) : dashOrders.length === 0 ? (
              <tr><td colSpan={11} className="data-table-empty">No orders found</td></tr>
            ) : dashOrders.map(o => {
              const orderIdDisplay = o.api_order_id || o.provider_order_id || o.id;
              const linkUrl = o.target_link || (o as any).link || (o as any).target || '';
              const formattedLink = linkUrl.startsWith('http') || linkUrl.startsWith('t.me') || linkUrl.startsWith('@')
                ? (linkUrl.startsWith('@') ? `https://t.me/${linkUrl.slice(1)}` : linkUrl)
                : (linkUrl ? `https://${linkUrl}` : '');
              return (
                <tr key={o.id}>
                  <td style={{ fontWeight: 600 }}>#{orderIdDisplay}</td>
                  <td>
                    <div
                      className="user-info user-info--clickable"
                      onClick={() => navigate('users', { search: o.user_id, highlightUserId: o.user_id })}
                      title="Click to view user in User Management"
                    >
                      <div className="user-avatar">{(o.first_name || o.user_id)?.[0]?.toUpperCase() || '?'}</div>
                      <div>
                        <div className="user-info__name">{o.first_name || o.user_id}</div>
                        {o.username && <div className="user-info__sub">@{o.username}</div>}
                      </div>
                    </div>
                  </td>
                  <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={o.service_name ? `${o.service_id} - ${o.service_name}` : String(o.service_id)}>
                    <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{o.service_id}</span>
                    {o.service_name && <span style={{ color: '#e2e8f0', marginLeft: 6 }}>- {o.service_name}</span>}
                  </td>
                  <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {linkUrl ? (
                      <a href={formattedLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }} title={linkUrl}>
                        {linkUrl}
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                  <td style={{ fontWeight: 500 }}>{o.start_count ?? (o as any).start_from ?? 0}</td>
                  <td>{o.quantity.toLocaleString()}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{o.remains ?? 0}</td>
                  <td style={{ fontWeight: 600 }}>{Number(o.cost ?? (o as any).charge ?? 0).toFixed(2)}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{o.provider_order_id || (o.api_order_id ? `#${o.id}` : '—')}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Recent Deposits */}
      <div className="data-table-wrapper">
        <div className="data-table-header">
          <h3 className="data-table-header__title">Recent Deposits</h3>
          <button className="btn btn--secondary btn--sm" onClick={() => navigate('deposits')}>View All</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Amount (ETB)</th>
              <th>Reference</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentDeposits.length === 0 ? (
              <tr><td colSpan={6} className="data-table-empty">No deposits yet</td></tr>
            ) : stats.recentDeposits.map(d => (
              <tr key={d.id}>
                <td>#{d.id}</td>
                <td>
                  <div
                    className="user-info user-info--clickable"
                    onClick={() => navigate('users', { search: d.user_id, highlightUserId: d.user_id })}
                    title="Click to view user in User Management"
                  >
                    <div className="user-avatar">{(d.first_name || d.user_id)?.[0]?.toUpperCase() || '?'}</div>
                    <div>
                      <div className="user-info__name">{d.first_name || d.user_id}</div>
                      {d.username && <div className="user-info__sub">@{d.username}</div>}
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 600 }}>{Number(d.amount).toFixed(2)}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{d.tx_ref}</td>
                <td><StatusBadge status={d.status} /></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(d.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls = 
    ['completed', 'success'].includes(status) ? 'badge--success' :
    ['pending', 'processing'].includes(status) ? 'badge--warning' :
    ['cancelled', 'failed', 'expired'].includes(status) ? 'badge--error' :
    status === 'in_progress' ? 'badge--info' :
    'badge--default';
  return <span className={`badge ${cls}`}>{status}</span>;
}

export { StatusBadge };
