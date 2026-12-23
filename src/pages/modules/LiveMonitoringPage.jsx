import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  Radio,
  Terminal,
  Activity,
  AlertTriangle,
  ShieldAlert,
  Clock,
  Eye,
  BrainCircuit,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import { securityEvents } from '../../data/mockData';
import { useSocData } from '../../context/SocDataContext';
import { formatDateTime, formatShortTime } from '../../utils/formatters';

export default function LiveMonitoringPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { events, setEvents } = useSocData();
  const [isStreaming, setIsStreaming] = useState(false);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (!isStreaming) return undefined;
    const timer = setInterval(() => {
      const sample = securityEvents[Math.floor(Math.random() * securityEvents.length)];
      const newEvent = {
        ...sample,
        id: `EVT-${Math.floor(90500 + Math.random() * 900)}`,
        timestamp: new Date().toISOString(),
      };
      setEvents((prev) => [newEvent, ...prev.slice(0, 29)]);
    }, 3500);
    return () => clearInterval(timer);
  }, [isStreaming]);

  const categories = useMemo(
    () => Array.from(new Set(events.map((e) => e.category))),
    [events]
  );

  const filteredEvents = useMemo(() => {
    const q = search.toLowerCase();
    return events.filter((ev) => {
      const matchesSearch =
        !q ||
        ev.id.toLowerCase().includes(q) ||
        ev.source.toLowerCase().includes(q) ||
        (ev.sourceIp || '').toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q) ||
        ev.mitre.toLowerCase().includes(q);
      const matchesSeverity = severityFilter === 'All' || ev.severity === severityFilter;
      const matchesCategory = categoryFilter === 'All' || ev.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || ev.status === statusFilter;
      return matchesSearch && matchesSeverity && matchesCategory && matchesStatus;
    });
  }, [events, search, severityFilter, categoryFilter, statusFilter]);

  const stats = useMemo(() => {
    const critical = events.filter((e) => e.severity === 'Critical').length;
    const active = events.filter((e) => e.status === 'Investigating' || e.status === 'Open').length;
    return {
      total: events.length,
      critical,
      active,
    };
  }, [events]);

  const columns = [
    {
      key: 'id',
      label: 'Event ID',
      sortable: true,
      render: (r) => <span className="font-mono text-xs font-semibold text-[#3988FF]">{r.id}</span>,
    },
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (r) => (
        <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.timestamp)}</span>
      ),
    },
    {
      key: 'sourceIp',
      label: 'Source IP',
      sortable: true,
      render: (r) => (
        <div>
          <p className="font-mono text-xs text-white">{r.sourceIp}</p>
          <p className="text-[11px] text-[#9298AC]">{r.source}</p>
        </div>
      ),
    },
    { key: 'category', label: 'Event Category', sortable: true },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (r) => <SeverityBadge severity={r.severity} />,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'actions',
      label: 'Details',
      render: (r) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedEvent(r);
          }}
          className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#111522] px-2.5 py-1 text-xs text-white hover:border-[#3988FF]"
        >
          <Eye className="h-3 w-3 text-[#3988FF]" />
          View
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Live Security Monitoring"
        subtitle="Simulated Windows EVTX & Sysmon event stream with auto-refresh, filtering, and event timeline."
        actions={
          <button
            type="button"
            onClick={() => setIsStreaming((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              isStreaming
                ? 'border border-[#21C995]/40 bg-[#21C995]/15 text-[#21C995]'
                : 'bg-[#5538DB] text-white hover:bg-[#6649EC]'
            }`}
          >
            {isStreaming ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isStreaming ? 'Pause Auto-Refresh' : 'Resume Live Feed (Sim)'}
          </button>
        }
      />

      {/* Security Event Statistics Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Monitored Events"
          value={stats.total}
          delta="Mock Feed"
          subtitle="Buffered Windows EVTX / Sysmon"
          icon={Activity}
          accent="blue"
        />
        <StatCard
          label="Critical Events"
          value={stats.critical}
          delta="High Risk"
          subtitle="Immediate SOC triage"
          icon={AlertTriangle}
          accent="critical"
        />
        <StatCard
          label="Open / Investigating"
          value={stats.active}
          delta="Correlated"
          subtitle="Active security events"
          icon={ShieldAlert}
          accent="warning"
        />
        <StatCard
          label="Feed Simulation"
          value={isStreaming ? 'Streaming' : 'Paused'}
          delta={isStreaming ? '3.5s interval' : 'Manual'}
          subtitle="Frontend-only local simulation"
          icon={Radio}
          accent={isStreaming ? 'success' : 'purple'}
        />
      </div>

      {/* Filters */}
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search Event ID, source IP/host, or category..."
        filters={[
          {
            label: 'Severity',
            value: severityFilter,
            onChange: setSeverityFilter,
            options: ['Critical', 'High', 'Medium', 'Low'],
          },
          {
            label: 'Category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: categories,
          },
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: ['Open', 'Investigating', 'Pending', 'Resolved'],
          },
        ]}
        rightContent={
          <div className="flex items-center gap-2 text-xs text-[#9298AC]">
            <Radio
              className={`h-3.5 w-3.5 ${isStreaming ? 'text-[#21C995] animate-pulse' : 'text-[#9298AC]'}`}
            />
            <span>{filteredEvents.length} events</span>
          </div>
        }
      />

      {/* Main Content Grid: Events Table + Event Activity Timeline */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <DataTable
            columns={columns}
            data={filteredEvents}
            pageSize={6}
            onRowClick={setSelectedEvent}
          />
        </div>

        {/* Event Activity Timeline */}
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 xl:col-span-4 h-fit">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <Clock className="h-4 w-4 text-[#3988FF]" />
              Event Activity Timeline
            </h2>
            <span className="font-mono text-[11px] text-[#9298AC]">Latest 6</span>
          </div>
          <div className="space-y-3.5">
            {filteredEvents.slice(0, 6).map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                className="w-full text-left border-l-2 border-[#3988FF]/50 pl-3.5 hover:border-[#3988FF] transition-colors"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-semibold text-[#3988FF]">{ev.id}</span>
                  <span className="font-mono text-[#9298AC]">{formatShortTime(ev.timestamp)}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-white line-clamp-1">{ev.summary}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <SeverityBadge severity={ev.severity} />
                  <span className="font-mono text-[10px] text-[#9298AC]">{ev.sourceIp}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={`Security Event Details • ${selectedEvent?.id || ''}`}
        subtitle={`${selectedEvent?.source || ''} (${selectedEvent?.sourceIp || ''})`}
      >
        {selectedEvent && (
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#191F30] p-3">
              <div className="flex items-center gap-2">
                <SeverityBadge severity={selectedEvent.severity} />
                <StatusBadge status={selectedEvent.status} />
              </div>
              <span className="font-mono text-xs text-[#3988FF]">
                MITRE ATT&amp;CK: {selectedEvent.mitre} • ML Score:{' '}
                {(selectedEvent.mlScore * 100).toFixed(0)}%
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Timestamp</p>
                <p className="mt-1 font-mono text-white">
                  {formatDateTime(selectedEvent.timestamp)}
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Source IP &amp; Host</p>
                <p className="mt-1 font-mono text-white">
                  {selectedEvent.sourceIp} ({selectedEvent.source})
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Log Channel &amp; Event ID</p>
                <p className="mt-1 font-mono text-white">
                  {selectedEvent.channel} (ID: {selectedEvent.eventId})
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">User Account</p>
                <p className="mt-1 font-mono text-white">{selectedEvent.user}</p>
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs text-[#9298AC]">
                <Terminal className="h-3.5 w-3.5 text-[#3988FF]" />
                Process / Command Line
              </p>
              <code className="block break-all font-mono text-xs text-[#21C995]">
                {selectedEvent.process}
              </code>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#191F30] p-3">
              <p className="text-xs font-semibold text-white">Event Summary</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9298AC]">
                {selectedEvent.summary}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const evId = selectedEvent.id;
                  setSelectedEvent(null);
                  navigate(`/app/threat-detection?eventId=${evId}`);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
              >
                <BrainCircuit className="h-3.5 w-3.5" />
                Analyze in Threat Detection
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
