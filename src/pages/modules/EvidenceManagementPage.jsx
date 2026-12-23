import { useState, useMemo } from 'react';
import { HardDrive, Copy, Check, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { evidenceInventory } from '../../data/mockData';
import { formatDateTime, truncateHash } from '../../utils/formatters';

export default function EvidenceManagementPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const types = useMemo(
    () => Array.from(new Set(evidenceInventory.map((e) => e.type))),
    []
  );

  const filtered = useMemo(() => {
    return evidenceInventory.filter((ev) => {
      const matchSearch =
        !search ||
        ev.id.toLowerCase().includes(search.toLowerCase()) ||
        ev.fileName.toLowerCase().includes(search.toLowerCase()) ||
        ev.sha256.toLowerCase().includes(search.toLowerCase()) ||
        ev.caseId.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'All' || ev.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [search, typeFilter]);

  const handleCopyHash = (hash, id) => {
    navigator.clipboard?.writeText(hash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const columns = [
    {
      key: 'id',
      label: 'Evidence ID',
      sortable: true,
      render: (r) => <span className="font-mono text-xs font-semibold text-[#3988FF]">{r.id}</span>,
    },
    { key: 'fileName', label: 'File Name', sortable: true },
    { key: 'type', label: 'Evidence Type', sortable: true },
    {
      key: 'collectedAt',
      label: 'Collection Date',
      sortable: true,
      render: (r) => <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.collectedAt)}</span>,
    },
    {
      key: 'sha256',
      label: 'SHA-256 Hash',
      render: (r) => (
        <span className="font-mono text-xs text-[#21C995]">{truncateHash(r.sha256, 10, 8)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Evidence Vault & Chain of Custody"
        subtitle="Read-only forensic evidence inventory with SHA-256 cryptographic integrity verification."
      />

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search Evidence ID, filename, Case ID, or SHA-256..."
        filters={[
          {
            label: 'Type',
            value: typeFilter,
            onChange: setTypeFilter,
            options: types,
          },
        ]}
      />

      <DataTable columns={columns} data={filtered} pageSize={8} onRowClick={setSelectedEvidence} />

      <Modal
        isOpen={Boolean(selectedEvidence)}
        onClose={() => setSelectedEvidence(null)}
        title={`Evidence Record • ${selectedEvidence?.id || ''}`}
        subtitle={`Linked Case: ${selectedEvidence?.caseId || ''}`}
      >
        {selectedEvidence && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between rounded-lg border border-white/8 bg-[#191F30] p-3">
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-[#3988FF]" />
                <span className="font-semibold text-white">{selectedEvidence.fileName}</span>
              </div>
              <StatusBadge status={selectedEvidence.status} />
            </div>

            <div className="rounded-lg border border-[#21C995]/25 bg-[#08090F] p-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-[#21C995] font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  SHA-256 Integrity Digest
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyHash(selectedEvidence.sha256, selectedEvidence.id)}
                  className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-1 text-[11px] text-white hover:bg-white/5"
                >
                  {copiedId === selectedEvidence.id ? (
                    <>
                      <Check className="h-3 w-3 text-[#21C995]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-[11px] text-white/90 break-all">{selectedEvidence.sha256}</p>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-white">Chain of Custody Audit Trail</h4>
              <div className="space-y-2">
                {selectedEvidence.custodyLog.map((entry, idx) => (
                  <div key={idx} className="rounded-lg border border-white/6 bg-[#191F30] p-3">
                    <div className="flex justify-between font-mono text-[11px] text-[#3988FF]">
                      <span>{entry.actor}</span>
                      <span>{entry.time}</span>
                    </div>
                    <p className="mt-1 text-white/90">{entry.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
