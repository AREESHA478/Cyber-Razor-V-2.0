import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Microscope,
  Plus,
  ShieldCheck,
  Clock,
  Hash,
  FileCheck,
  Bot,
  HardDrive,
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Modal from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useSocData } from '../../context/SocDataContext';
import { useAuth } from '../../context/AuthContext';
import { formatDateTime, truncateHash } from '../../utils/formatters';

export default function DigitalForensicsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cases, evidence, createForensicCase, addSampleEvidenceToCase } = useSocData();

  const [selectedCaseId, setSelectedCaseId] = useState(
    searchParams.get('caseId') || cases[0]?.caseId
  );
  const [newCaseOpen, setNewCaseOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newHost, setNewHost] = useState('');

  useEffect(() => {
    const paramCase = searchParams.get('caseId');
    if (paramCase && cases.some((c) => c.caseId === paramCase)) {
      setSelectedCaseId(paramCase);
    }
  }, [searchParams, cases]);

  const activeCase = cases.find((c) => c.caseId === selectedCaseId) || cases[0];
  const caseEvidence = evidence.filter((e) => e.caseId === activeCase.caseId);

  const handleCreateCase = (e) => {
    e.preventDefault();
    const created = createForensicCase({
      title: newTitle.trim(),
      targetHost: newHost.trim() || 'WIN-LAB-WS01',
      leadAnalyst: user?.name || 'Areesha Asif',
    });
    setSelectedCaseId(created.caseId);
    setNewTitle('');
    setNewHost('');
    setNewCaseOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Digital Forensics Workspace"
        subtitle="Examine preserved Windows EVTX & memory evidence using sample case records (no live forensic tools executed)."
        badge="Sample Forensic Data • Read-Only Vault"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/app/ai-agents?caseId=${activeCase.caseId}`)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111522] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#3988FF]"
            >
              <Bot className="h-3.5 w-3.5 text-[#3988FF]" />
              Run in AI Workspace
            </button>
            <button
              type="button"
              onClick={() => setNewCaseOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
            >
              <Plus className="h-4 w-4" />
              New Investigation
            </button>
          </div>
        }
      />

      {/* Case Selector Tabs */}
      <div className="mb-6 flex flex-wrap gap-2.5">
        {cases.map((c) => (
          <button
            key={c.caseId}
            type="button"
            onClick={() => setSelectedCaseId(c.caseId)}
            className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
              c.caseId === activeCase.caseId
                ? 'border-[#3988FF] bg-[#191F30]'
                : 'border-white/8 bg-[#111522] hover:border-white/20'
            }`}
          >
            <p className="font-mono text-xs font-semibold text-[#3988FF]">{c.caseId}</p>
            <p className="mt-0.5 text-xs font-medium text-white">{c.title}</p>
          </button>
        ))}
      </div>

      {/* Case Overview Banner */}
      <div className="mb-6 grid gap-4 rounded-xl border border-white/10 bg-[#191F30] p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs text-[#9298AC]">Case Identifier</p>
          <p className="mt-1 font-mono text-sm font-bold text-white">{activeCase.caseId}</p>
        </div>
        <div>
          <p className="text-xs text-[#9298AC]">Target Lab Host</p>
          <p className="mt-1 font-mono text-sm font-semibold text-white">{activeCase.targetHost}</p>
        </div>
        <div>
          <p className="text-xs text-[#9298AC]">Lead Analyst</p>
          <p className="mt-1 text-sm font-medium text-white">{activeCase.leadAnalyst}</p>
        </div>
        <div>
          <p className="text-xs text-[#9298AC]">Case Status &amp; Integrity</p>
          <div className="mt-1 flex items-center gap-2">
            <StatusBadge status={activeCase.status} />
            <span className="inline-flex items-center gap-1 text-xs text-[#21C995]">
              <ShieldCheck className="h-3.5 w-3.5" />
              SHA-256 OK
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Findings & Evidence */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Microscope className="h-4 w-4 text-[#3988FF]" />
              Evidence-Backed Forensic Findings
            </h2>
            {activeCase.findings.length === 0 ? (
              <p className="text-xs text-[#9298AC]">
                No findings recorded yet for this demo case. Ingest sample evidence or run simulated
                agent analysis in the AI Agent Workspace.
              </p>
            ) : (
              <div className="space-y-3">
                {activeCase.findings.map((f) => (
                  <div key={f.id} className="rounded-lg border border-white/8 bg-[#111522] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#3988FF]">{f.id}</span>
                        <span className="text-sm font-semibold text-white">{f.title}</span>
                      </div>
                      <StatusBadge status={f.status} />
                    </div>
                    <p className="mt-2 text-xs text-[#9298AC]">{f.description}</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-mono text-white/75">
                      <span>Tool: {f.tool}</span>
                      <span>•</span>
                      <span>Locator: {f.locator}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Evidence & Hash Overview */}
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Hash className="h-4 w-4 text-[#21C995]" />
                Linked Evidence &amp; SHA-256 Hashes ({caseEvidence.length})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => addSampleEvidenceToCase(activeCase.caseId, user?.name || 'Areesha Asif')}
                  className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#111522] px-2.5 py-1 text-[11px] font-medium text-white hover:border-[#21C995]"
                >
                  <Plus className="h-3 w-3 text-[#21C995]" />
                  Add Sample Evidence
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/app/evidence?caseId=${activeCase.caseId}`)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3988FF] hover:underline"
                >
                  <HardDrive className="h-3 w-3" />
                  Evidence Vault →
                </button>
              </div>
            </div>
            {caseEvidence.length === 0 ? (
              <p className="text-xs text-[#9298AC]">No evidence items linked to this demo case.</p>
            ) : (
              <div className="space-y-3">
                {caseEvidence.map((ev) => (
                  <div key={ev.id} className="rounded-lg border border-white/8 bg-[#111522] p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">{ev.fileName}</span>
                      <StatusBadge status={ev.status} />
                    </div>
                    <p className="mt-1 text-[#9298AC]">
                      {ev.id} • {ev.type} • {ev.size} • Collected {formatDateTime(ev.collectedAt)}
                    </p>
                    <p className="mt-2 rounded bg-[#08090F] px-2.5 py-1.5 font-mono text-[11px] text-[#21C995] break-all">
                      SHA-256: {ev.sha256}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Timeline & Chain of Custody */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Clock className="h-4 w-4 text-[#3988FF]" />
              Investigation Timeline
            </h2>
            <div className="space-y-3">
              {activeCase.timeline.map((item, idx) => (
                <div key={idx} className="border-l-2 border-[#3988FF]/40 pl-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#3988FF]">{item.source}</span>
                    <span className="font-mono text-[#9298AC]">{item.time}</span>
                  </div>
                  <p className="mt-1 text-white/85">{item.event}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <FileCheck className="h-4 w-4 text-[#21C995]" />
              Chain of Custody Records
            </h2>
            {caseEvidence[0]?.custodyLog ? (
              <div className="space-y-2.5 text-xs">
                {caseEvidence[0].custodyLog.map((log, i) => (
                  <div key={i} className="rounded-lg border border-white/6 bg-[#111522] p-3">
                    <div className="flex justify-between font-mono text-[11px] text-[#9298AC]">
                      <span>{log.actor}</span>
                      <span>{log.time}</span>
                    </div>
                    <p className="mt-1 text-white/90">{log.action}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#9298AC]">
                Chain of custody entries will appear once evidence is ingested.
              </p>
            )}
            <p className="mt-3 font-mono text-[11px] text-[#9298AC]">
              Primary Hash Ref: {truncateHash(caseEvidence[0]?.sha256 || 'Pending')}
            </p>
          </div>
        </div>
      </div>

      {/* New Investigation Modal */}
      <Modal
        isOpen={newCaseOpen}
        onClose={() => setNewCaseOpen(false)}
        title="Initialize New Forensic Investigation"
        subtitle="Creates a local demo case record (no backend database write)"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateCase} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Case Title</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Suspicious Registry Persistence on WS02"
              className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3.5 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">
              Target Hostname
            </label>
            <input
              type="text"
              required
              value={newHost}
              onChange={(e) => setNewHost(e.target.value)}
              placeholder="WIN-LAB-WS02"
              className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3.5 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setNewCaseOpen(false)}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs text-[#9298AC] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
            >
              Create Demo Case
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
