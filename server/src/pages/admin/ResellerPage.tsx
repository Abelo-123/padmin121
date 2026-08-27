import { useState, useEffect } from 'react';
import { getResellerBalances, getResellerWithdrawalRequests, markWithdrawalSent,
  type ResellerBalance, type ResellerWithdrawalRequest } from '../../adminApi';
import { useAdmin } from '../../AdminApp';

// ─── Format helpers ────────────────────────────────────────────────
function fmtETB(n: number) {
  return n.toLocaleString('en-ET', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ETB';
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ET', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function StatusBadge({ status, online }: { status?: string; online?: boolean }) {
  if (online === false) {
    return <span style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>🔴 Offline</span>;
  }
  const map: Record<string, { bg: string; color: string; label: string }> = {
    pending: { bg: 'rgba(234,179,8,0.15)',  color: '#eab308', label: '⏳ Pending' },
    sent:    { bg: 'rgba(34,197,94,0.15)',  color: '#22c55e', label: '✅ Sent' },
  };
  const s = status ? (map[status.toLowerCase()] || { bg: 'rgba(255,255,255,0.07)', color: '#aaa', label: status }) : { bg: '', color: '', label: '' };
  return <span style={{ background: s.bg, color: s.color, borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>{s.label}</span>;
}

// ─── Confirm sent modal ────────────────────────────────────────────
function ConfirmModal({ open, request, onConfirm, onClose }: {
  open: boolean;
  request: ResellerWithdrawalRequest | null;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!open || !request) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#13131a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18, padding: 32, width: '100%', maxWidth: 420 }}>
        <div style={{ fontSize: 40, textAlign: 'center', marginBottom: 16 }}>💸</div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', textAlign: 'center', marginBottom: 8 }}>Confirm Withdrawal Sent</h3>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textAlign: 'center', marginBottom: 24 }}>
          You are confirming that you have manually sent <strong style={{ color: '#22c55e' }}>{fmtETB(request.amount)}</strong> to <strong style={{ color: '#fff' }}>{request.reseller_id}</strong>.
        </p>

        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 13 }}>
            <div><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3 }}>Amount</div><div style={{ color: '#fff', fontWeight: 700 }}>{fmtETB(request.amount)}</div></div>
            <div><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3 }}>Reseller</div><div style={{ color: '#6366f1', fontWeight: 600 }}>{request.reseller_id}</div></div>
            <div><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3 }}>Bank</div><div style={{ color: '#fff' }}>{request.bank_name}</div></div>
            <div><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3 }}>Account #</div><div style={{ color: '#fff' }}>{request.account_number}</div></div>
            {request.account_name && <div style={{ gridColumn: '1/-1' }}><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3 }}>Account Name</div><div style={{ color: '#fff' }}>{request.account_name}</div></div>}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn--primary" style={{ flex: 1, padding: '12px', borderRadius: 10, fontSize: 14, fontWeight: 600 }}>
            ✅ Yes, I Sent It
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main ResellerPage ─────────────────────────────────────────────
export function ResellerPage() {
  const { showToast } = useAdmin();
  const [balances, setBalances] = useState<ResellerBalance[]>([]);
  const [requests, setRequests] = useState<ResellerWithdrawalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [markingId, setMarkingId] = useState<number | null>(null);
  const [confirmRequest, setConfirmRequest] = useState<ResellerWithdrawalRequest | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'sent'>('all');

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [bal, req] = await Promise.all([
        getResellerBalances(),
        getResellerWithdrawalRequests(),
      ]);
      setBalances(bal.resellers || []);
      setRequests(req.requests || []);
    } catch (err: any) {
      showToast('error', 'Failed to load reseller data: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkSent(request: ResellerWithdrawalRequest) {
    setConfirmRequest(null);
    setMarkingId(request.id);
    try {
      await markWithdrawalSent(request.id);
      showToast('success', `Marked as sent & primora notified!`);
      // Update local state
      setRequests(prev => prev.map(r => r.id === request.id ? { ...r, status: 'sent' } : r));
    } catch (err: any) {
      showToast('error', err.message || 'Failed to mark as sent');
    } finally {
      setMarkingId(null);
    }
  }

  const filteredRequests = filterStatus === 'all' ? requests : requests.filter(r => r.status === filterStatus);
  const pendingCount = requests.filter(r => r.status === 'pending').length;

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div>
      {/* ── Reseller Balance Overview ── */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
          🌐 Reseller Panels Overview
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {balances.map(r => (
            <div key={r.id} style={{
              background: r.online
                ? 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.08))'
                : 'rgba(255,255,255,0.03)',
              border: `1px solid ${r.online ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 16, padding: '20px 22px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>{r.id}</div>
                </div>
                <StatusBadge online={r.online} />
              </div>

              {r.online ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>💼 Balance</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#6366f1' }}>{fmtETB(r.reseller_balance || 0)}</div>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>📥 Total Deposit</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#22c55e' }}>{fmtETB(r.total_deposit || 0)}</div>
                  </div>
                </div>
              ) : (
                <div style={{ color: 'rgba(239,68,68,0.6)', fontSize: 12, marginTop: 8 }}>
                  ❌ {r.error || 'Could not connect to panel'}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, textAlign: 'right' }}>
          <button onClick={loadAll} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'rgba(255,255,255,0.5)', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: 13 }}>
            🔄 Refresh
          </button>
        </div>
      </section>

      {/* ── Withdrawal Requests ── */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>
            💸 Withdrawal Requests
            {pendingCount > 0 && (
              <span style={{ marginLeft: 8, background: 'rgba(234,179,8,0.25)', color: '#eab308', borderRadius: 20, padding: '2px 10px', fontSize: 12 }}>
                {pendingCount} pending
              </span>
            )}
          </h2>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['all', 'pending', 'sent'] as const).map(f => (
              <button key={f} onClick={() => setFilterStatus(f)} style={{
                padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
                background: filterStatus === f ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.05)',
                color: filterStatus === f ? '#818cf8' : 'rgba(255,255,255,0.4)',
              }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
          {filteredRequests.length === 0 ? (
            <div style={{ padding: 48, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>
              {filterStatus === 'pending' ? '✅ No pending withdrawal requests' : 'No withdrawal requests yet'}
            </div>
          ) : (
            <div>
              {/* Table header */}
              <div style={{ display: 'grid', gridTemplateColumns: '140px 130px 1fr 1fr 100px 130px', gap: 12, padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)', fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <span>Date</span>
                <span>Amount</span>
                <span>Bank</span>
                <span>Account</span>
                <span>Status</span>
                <span>Action</span>
              </div>

              {filteredRequests.map(r => (
                <div key={r.id} style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 130px 1fr 1fr 100px 130px',
                  gap: 12, padding: '14px 20px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  alignItems: 'center',
                  background: r.status === 'pending' ? 'rgba(234,179,8,0.03)' : 'transparent',
                }}>
                  <div>
                    <div style={{ fontSize: 12, color: '#fff' }}>{fmtDate(r.created_at)}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>#{r.id} · {r.reseller_id}</div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{fmtETB(r.amount)}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{r.bank_name}</div>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontFamily: 'monospace' }}>{r.account_number}</div>
                    {r.account_name && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{r.account_name}</div>}
                  </div>
                  <div><StatusBadge status={r.status} /></div>
                  <div>
                    {r.status === 'pending' ? (
                      <button
                        onClick={() => setConfirmRequest(r)}
                        disabled={markingId === r.id}
                        className="btn btn--primary btn--sm"
                        style={{ padding: '8px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, opacity: markingId === r.id ? 0.6 : 1 }}
                      >
                        {markingId === r.id ? '⏳...' : '✅ Mark Sent'}
                      </button>
                    ) : (
                      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
                        {r.sent_at ? `Sent ${fmtDate(r.sent_at)}` : '—'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Confirm modal */}
      <ConfirmModal
        open={!!confirmRequest}
        request={confirmRequest}
        onConfirm={() => confirmRequest && handleMarkSent(confirmRequest)}
        onClose={() => setConfirmRequest(null)}
      />
    </div>
  );
}
