import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import { useSocData } from '../../context/SocDataContext';
import { formatDateTime } from '../../utils/formatters';

export default function IncidentsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { incidents } = useSocData();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return incidents.filter((inc) => {
      const matchSearch =
        !q ||
        inc.id.toLowerCase().includes(q) ||
        inc.title.toLowerCase().includes(q) ||
        inc.assignedAnalyst.toLowerCase().includes(q) ||
        inc.caseId.toLowerCase().includes(q);
      const matchSev = severityFilter === 'All' || inc.severity === severityFilter;
      const matchStatus = statusFilter === 'All' || inc.status === statusFilter;
      return matchSearch && matchSev && matchStatus;
    });
  }, [incidents, search, severityFilter, statusFilter]);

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
      render: (r) => (
        <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.detectedAt)}</span>
      ),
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
        searchPlaceholder="Search Incident ID, title, case ID, or analyst..."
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
            options: ['Open', 'Investigating', 'Pending Approval', 'Contained', 'Closed'],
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
