import { getSeverityStyle } from '../../utils/formatters';

export function SeverityBadge({ severity }) {
  const style = getSeverityStyle(severity);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.bg} ${style.text} ${style.border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {severity}
    </span>
  );
}

const STATUS_MAP = {
  open: 'bg-[#3988FF]/15 text-[#3988FF] border-[#3988FF]/30',
  investigating: 'bg-[#5538DB]/20 text-[#A799FF] border-[#5538DB]/40',
  'active investigation': 'bg-[#5538DB]/20 text-[#A799FF] border-[#5538DB]/40',
  active: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  completed: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  done: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  success: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  approved: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  confirmed: 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  'verified (read-only)': 'bg-[#21C995]/15 text-[#21C995] border-[#21C995]/30',
  'pending approval': 'bg-[#F5B942]/15 text-[#F5B942] border-[#F5B942]/30',
  pending: 'bg-[#F5B942]/15 text-[#F5B942] border-[#F5B942]/30',
  'awaiting sign-off': 'bg-[#F5B942]/15 text-[#F5B942] border-[#F5B942]/30',
  'preparing draft': 'bg-[#3988FF]/15 text-[#3988FF] border-[#3988FF]/30',
  hypothesis: 'bg-[#F5B942]/15 text-[#F5B942] border-[#F5B942]/30',
  'quarantined copy': 'bg-[#F5B942]/15 text-[#F5B942] border-[#F5B942]/30',
  rejected: 'bg-[#F05268]/15 text-[#F05268] border-[#F05268]/30',
  inactive: 'bg-[#9298AC]/15 text-[#9298AC] border-[#9298AC]/30',
  closed: 'bg-[#9298AC]/15 text-[#9298AC] border-[#9298AC]/30',
};

export function StatusBadge({ status }) {
  const key = (status || '').toLowerCase();
  const classes =
    STATUS_MAP[key] || 'bg-[#1F263B] text-[#9298AC] border-white/10';
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${classes}`}
    >
      {status}
    </span>
  );
}
