import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  BrainCircuit,
  ShieldAlert,
  AlertTriangle,
  Bot,
  CheckCircle2,
  ArrowUpRight,
  Eye,
  Terminal,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import FilterBar from '../../components/common/FilterBar';
import Modal from '../../components/common/Modal';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import {
  EventsOverTimeChart,
  SeverityDistributionChart,
  ThreatCategoryChart,
  IncidentStatusChart,
} from '../../components/charts/SocCharts';
import {
  dashboardStats,
  eventsOverTimeData,
  severityDistributionData,
  threatCategoryData,
  incidentStatusData,
} from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useSocData } from '../../context/SocDataContext';
import { formatDateTime, formatShortTime, ROLES } from '../../utils/formatters';

const STAT_ICONS = {
  'total-events': Activity,
  'detected-threats': BrainCircuit,
  'active-incidents': ShieldAlert,
  'critical-alerts': AlertTriangle,
  'investigations-progress': Bot,
  'resolved-incidents': CheckCircle2,
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    events: securityEvents,
    incidents: incidentsList,
    cases: forensicCasesList,
    agentWorkspace: agentWorkspaceData,
  } = useSocData();

  const dynamicStats = useMemo(() => {
    const extraEvents = Math.max(0, securityEvents.length - 8);
    const openOrInvestigating = incidentsList.filter((i) => i.status !== 'Closed').length;
    const closedCount = incidentsList.filter((i) => i.status === 'Closed').length;
    const criticalCount = securityEvents.filter((e) => e.severity === 'Critical').length;
    const ongoingCases = forensicCasesList.filter((c) => c.status !== 'Closed').length;

    return dashboardStats.map((stat) => {
      switch (stat.id) {
        case 'total-events':
          return { ...stat, value: (148920 + extraEvents).toLocaleString() };
        case 'detected-threats':
          return { ...stat, value: String(342 + extraEvents) };
        case 'active-incidents':
          return { ...stat, value: String(10 + openOrInvestigating) };
        case 'critical-alerts':
          return { ...stat, value: String(3 + criticalCount) };
        case 'investigations-progress':
          return { ...stat, value: String(5 + ongoingCases) };
        case 'resolved-incidents':
          return { ...stat, value: String(88 + closedCount) };
        default:
          return stat;
      }
    });
  }, [securityEvents, incidentsList, forensicCasesList]);

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    return securityEvents.filter((ev) => {
      const matchSearch =
        !search ||
        ev.id.toLowerCase().includes(search.toLowerCase()) ||
        ev.category.toLowerCase().includes(search.toLowerCase()) ||
        ev.source.toLowerCase().includes(search.toLowerCase()) ||
        ev.summary.toLowerCase().includes(search.toLowerCase());
      const matchSev = severityFilter === 'All' || ev.severity === severityFilter;
      const matchStatus = statusFilter === 'All' || ev.status === statusFilter;
      return matchSearch && matchSev && matchStatus;
    });
  }, [search, severityFilter, statusFilter]);

  const activityColumns = [
    {
      key: 'id',
      label: 'Event ID',
      sortable: true,
      render: (row) => <span className="font-mono text-xs text-[#3988FF]">{row.id}</span>,
    },
    { key: 'category', label: 'Event Type', sortable: true },
    { key: 'source', label: 'Source', sortable: true },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (row) => <SeverityBadge severity={row.severity} />,
    },
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs text-[#9298AC]">{formatShortTime(row.timestamp)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedEvent(row);
          }}
          className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#111522] px-2.5 py-1 text-xs text-white hover:border-[#3988FF]"
        >
          <Eye className="h-3 w-3 text-[#3988FF]" />
          Details
        </button>
      ),
    },
  ];

  const isResponder = user?.role === ROLES.RESPONDER;

  return (
    <div>
      <PageHeader
        title="SOC Operations Dashboard"
        subtitle={`Role View: ${user?.role} • Unified security telemetry, ML threat classifications, and agentic forensic status.`}
        actions={
          !isResponder && (
            <button
              type="button"
              onClick={() => navigate('/app/ai-agents')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC] transition-colors"
            >
              Open AI Agent Workspace
              <ArrowUpRight className="h-4 w-4" />
            </button>
          )
        }
      />

      {/* 6 KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {dynamicStats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            delta={stat.delta}
            subtitle={stat.subtitle}
            accent={stat.accent}
            icon={STAT_ICONS[stat.id]}
          />
        ))}
      </div>

      {/* Charts Row 1: Security Events Overview (Line) + Threat Severity Distribution (Donut) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 rounded-xl border border-white/8 bg-[#191F30] p-4 sm:p-5 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Security Events Overview</h2>
              <p className="text-xs text-[#9298AC]">
                Events detected over time across Process, Auth, and Network categories
              </p>
            </div>
            <span className="font-mono text-xs text-[#3988FF]">24h Window</span>
          </div>
          <EventsOverTimeChart data={eventsOverTimeData} />
        </div>

        <div className="min-w-0 rounded-xl border border-white/8 bg-[#191F30] p-4 sm:p-5 lg:col-span-4">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Threat Severity Distribution</h2>
            <p className="text-xs text-[#9298AC]">Critical, High, Medium &amp; Low</p>
          </div>
          <SeverityDistributionChart data={severityDistributionData} />
        </div>
      </div>

      {/* Charts Row 2: Threat Categories (Bar) + Incident Status (Donut) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 rounded-xl border border-white/8 bg-[#191F30] p-4 sm:p-5 lg:col-span-7">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Threat Categories</h2>
            <p className="text-xs text-[#9298AC]">
              Malware, Phishing, Suspicious Login, Network Anomaly &amp; Unauthorized Access
            </p>
          </div>
          <ThreatCategoryChart data={threatCategoryData} />
        </div>

        <div className="min-w-0 rounded-xl border border-white/8 bg-[#191F30] p-4 sm:p-5 lg:col-span-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Incident Status</h2>
            <p className="text-xs text-[#9298AC]">Open, Investigating, Resolved &amp; Pending</p>
          </div>
          <IncidentStatusChart data={incidentStatusData} />
        </div>
      </div>

      {/* AI Agents Overview (3 Compact Cards) */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">AI Agents Overview (Demo Simulation)</h2>
          {!isResponder && (
            <button
              type="button"
              onClick={() => navigate('/app/ai-agents')}
              className="text-xs font-medium text-[#3988FF] hover:underline"
            >
              Inspect Workspace →
            </button>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {agentWorkspaceData.agents.map((ag) => (
            <div
              key={ag.id}
              className="rounded-xl border border-white/8 bg-[#191F30] p-4 hover:border-[#3988FF]/35 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-[#3988FF]" />
                  <h3 className="text-sm font-semibold text-white">{ag.name}</h3>
                </div>
                <StatusBadge status={ag.status} />
              </div>
              <p className="mt-2 text-xs text-[#9298AC] line-clamp-2">{ag.currentTask}</p>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-[11px]">
                  <span className="text-[#9298AC]">Progress</span>
                  <span className="font-mono text-white">{ag.progress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#08090F]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5538DB] to-[#3988FF]"
                    style={{ width: `${ag.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Recent Security Activity Table + Recent Incidents Panel */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent Security Activity</h2>
            <span className="text-xs text-[#9298AC]">{filteredEvents.length} events</span>
          </div>

          <FilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search Event ID, type, or source..."
            filters={[
              {
                label: 'Severity',
                value: severityFilter,
                onChange: setSeverityFilter,
                options: ['Critical', 'High', 'Medium', 'Low'],
              },
              {
                label: 'Status',
                value: statusFilter,
                onChange: setStatusFilter,
                options: ['Open', 'Investigating', 'Pending', 'Resolved'],
              },
            ]}
          />

          <DataTable
            columns={activityColumns}
            data={filteredEvents}
            pageSize={5}
            onRowClick={setSelectedEvent}
          />
        </div>

        {/* Recent Incidents Panel */}
        <div className="min-w-0 rounded-xl border border-white/8 bg-[#191F30] p-4 sm:p-5 lg:col-span-4 h-fit">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent Incidents</h2>
            <button
              type="button"
              onClick={() => navigate('/app/incidents')}
              className="text-xs font-medium text-[#3988FF] hover:underline"
            >
              All Incidents →
            </button>
          </div>
          <div className="space-y-3">
            {incidentsList.slice(0, 4).map((inc) => (
              <div
                key={inc.id}
                className="rounded-lg border border-white/8 bg-[#111522] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#3988FF]">{inc.id}</span>
                  <SeverityBadge severity={inc.severity} />
                </div>
                <p className="mt-1.5 text-xs font-medium text-white line-clamp-2">{inc.title}</p>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#9298AC]">
                  <span>Analyst: {inc.assignedAnalyst}</span>
                  <StatusBadge status={inc.status} />
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/app/incidents/${inc.id}`)}
                  className="mt-2.5 w-full rounded-md border border-white/10 py-1.5 text-xs font-medium text-white hover:border-[#3988FF] hover:bg-white/5 transition-colors"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Event View Details Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={`Security Event Details • ${selectedEvent?.id || ''}`}
        subtitle={`${selectedEvent?.source || ''} (${selectedEvent?.sourceIp || ''})`}
      >
        {selectedEvent && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#191F30] p-3">
              <div className="flex items-center gap-2">
                <SeverityBadge severity={selectedEvent.severity} />
                <StatusBadge status={selectedEvent.status} />
              </div>
              <span className="font-mono text-[#3988FF]">
                MITRE {selectedEvent.mitre} • ML Score {(selectedEvent.mlScore * 100).toFixed(0)}%
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Timestamp</p>
                <p className="mt-1 font-mono text-white">{formatDateTime(selectedEvent.timestamp)}</p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">User Account</p>
                <p className="mt-1 font-mono text-white">{selectedEvent.user}</p>
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
              <p className="mb-1 flex items-center gap-1.5 text-[#9298AC]">
                <Terminal className="h-3.5 w-3.5 text-[#3988FF]" />
                Process / Command Line
              </p>
              <code className="block break-all font-mono text-[#21C995]">
                {selectedEvent.process}
              </code>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#191F30] p-3">
              <p className="font-semibold text-white">Event Summary</p>
              <p className="mt-1 leading-relaxed text-[#9298AC]">{selectedEvent.summary}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
