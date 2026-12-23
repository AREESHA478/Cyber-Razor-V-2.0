import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import { incidentsList } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';

export default function IncidentsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    return incidentsList.filter((inc) => {
      const matchSearch =
        !search ||
        inc.id.toLowerCase().includes(search.toLowerCase()) ||
        inc.title.toLowerCase().includes(search.toLowerCase()) ||
        inc.assignedAnalyst.toLowerCase().includes(search.toLowerCase());
      const matchSev = severityFilter === 'All' || inc.severity === severityFilter;
      const matchStatus = statusFilter === 'All' || inc.status === statusFilter;
      return matchSearch && matchSev && matchStatus;
    });
  }, [search, severityFilter, statusFilter]);

  const columns = [
    {
      key: 'id',
      label: 'Incident ID',
      sortable: true,
      render: (r) => <span className="font-mono text-xs font-semibold text-[#3988FF]">{r.id}</span>,
    },
    {
      key: 'title',
      label: 'Incident Title',
      render: (r) => <span className="text-xs font-medium text-white line-clamp-1">{r.title}</span>,
    },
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
    { key: 'assignedAnalyst', label: 'Assigned Analyst', sortable: true },
    {
      key: 'detectedAt',
      label: 'Detected At',
      sortable: true,
      render: (r) => <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.detectedAt)}</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Alerts & Incident Management"
        subtitle="Track correlated security incidents, assigned analysts, and investigation progress. Click any row for full incident details."
      />

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search Incident ID, title, or analyst..."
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
            options: ['Open', 'Investigating', 'Pending Approval', 'Closed'],
          },
        ]}
      />

      <DataTable
        columns={columns}
        data={filtered}
        pageSize={8}
        onRowClick={(row) => navigate(`/app/incidents/${row.id}`)}
      />
    </div>
  );
}
