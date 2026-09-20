import { useState, useEffect, useCallback } from 'react';
import { getOrders, type AdminOrder } from '../../adminApi';
import { StatusBadge } from './DashboardPage';
import { useAdmin } from '../../AdminApp';

export function OrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const { showToast, navigate } = useAdmin();

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getOrders(page, debouncedSearch, statusFilter);
      setOrders(data.orders);
      setTotal(data.total);
    } catch (err: any) {
      showToast('error', 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, statusFilter]);

  useEffect(() => { load(); }, [load]);

  const totalPages = Math.ceil(total / 20);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{total} orders</span>
          <select className="form-input" style={{ width: 'auto', padding: '6px 10px', fontSize: 12 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="partial">Partial</option>
          </select>
        </div>
        <div className="search-bar">
          <span className="search-bar__icon">🔍</span>
          <input className="search-bar__input" placeholder="Search by Order ID, Service ID, Service Name, User..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="data-table-wrapper">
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
            {loading ? (
              <tr><td colSpan={11} className="loading-center"><div className="spinner" /></td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={11} className="data-table-empty">No orders found</td></tr>
            ) : orders.map(o => {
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
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(o.created_at).toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="pagination__btn" disabled={page <= 1} onClick={() => setPage(page - 1)}>‹</button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const p = page <= 3 ? i + 1 : page + i - 2;
            if (p < 1 || p > totalPages) return null;
            return <button key={p} className={`pagination__btn ${page === p ? 'pagination__btn--active' : ''}`} onClick={() => setPage(p)}>{p}</button>;
          })}
          <button className="pagination__btn" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>›</button>
        </div>
      )}
    </>
  );
}
