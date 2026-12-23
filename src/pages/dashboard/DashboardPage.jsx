import { useNavigate } from 'react-router-dom';
import {
  Activity,
  BrainCircuit,
  ShieldAlert,
  AlertTriangle,
  Bot,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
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
  securityEvents,
  incidentsList,
  agentWorkspaceData,
} from '../../data/mockData';
import { formatShortTime } from '../../utils/formatters';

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

  const alertColumns = [
    {
      key: 'id',
      label: 'Event ID',
      sortable: true,
      render: (row) => <span className="font-mono text-xs text-[#3988FF]">{row.id}</span>,
    },
    {
      key: 'timestamp',
      label: 'Time',
      sortable: true,
      render: (row) => <span className="font-mono text-xs text-[#9298AC]">{formatShortTime(row.timestamp)}</span>,
    },
    { key: 'source', label: 'Host', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (row) => <SeverityBadge severity={row.severity} />,
    },
    {
      key: 'summary',
      label: 'Summary',
      render: (row) => <span className="text-xs text-white/90 line-clamp-1">{row.summary}</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="SOC Operations Dashboard"
        subtitle="Unified overview of security telemetry, ML threat classifications, and agentic forensic investigations."
        actions={
          <button
            type="button"
            onClick={() => navigate('/app/ai-agents')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC] transition-colors"
          >
            Open AI Agent Workspace
            <ArrowUpRight className="h-4 w-4" />
          </button>
        }
      />

      {/* 6 KPI Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {dashboardStats.map((stat) => (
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

      {/* Charts Row 1 */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Security Events Over Time</h2>
              <p className="text-xs text-[#9298AC]">Ingested EVTX/Sysmon events vs. ML-flagged anomalies</p>
            </div>
            <span className="font-mono text-xs text-[#3988FF]">24h Window</span>
          </div>
          <EventsOverTimeChart data={eventsOverTimeData} />
        </div>

        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-4">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Threat Severity Distribution</h2>
            <p className="text-xs text-[#9298AC]">Classified by trained ML model</p>
          </div>
          <SeverityDistributionChart data={severityDistributionData} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-6">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Threat Category Distribution</h2>
            <p className="text-xs text-[#9298AC]">MITRE ATT&amp;CK aligned detection clusters</p>
          </div>
          <ThreatCategoryChart data={threatCategoryData} />
        </div>

        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-6">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-white">Incident Status Breakdown</h2>
            <p className="text-xs text-[#9298AC]">Active triage, approvals &amp; resolved cases</p>
          </div>
          <IncidentStatusChart data={incidentStatusData} />
        </div>
      </div>

      {/* Bottom Row: Latest Alerts & Recent Activity */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Latest Security Alerts</h2>
            <button
              type="button"
              onClick={() => navigate('/app/monitoring')}
              className="text-xs font-medium text-[#3988FF] hover:underline"
            >
              View Live Feed →
            </button>
          </div>
          <DataTable
            columns={alertColumns}
            data={securityEvents}
            pageSize={5}
            onRowClick={() => navigate('/app/monitoring')}
          />
        </div>

        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent SOC &amp; Agent Activity</h2>
            <StatusBadge status="Active" />
          </div>
          <div className="space-y-3.5">
            {agentWorkspaceData.activityLog.map((item, idx) => (
              <div key={idx} className="relative border-l-2 border-[#5538DB]/50 pl-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#3988FF]">{item.agent}</span>
                  <span className="font-mono text-[#9298AC]">{item.time}</span>
                </div>
                <p className="mt-1 text-xs text-white/85">{item.message}</p>
              </div>
            ))}
            {incidentsList.slice(0, 2).map((inc) => (
              <div key={inc.id} className="relative border-l-2 border-[#F5B942]/50 pl-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#F5B942]">{inc.id}</span>
                  <StatusBadge status={inc.status} />
                </div>
                <p className="mt-1 text-xs text-white/85 line-clamp-2">{inc.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
