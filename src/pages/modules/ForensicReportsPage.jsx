import { useState } from 'react';
import { FileText, Printer, ShieldCheck, Download } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { forensicReportsList, evidenceInventory, attackReconstructionCase } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';
import BrandLogo from '../../components/common/BrandLogo';

export default function ForensicReportsPage() {
  const [selectedId, setSelectedId] = useState(forensicReportsList[0].id);
  const report = forensicReportsList.find((r) => r.id === selectedId) || forensicReportsList[0];
  const linkedEvidence = evidenceInventory.filter((e) => report.evidenceIds.includes(e.id));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="no-print">
        <PageHeader
          title="Forensic Reports & Export"
          subtitle="Evidence-backed investigation reports prepared by the Reporter Agent. Final release requires human sign-off."
          actions={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#111522] px-4 py-2 text-xs font-semibold text-white hover:border-[#3988FF]/50"
              >
                <Printer className="h-4 w-4 text-[#3988FF]" />
                Print Report
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
              >
                <Download className="h-4 w-4" />
                Export PDF (Browser Print)
              </button>
            </div>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Report Selector */}
        <div className="no-print space-y-3 lg:col-span-4">
          {forensicReportsList.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              className={`w-full rounded-xl border p-4 text-left transition-all ${
                r.id === report.id
                  ? 'border-[#3988FF] bg-[#191F30]'
                  : 'border-white/8 bg-[#111522] hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#3988FF]">{r.id}</span>
                <StatusBadge status={r.status} />
              </div>
              <p className="mt-2 text-sm font-semibold text-white">{r.title}</p>
              <p className="mt-1 text-xs text-[#9298AC]">
                Case: {r.caseId} • Analyst: {r.analyst}
              </p>
            </button>
          ))}
        </div>

        {/* Printable Report Preview */}
        <div className="print-container rounded-xl border border-white/10 bg-[#191F30] p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <BrandLogo />
              <h2 className="mt-4 text-lg font-bold">{report.title}</h2>
              <p className="mt-1 font-mono text-xs text-[#9298AC]">
                Report ID: {report.id} • Case: {report.caseId} • Generated:{' '}
                {formatDateTime(report.createdAt)}
              </p>
            </div>
            <div className="text-right">
              <StatusBadge status={report.status} />
              <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#21C995]">
                <ShieldCheck className="h-3.5 w-3.5" />
                SHA-256 Verified
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6 text-sm">
            <section>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3988FF]">
                <FileText className="h-4 w-4" />
                1. Executive Investigation Summary
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9298AC]">
                {report.executiveSummary}
              </p>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3988FF]">
                2. Threat &amp; Forensic Findings
              </h3>
              <ul className="mt-2 space-y-2 text-xs">
                {report.findings.map((f, i) => (
                  <li key={i} className="rounded-lg border border-white/8 bg-[#111522] p-3">
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3988FF]">
                3. Reconstructed Incident Timeline
              </h3>
              <div className="mt-2 space-y-2 text-xs">
                {attackReconstructionCase.stages.slice(0, 3).map((s) => (
                  <div
                    key={s.step}
                    className="flex flex-col justify-between gap-1 rounded-lg border border-white/8 bg-[#111522] px-3 py-2 sm:flex-row sm:items-center"
                  >
                    <span>
                      <strong className="text-[#3988FF]">{s.mitreId}</strong> — {s.detail}
                    </span>
                    <span className="font-mono text-[11px] text-[#9298AC]">
                      {formatDateTime(s.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3988FF]">
                4. Evidence References
              </h3>
              <div className="mt-2 space-y-2 text-xs">
                {linkedEvidence.map((ev) => (
                  <div key={ev.id} className="rounded-lg border border-white/8 bg-[#111522] p-3">
                    <div className="flex justify-between font-semibold">
                      <span>
                        {ev.id} — {ev.fileName}
                      </span>
                      <span className="text-[#21C995]">{ev.status}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#9298AC] break-all">
                      SHA-256: {ev.sha256}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
