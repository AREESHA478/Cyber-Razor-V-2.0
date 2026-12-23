import { useState } from 'react';
import { Bell, CheckCheck, ShieldAlert, Bot, CheckSquare, Microscope } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { useNotifications } from '../../context/NotificationContext';
import { formatDateTime } from '../../utils/formatters';

const TYPE_ICONS = {
  alert: { icon: ShieldAlert, color: 'text-[#F05268]' },
  approval: { icon: CheckSquare, color: 'text-[#F5B942]' },
  agent: { icon: Bot, color: 'text-[#3988FF]' },
  investigation: { icon: Microscope, color: 'text-[#21C995]' },
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [filter, setFilter] = useState('All');

  const filtered = notifications.filter((n) => {
    if (filter === 'Unread') return !n.read;
    if (filter === 'All') return true;
    return n.type === filter.toLowerCase();
  });

  return (
    <div>
      <PageHeader
        title="Notifications Center"
        subtitle={`Security alerts, AI agent updates, and human approval requests (${unreadCount} unread).`}
        actions={
          <button
            type="button"
            onClick={markAllAsRead}
            className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#111522] px-4 py-2 text-xs font-semibold text-white hover:border-[#3988FF]/50"
          >
            <CheckCheck className="h-4 w-4 text-[#21C995]" />
            Mark All Read
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {['All', 'Unread', 'Alert', 'Approval', 'Agent', 'Investigation'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === tab
                ? 'bg-[#5538DB] text-white'
                : 'bg-[#191F30] text-[#9298AC] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-8 text-center text-sm text-[#9298AC]">
            <Bell className="mx-auto mb-2 h-6 w-6 opacity-50" />
            No notifications in this view.
          </div>
        ) : (
          filtered.map((n) => {
            const meta = TYPE_ICONS[n.type] || TYPE_ICONS.alert;
            const Icon = meta.icon;
            return (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                  n.read
                    ? 'border-white/6 bg-[#111522] opacity-80'
                    : 'border-[#3988FF]/35 bg-[#191F30]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 rounded-lg bg-[#08090F] p-2 ${meta.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-white">{n.title}</h3>
                        {!n.read && (
                          <span className="h-2 w-2 rounded-full bg-[#3988FF]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#9298AC]">{n.message}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#9298AC] shrink-0">
                    {formatDateTime(n.timestamp)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
