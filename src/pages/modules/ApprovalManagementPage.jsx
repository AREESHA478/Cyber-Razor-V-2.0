import { useState } from 'react';
import { CheckCircle2, XCircle, ShieldAlert, Clock } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import { approvalsList } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { formatDateTime } from '../../utils/formatters';

export default function ApprovalManagementPage() {
  const { user, permissions } = useAuth();
  const { addNotification } = useNotifications();
  const [approvals, setApprovals] = useState(approvalsList);
  const [tab, setTab] = useState('Pending');
  const [comments, setComments] = useState({});

  const handleDecision = (id, decision) => {
    const commentText = comments[id] || `Reviewed in demo mode as ${user?.role}`;
    setApprovals((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: decision,
              reviewer: user?.name || 'Demo Reviewer',
              reviewedAt: new Date().toISOString(),
              comment: commentText,
            }
          : item
      )
    );
    addNotification({
      type: 'approval',
      title: `Approval ${decision}: ${id}`,
      message: `Decision recorded locally by ${user?.name} (${user?.role}). No live endpoint modified.`,
    });
  };

  const visibleItems = approvals.filter((a) =>
    tab === 'Pending' ? a.status === 'Pending' : a.status !== 'Pending'
  );

  return (
    <div>
      <PageHeader
        title="Human Approval Management"
        subtitle="Human-in-the-loop governance for AI response playbooks and final forensic report release. No automatic destructive actions are executed."
      />

      {/* Tabs */}
      <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-3">
        {['Pending', 'History'].map((t) => {
          const count =
            t === 'Pending'
              ? approvals.filter((a) => a.status === 'Pending').length
              : approvals.filter((a) => a.status !== 'Pending').length;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                tab === t
                  ? 'bg-[#5538DB] text-white'
                  : 'bg-[#191F30] text-[#9298AC] hover:text-white'
              }`}
            >
              {t === 'Pending' ? 'Pending Recommendations' : 'Approval History'} ({count})
            </button>
          );
        })}
      </div>

      {!permissions.canApproveActions && (
        <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#F5B942]/30 bg-[#F5B942]/10 p-4 text-xs text-[#F5B942]">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>
            Your current demo role ({user?.role}) has read-only access to the approval queue. Switch
            to <strong>Admin</strong> or <strong>Viewer / Responder</strong> to approve or reject.
          </span>
        </div>
      )}

      <div className="space-y-4">
        {visibleItems.length === 0 ? (
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-8 text-center text-sm text-[#9298AC]">
            No {tab.toLowerCase()} approval items.
          </div>
        ) : (
          visibleItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/10 bg-[#191F30] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#3988FF]">{item.id}</span>
                    <SeverityBadge severity={item.severity} />
                    <StatusBadge status={item.status} />
                    <span className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-[#9298AC]">
                      {item.type}
                    </span>
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs text-[#9298AC]">
                    Requested by <strong className="text-white">{item.requestedBy}</strong> • Case{' '}
                    <span className="font-mono text-[#3988FF]">{item.caseId}</span> •{' '}
                    {formatDateTime(item.requestedAt)}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-white/8 bg-[#111522] p-3.5 text-xs">
                <p className="font-semibold text-white">Expected Impact &amp; Scope (Simulated Lab Mode)</p>
                <p className="mt-1 text-[#9298AC]">{item.impact}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.evidenceRefs.map((ref) => (
                    <span
                      key={ref}
                      className="rounded bg-[#08090F] px-2 py-0.5 font-mono text-[11px] text-[#21C995]"
                    >
                      Ref: {ref}
                    </span>
                  ))}
                </div>
              </div>

              {item.status === 'Pending' ? (
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="text"
                    value={comments[item.id] || ''}
                    onChange={(e) => setComments({ ...comments, [item.id]: e.target.value })}
                    placeholder="Optional reviewer justification or notes..."
                    disabled={!permissions.canApproveActions}
                    className="flex-1 rounded-lg border border-white/10 bg-[#111522] px-3 py-2 text-xs text-white placeholder-[#9298AC] focus:border-[#3988FF] focus:outline-none disabled:opacity-50"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!permissions.canApproveActions}
                      onClick={() => handleDecision(item.id, 'Rejected')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#F05268]/40 bg-[#F05268]/10 px-4 py-2 text-xs font-semibold text-[#F05268] hover:bg-[#F05268]/20 disabled:opacity-40"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={!permissions.canApproveActions}
                      onClick={() => handleDecision(item.id, 'Approved')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#21C995] px-4 py-2 text-xs font-semibold text-[#08090F] hover:opacity-90 disabled:opacity-40"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Approve Action
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-xs text-[#9298AC]">
                  <span>
                    Reviewed by <strong className="text-white">{item.reviewer}</strong>:{' '}
                    <em>&ldquo;{item.comment}&rdquo;</em>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDateTime(item.reviewedAt)}
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
