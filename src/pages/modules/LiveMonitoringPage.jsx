import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, Pause, Radio, Terminal } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { SeverityBadge } from '../../components/common/StatusBadge';
import { securityEvents } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';

export default function LiveMonitoringPage() {
  const [searchParams] = useSearchParams();
  const [events, setEvents] = useState(securityEvents);
  const [isStreaming, setIsStreaming] = useState(false);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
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
    return events.filter((ev) => {
      const matchesSearch =
        !search ||
        ev.id.toLowerCase().includes(search.toLowerCase()) ||
        ev.source.toLowerCase().includes(search.toLowerCase()) ||
        ev.summary.toLowerCase().includes(search.toLowerCase()) ||
        ev.mitre.toLowerCase().includes(search.toLowerCase());
      const matchesSeverity = severityFilter === 'All' || ev.severity === severityFilter;
      const matchesCategory = categoryFilter === 'All' || ev.category === categoryFilter;
      return matchesSearch && matchesSeverity && matchesCategory;
    });
  }, [events, search, severityFilter, categoryFilter]);

  const columns = [
    {
      key: 'id',
      label: 'Event ID',
      sortable: true,
      render: (r) => <span className="font-mono text-xs text-[#3988FF]">{r.id}</span>,
    },
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (r) => <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.timestamp)}</span>,
    },
    { key: 'source', label: 'Source Host', sortable: true },
    {
      key: 'channel',
      label: 'Log Channel',
      render: (r) => <span className="font-mono text-xs text-white/80">{r.channel} (EID {r.eventId})</span>,
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (r) => <SeverityBadge severity={r.severity} />,
    },
    {
      key: 'summary',
      label: 'Event Summary',
      render: (r) => <span className="text-xs text-white/90 line-clamp-1">{r.summary}</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Live Security Monitoring"
        subtitle="Simulated Windows EVTX & Sysmon event stream with real-time filtering and event inspection."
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
            {isStreaming ? 'Pause Live Feed (Sim)' : 'Simulate Live Feed'}
          </button>
        }
      />

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search Event ID, host, MITRE ID, or description..."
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
        ]}
        rightContent={
          <div className="flex items-center gap-2 text-xs text-[#9298AC]">
            <Radio className={`h-3.5 w-3.5 ${isStreaming ? 'text-[#21C995] animate-pulse' : 'text-[#9298AC]'}`} />
            <span>{filteredEvents.length} events</span>
          </div>
        }
      />

      <DataTable columns={columns} data={filteredEvents} pageSize={8} onRowClick={setSelectedEvent} />

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={`Security Event Details • ${selectedEvent?.id || ''}`}
        subtitle={`${selectedEvent?.source || ''} (${selectedEvent?.sourceIp || ''})`}
      >
        {selectedEvent && (
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#191F30] p-3">
              <SeverityBadge severity={selectedEvent.severity} />
              <span className="font-mono text-xs text-[#3988FF]">
                MITRE ATT&amp;CK: {selectedEvent.mitre} • ML Score: {(selectedEvent.mlScore * 100).toFixed(0)}%
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Timestamp</p>
                <p className="mt-1 font-mono text-white">{formatDateTime(selectedEvent.timestamp)}</p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">User Account</p>
                <p className="mt-1 font-mono text-white">{selectedEvent.user}</p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Log Channel &amp; Event ID</p>
                <p className="mt-1 font-mono text-white">
                  {selectedEvent.channel} (ID: {selectedEvent.eventId})
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
                <p className="text-[#9298AC]">Category</p>
                <p className="mt-1 text-white font-medium">{selectedEvent.category}</p>
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#08090F] p-3">
              <p className="text-xs text-[#9298AC] mb-1.5 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-[#3988FF]" />
                Process / Command Line
              </p>
              <code className="block break-all font-mono text-xs text-[#21C995]">
                {selectedEvent.process}
              </code>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#191F30] p-3">
              <p className="text-xs font-semibold text-white">Event Summary</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9298AC]">{selectedEvent.summary}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
