import { useState, useMemo } from 'react';
import { BrainCircuit, ShieldAlert, Cpu } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import { SeverityBadge } from '../../components/common/StatusBadge';
import { ThreatCategoryChart, SeverityDistributionChart } from '../../components/charts/SocCharts';
import { securityEvents, threatCategoryData, severityDistributionData } from '../../data/mockData';

export default function ThreatDetectionPage() {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [selectedDetection, setSelectedDetection] = useState(securityEvents[0]);

  const mlFlagged = useMemo(() => {
    return securityEvents
      .filter((e) => e.mlScore >= 0.6)
      .filter((e) => {
        const matchSearch =
          !search ||
          e.summary.toLowerCase().includes(search.toLowerCase()) ||
          e.mitre.toLowerCase().includes(search.toLowerCase()) ||
          e.source.toLowerCase().includes(search.toLowerCase());
        const matchSev = severityFilter === 'All' || e.severity === severityFilter;
        return matchSearch && matchSev;
      });
  }, [search, severityFilter]);

  return (
    <div>
      <PageHeader
        title="AI Threat Detection"
        subtitle="Trained ML classification results (Random Forest / XGBoost prototype), risk scores, and MITRE ATT&CK technique mapping."
      />

      {/* Charts */}
      <div className="mb-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-7">
          <h2 className="mb-1 text-sm font-semibold text-white">Detections by Threat Category</h2>
          <p className="mb-3 text-xs text-[#9298AC]">Normalized security events classified by ML pipeline</p>
          <ThreatCategoryChart data={threatCategoryData} />
        </div>
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-5">
          <h2 className="mb-1 text-sm font-semibold text-white">Severity Breakdown</h2>
          <p className="mb-3 text-xs text-[#9298AC]">Risk-tiered alert distribution</p>
          <SeverityDistributionChart data={severityDistributionData} />
        </div>
      </div>

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Filter ML detections by MITRE ID, host, or summary..."
        filters={[
          {
            label: 'Severity',
            value: severityFilter,
            onChange: setSeverityFilter,
            options: ['Critical', 'High', 'Medium'],
          },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Detection List */}
        <div className="space-y-3 lg:col-span-7">
          {mlFlagged.map((det) => {
            const active = selectedDetection?.id === det.id;
            const scorePct = Math.round(det.mlScore * 100);
            return (
              <button
                key={det.id}
                type="button"
                onClick={() => setSelectedDetection(det)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#3988FF] bg-[#191F30]'
                    : 'border-white/8 bg-[#111522] hover:border-white/20'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#3988FF]">{det.id}</span>
                    <SeverityBadge severity={det.severity} />
                    <span className="rounded bg-[#5538DB]/20 px-2 py-0.5 font-mono text-[11px] text-[#A799FF]">
                      {det.mitre}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-white">
                    Risk Score: {scorePct}/100
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-white">{det.summary}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#08090F]">
                  <div
                    className={`h-full rounded-full ${
                      scorePct >= 90
                        ? 'bg-[#F05268]'
                        : scorePct >= 75
                        ? 'bg-[#F5B942]'
                        : 'bg-[#3988FF]'
                    }`}
                    style={{ width: `${scorePct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Detection Inspector */}
        <div className="rounded-xl border border-white/10 bg-[#191F30] p-5 lg:col-span-5 h-fit">
          {selectedDetection ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-white/8 pb-3">
                <BrainCircuit className="h-5 w-5 text-[#3988FF]" />
                <div>
                  <h3 className="text-sm font-semibold text-white">ML Classification Inspector</h3>
                  <p className="text-xs text-[#9298AC]">Event {selectedDetection.id}</p>
                </div>
              </div>

              <div className="rounded-lg border border-white/8 bg-[#111522] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#9298AC]">Predicted Threat Probability</span>
                  <span className="font-mono text-base font-bold text-[#F05268]">
                    {(selectedDetection.mlScore * 100).toFixed(1)}%
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#9298AC]">
                  Model: <span className="text-white">CyberRazor-RF-XGB-Ensemble (Demo)</span>
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between rounded-lg bg-[#111522] px-3 py-2">
                  <span className="text-[#9298AC]">Target Host</span>
                  <span className="font-mono text-white">{selectedDetection.source}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#111522] px-3 py-2">
                  <span className="text-[#9298AC]">MITRE ATT&amp;CK</span>
                  <span className="font-mono text-[#3988FF]">{selectedDetection.mitre}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#111522] px-3 py-2">
                  <span className="text-[#9298AC]">Category</span>
                  <span className="text-white">{selectedDetection.category}</span>
                </div>
              </div>

              <div className="rounded-lg border border-[#3988FF]/20 bg-[#3988FF]/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3988FF]">
                  <Cpu className="h-4 w-4" />
                  <span>AI Contextual Explanation</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9298AC]">
                  {selectedDetection.summary}. Correlated against baseline Windows Sysmon telemetry;
                  recommended for Planner Agent triage and evidence verification.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center py-10 text-center text-[#9298AC]">
              <ShieldAlert className="h-8 w-8 mb-2" />
              <p className="text-sm">Select a detection to inspect ML features.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
