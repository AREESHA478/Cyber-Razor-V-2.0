import { GitBranch, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { attackReconstructionCase } from '../../data/mockData';
import { formatDateTime } from '../../utils/formatters';

export default function AttackReconstructionPage() {
  const data = attackReconstructionCase;

  return (
    <div>
      <PageHeader
        title="Attack Reconstruction & Timeline"
        subtitle={`Correlated attack progression and AI storytelling for ${data.incidentId} (${data.host})`}
      />

      {/* AI Storytelling Summary */}
      <div className="mb-6 rounded-xl border border-[#3988FF]/25 bg-[#191F30] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-[#3988FF]" />
            <h2 className="text-base font-semibold text-white">{data.title}</h2>
          </div>
          <span className="font-mono text-xs text-[#3988FF]">{data.caseId}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#9298AC]">{data.narrative}</p>
      </div>

      {/* Horizontal Attack Progression */}
      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.stages.map((stage, index) => {
          const isHypothesis = stage.confidence.toLowerCase().includes('hypothesis');
          return (
            <div
              key={stage.step}
              className={`relative rounded-xl border p-4 ${
                isHypothesis
                  ? 'border-[#F5B942]/35 bg-[#F5B942]/5'
                  : 'border-white/10 bg-[#191F30]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#3988FF]">
                  STAGE 0{stage.step}
                </span>
                <StatusBadge status={isHypothesis ? 'Hypothesis' : 'Confirmed'} />
              </div>

              <h3 className="mt-2.5 text-sm font-bold text-white">{stage.phase}</h3>
              <p className="mt-0.5 font-mono text-xs text-[#A799FF]">
                {stage.mitreId} • {stage.mitreName}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#9298AC]">{stage.detail}</p>

              <div className="mt-4 border-t border-white/8 pt-2.5 text-[11px]">
                <p className="font-mono text-white/80">{stage.eventRef}</p>
                <p className="text-[#9298AC]">
                  {stage.timestamp === 'Estimated' ? 'Predicted Path' : formatDateTime(stage.timestamp)}
                </p>
              </div>

              {index < data.stages.length - 1 && (
                <ArrowRight className="hidden xl:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#3988FF] z-10 bg-[#08090F] rounded-full p-0.5" />
              )}
            </div>
          );
        })}
      </div>

      {/* Evidence vs Hypothesis Legend */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-xl border border-[#21C995]/25 bg-[#111522] p-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#21C995]" />
          <div className="text-xs">
            <p className="font-semibold text-white">Confirmed Evidence-Backed Steps</p>
            <p className="mt-1 text-[#9298AC]">
              Stages 1–3 are directly linked to Sysmon EVTX records, YARA signatures, and Volatility 3
              memory handles.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-[#F5B942]/25 bg-[#111522] p-4">
          <AlertCircle className="h-5 w-5 shrink-0 text-[#F5B942]" />
          <div className="text-xs">
            <p className="font-semibold text-white">Estimated Attack-Path Hypothesis</p>
            <p className="mt-1 text-[#9298AC]">
              Stage 4 is labeled as an AI hypothesis per proposal Section 9.3, not a confirmed event.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
