export const ROLES = {
  ADMIN: 'Admin',
  ANALYST: 'Security Analyst',
  RESPONDER: 'Viewer / Responder',
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: {
    canManageUsers: true,
    canApproveActions: true,
    canManageSettings: true,
    canRunForensics: true,
    canInteractWithAgents: true,
    canExportReports: true,
  },
  [ROLES.ANALYST]: {
    canManageUsers: false,
    canApproveActions: false,
    canManageSettings: true,
    canRunForensics: true,
    canInteractWithAgents: true,
    canExportReports: true,
  },
  [ROLES.RESPONDER]: {
    canManageUsers: false,
    canApproveActions: true,
    canManageSettings: false,
    canRunForensics: false,
    canInteractWithAgents: false,
    canExportReports: true,
  },
};

export function truncateHash(hash, start = 10, end = 8) {
  if (!hash || hash.length <= start + end) return hash || '';
  return `${hash.slice(0, start)}...${hash.slice(-end)}`;
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatShortTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function getSeverityStyle(severity) {
  const normalized = (severity || '').toLowerCase();
  switch (normalized) {
    case 'critical':
      return {
        bg: 'bg-[#F05268]/15',
        text: 'text-[#F05268]',
        border: 'border-[#F05268]/30',
        dot: 'bg-[#F05268]',
      };
    case 'high':
      return {
        bg: 'bg-[#F5B942]/15',
        text: 'text-[#F5B942]',
        border: 'border-[#F5B942]/30',
        dot: 'bg-[#F5B942]',
      };
    case 'medium':
      return {
        bg: 'bg-[#3988FF]/15',
        text: 'text-[#3988FF]',
        border: 'border-[#3988FF]/30',
        dot: 'bg-[#3988FF]',
      };
    case 'low':
    default:
      return {
        bg: 'bg-[#21C995]/15',
        text: 'text-[#21C995]',
        border: 'border-[#21C995]/30',
        dot: 'bg-[#21C995]',
      };
  }
}
