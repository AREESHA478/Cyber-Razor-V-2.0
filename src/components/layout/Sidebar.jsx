import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  ShieldAlert,
  GitBranch,
  Microscope,
  Bot,
  HardDrive,
  FileText,
  CheckSquare,
  Bell,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/formatters';

const NAV_GROUPS = [
  {
    title: 'MAIN',
    items: [
      {
        label: 'Dashboard',
        to: '/app/dashboard',
        icon: LayoutDashboard,
        roles: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
      },
      {
        label: 'Live Monitoring',
        to: '/app/monitoring',
        icon: Activity,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
      {
        label: 'Threat Detection',
        to: '/app/threat-detection',
        icon: BrainCircuit,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
      {
        label: 'Alerts & Incidents',
        to: '/app/incidents',
        icon: ShieldAlert,
        roles: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
      },
      {
        label: 'Attack Reconstruction',
        to: '/app/attack-reconstruction',
        icon: GitBranch,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
    ],
  },
  {
    title: 'INVESTIGATION',
    items: [
      {
        label: 'Digital Forensics',
        to: '/app/forensics',
        icon: Microscope,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
      {
        label: 'AI Agent Workspace',
        to: '/app/ai-agents',
        icon: Bot,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
      {
        label: 'Evidence Management',
        to: '/app/evidence',
        icon: HardDrive,
        roles: [ROLES.ADMIN, ROLES.ANALYST],
      },
      {
        label: 'Forensic Reports',
        to: '/app/reports',
        icon: FileText,
        roles: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
      },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      {
        label: 'Approvals',
        to: '/app/approvals',
        icon: CheckSquare,
        roles: [ROLES.ADMIN, ROLES.RESPONDER],
      },
      {
        label: 'Notifications',
        to: '/app/notifications',
        icon: Bell,
        roles: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
      },
      {
        label: 'User Management',
        to: '/app/users',
        icon: Users,
        roles: [ROLES.ADMIN],
      },
      {
        label: 'Settings',
        to: '/app/settings',
        icon: Settings,
        roles: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
      },
    ],
  },
];

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { user } = useAuth();
  const currentRole = user?.role || ROLES.ADMIN;

  const renderContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#111522] border-r border-white/8">
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/8 px-4">
        <BrandLogo compact={collapsed && !isMobile} showSubtitle={!collapsed || isMobile} />
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-[#9298AC] hover:bg-white/5 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="hidden rounded-lg border border-white/8 p-1 text-[#9298AC] hover:bg-white/5 hover:text-white lg:inline-flex"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => item.roles.includes(currentRole));
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.title}>
              {(!collapsed || isMobile) && (
                <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-[#9298AC]/70">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {visibleItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => isMobile && setMobileOpen(false)}
                    title={collapsed && !isMobile ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#5538DB]/30 to-[#3988FF]/15 text-white border border-[#3988FF]/30 shadow-sm'
                          : 'text-[#9298AC] hover:bg-white/[0.04] hover:text-white border border-transparent'
                      } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`
                    }
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer Role Pill */}
      {(!collapsed || isMobile) && user && (
        <div className="border-t border-white/8 p-3">
          <div className="rounded-lg border border-white/8 bg-[#191F30] p-2.5">
            <p className="text-[10px] uppercase tracking-wider text-[#9298AC]">Active Demo Role</p>
            <p className="mt-0.5 text-xs font-semibold text-[#3988FF]">{user.role}</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`no-print hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="relative z-10 h-full w-64 max-w-[85vw]">{renderContent(true)}</div>
        </div>
      )}
    </>
  );
}
