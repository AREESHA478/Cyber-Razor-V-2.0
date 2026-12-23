import { UserCog, SearchCheck, ShieldAlert } from 'lucide-react';
import { ROLES } from '../../utils/formatters';

export const ROLE_OPTIONS = [
  {
    role: ROLES.ADMIN,
    icon: UserCog,
    desc: 'Full SOC oversight, user & role management, approvals & system settings.',
    email: 'hiba.shoaib@cyberrazor.local',
  },
  {
    role: ROLES.ANALYST,
    icon: SearchCheck,
    desc: 'Live monitoring, ML threat analysis, AI forensic agents & evidence review.',
    email: 'areesha.asif@cyberrazor.local',
  },
  {
    role: ROLES.RESPONDER,
    icon: ShieldAlert,
    desc: 'View assigned incidents, investigation findings, reports & approve actions.',
    email: 'fiza.sagheer@cyberrazor.local',
  },
];

export default function RoleSelector({ selectedRole, onSelect }) {
  return (
    <div className="space-y-3">
      {ROLE_OPTIONS.map((card) => {
        const active = selectedRole === card.role;
        return (
          <button
            key={card.role}
            type="button"
            onClick={() => onSelect(card)}
            aria-pressed={active}
            className={`w-full rounded-xl border p-3.5 text-left transition-all ${
              active
                ? 'border-[#3988FF] bg-[#191F30] shadow-md shadow-[#3988FF]/15'
                : 'border-white/8 bg-[#111522] hover:border-white/25'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <card.icon
                  className={`h-4 w-4 ${active ? 'text-[#3988FF]' : 'text-[#9298AC]'}`}
                />
                <span className="text-sm font-semibold text-white">{card.role}</span>
              </div>
              {active && <span className="h-2 w-2 rounded-full bg-[#21C995]" />}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9298AC]">{card.desc}</p>
          </button>
        );
      })}
    </div>
  );
}
