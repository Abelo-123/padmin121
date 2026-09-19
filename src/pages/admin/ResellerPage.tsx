import { useState, useEffect } from 'react';
import { getResellerBalances, getResellerWithdrawalRequests, markWithdrawalSent, updateResellerBalance,
  type ResellerBalance, type ResellerWithdrawalRequest } from '../../adminApi';
import { useAdmin } from '../../AdminApp';

// ─── Format helpers ────────────────────────────────────────────────
function fmtETB(n: number) {
  return n.toLocaleString('en-ET', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ETB';
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-ET', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function StatusBadge({
  status,
  online,
  notice,
  health
}: {
  status?: string;
  online?: boolean;
  notice?: string;
  health?: string;
}) {
  const isOffline = health === 'offline' || (online === false && !notice);

  if (notice || health === 'degraded') {
    return (
      <span
        style={{
          background: 'rgba(234,179,8,0.15)',
          color: '#eab308',
          borderRadius: 6,
          padding: '3px 10px',
          fontSize: 11,
          fontWeight: 600
        }}
      >
        ⚠️ Cached / {notice || 'Degraded'}
      </span>
    );
  }

  if (isOffline) {
    return (
      <span
        style={{
          background: 'rgba(239,68,68,0.15)',
          color: '#ef4444',
          borderRadius: 6,
          padding: '3px 10px',
          fontSize: 12,
          fontWeight: 600
        }}
      >
        🔴 Offline
      </span>
    );
  }

  const map: Record<string, { bg: string; color: string; label: string }> = {
    pending: { bg: 'rgba(234,179,8,0.15)', color: '#eab308', label: '⏳ Pending' },
    sent:    { bg: 'rgba(34,197,94,0.15)', color: '#22c55e', label: '✅ Sent' },
  };

  const s = status
    ? map[status.toLowerCase()] || {
        bg: 'rgba(255,255,255,0.07)',
        color: '#aaa',
        label: status
      }
    : {
        bg: 'rgba(34,197,94,0.15)',
        color: '#22c55e',
        label: '🟢 Online'
      };

  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        borderRadius: 6,
        padding: '3px 10px',
        fontSize: 12,
        fontWeight: 600
      }}
    >
      {s.label}
    </span>
  );
}

// ─── Edit Amounts Modal ────────────────────────────────────────────
function EditAmountsModal({
  open,
  reseller,
  onSave,
  onClose,
}: {
  open: boolean;
  reseller: ResellerBalance | null;
  onSave: (resellerId: string, balance: number, totalDeposit: number) => Promise<void>;
  onClose: () => void;
}) {
  const [balance, setBalance] = useState<string>('');
  const [totalDeposit, setTotalDeposit] = useState<string>('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (reseller) {
      setBalance(String(reseller.reseller_balance || 0));
      setTotalDeposit(String(reseller.total_deposit || 0));
    }
  }, [reseller]);

  if (!open || !reseller) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reseller) return;
    setSaving(true);
    try {
      await onSave(reseller.id, parseFloat(balance) || 0, parseFloat(totalDeposit) || 0);
      onClose();
    } catch {} finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#13131a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, padding: 28, width: '100%', maxWidth: 440, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: 0 }}>✏️ Edit Reseller Amounts</h3>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: '4px 0 0' }}>{reseller.name} ({reseller.id})</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: 20, cursor: 'pointer' }}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>
              💼 Balance (ETB)
            </label>
            <input
              type="number"
              step="0.01"
              value={balance}
              onChange={e => setBalance(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 10,
                padding: '12px 14px',
                color: '#6366f1',
                fontSize: 16,
                fontWeight: 700,
                outline: 'none',
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>
              📥 Total Deposit (ETB)
            </label>
            <input
              type="number"
              step="0.01"
              value={totalDeposit}
              onChange={e => setTotalDeposit(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 10,
                padding: '12px 14px',
                color: '#22c55e',
                fontSize: 16,
                fontWeight: 700,
                outline: 'none',
              }}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: 10, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn--primary" style={{ flex: 1, padding: '12px', borderRadius: 10, fontSize: 14, fontWeight: 600, opacity: saving ? 0.6 : 1 }}>
              {saving ? '⏳ Saving...' : '💾 Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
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
  const [editReseller, setEditReseller] = useState<ResellerBalance | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'sent'>('all');
  const [refreshDisabledUntil, setRefreshDisabledUntil] = useState<number>(0);
  const [refreshCooldown, setRefreshCooldown] = useState(false);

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
      const disabledUntil = Date.now() + 10_000;
      setRefreshDisabledUntil(disabledUntil);
      setRefreshCooldown(true);
      setTimeout(() => {
        if (Date.now() >= disabledUntil) {
          setRefreshCooldown(false);
        }
      }, 10_000);
    }
  }

  async function handleSaveAmounts(resellerId: string, balance: number, totalDeposit: number) {
    try {
      await updateResellerBalance(resellerId, balance, totalDeposit);
      showToast('success', `Updated balance & total deposit for ${resellerId}!`);
      setBalances(prev => prev.map(r => r.id === resellerId ? { ...r, reseller_balance: balance, total_deposit: totalDeposit } : r));
    } catch (err: any) {
      showToast('error', err.message || 'Failed to update reseller amounts');
      throw err;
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
          {balances.map(r => {
            const canShowAmounts = r.online !== false || Boolean(r.notice) || r.health === 'degraded';
            return (
              <div key={r.id} style={{
                background: canShowAmounts
                  ? 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.08))'
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${canShowAmounts ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 16, padding: '20px 22px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>{r.id}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      onClick={() => setEditReseller(r)}
                      style={{
                        background: 'rgba(99,102,241,0.2)',
                        border: '1px solid rgba(99,102,241,0.4)',
                        color: '#818cf8',
                        borderRadius: 8,
                        padding: '4px 10px',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <StatusBadge online={r.online} notice={r.notice} health={r.health} />
                  </div>
                </div>

                {canShowAmounts ? (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div
                      onClick={() => setEditReseller(r)}
                      title="Click to edit balance"
                      style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'background 0.2s' }}
                    >
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4, display: 'flex', justifyContent: 'space-between' }}>
                        <span>💼 Balance</span>
                        <span style={{ fontSize: 10, color: '#6366f1' }}>✏️</span>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#6366f1' }}>{fmtETB(r.reseller_balance || 0)}</div>
                    </div>
                    <div
                      onClick={() => setEditReseller(r)}
                      title="Click to edit total deposit"
                      style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'background 0.2s' }}
                    >
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4, display: 'flex', justifyContent: 'space-between' }}>
                        <span>📥 Total Deposit</span>
                        <span style={{ fontSize: 10, color: '#22c55e' }}>✏️</span>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#22c55e' }}>{fmtETB(r.total_deposit || 0)}</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                    <div style={{ color: 'rgba(239,68,68,0.6)', fontSize: 12 }}>
                      ❌ {r.error || 'Could not connect to panel'}
                    </div>
                    <button
                      onClick={() => setEditReseller(r)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.7)',
                        borderRadius: 6,
                        padding: '4px 10px',
                        fontSize: 11,
                        cursor: 'pointer'
                      }}
                    >
                      ✏️ Manual Edit
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 12, textAlign: 'right' }}>
          <button
            onClick={loadAll}
            disabled={loading || refreshCooldown}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              color: 'rgba(255,255,255,0.5)',
              borderRadius: 8,
              padding: '8px 16px',
              cursor: loading || refreshCooldown ? 'not-allowed' : 'pointer',
              fontSize: 13,
              opacity: loading || refreshCooldown ? 0.5 : 1
            }}
          >
            {loading
              ? '⏳ Loading...'
              : refreshCooldown
                ? '⏳ Refresh paused'
                : '🔄 Refresh'}
          </button>
        </div>
      </section>

      {/* Edit amounts modal */}
      <EditAmountsModal
        open={!!editReseller}
        reseller={editReseller}
        onSave={handleSaveAmounts}
        onClose={() => setEditReseller(null)}
      />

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
