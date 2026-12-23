import { Link } from 'react-router-dom';
import {
  Terminal,
  Eye,
  FileSearch,
  Smartphone,
  Database,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function DigitalForensicsPublicPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#21C995]">
              Digital Forensics &amp; Architecture
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Real Forensic Tools. Layered Production Architecture.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#9298AC] sm:text-base">
              Unlike generic AI chatbots, Cyber Razor 2.0 wraps real forensic utilities in
              controlled, allow-listed execution interfaces and preserves all evidence as read-only
              artefacts verified by SHA-256 hashes.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { icon: Terminal, title: 'Hayabusa & Chainsaw', sub: 'EVTX & Sigma Hunting' },
                { icon: Eye, title: 'Volatility 3', sub: 'Memory Image Analysis' },
                { icon: FileSearch, title: 'Plaso & YARA', sub: 'Timelines & Pattern Match' },
                { icon: Smartphone, title: 'Flutter Mobile App', sub: 'Alerts & Approvals' },
              ].map((tool) => (
                <div
                  key={tool.title}
                  className="flex items-center gap-3 rounded-lg border border-white/8 bg-[#191F30] p-4"
                >
                  <tool.icon className="h-5 w-5 shrink-0 text-[#3988FF]" />
                  <div>
                    <p className="text-xs font-semibold text-white">{tool.title}</p>
                    <p className="text-[11px] text-[#9298AC]">{tool.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Stack Card */}
          <div className="rounded-xl border border-white/10 bg-[#191F30] p-6">
            <div className="flex items-center gap-2 border-b border-white/8 pb-3">
              <Database className="h-4 w-4 text-[#3988FF]" />
              <h2 className="text-sm font-semibold text-white">Proposed System Architecture</h2>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              {[
                { layer: 'Client Layer', tech: 'React.js Web App + Flutter Mobile App (Android)' },
                { layer: 'Backend API', tech: 'Python + FastAPI (REST, RBAC, Orchestration)' },
                { layer: 'AI & ML Layer', tech: 'Scikit-learn / XGBoost + LangGraph + Local Ollama LLM' },
                { layer: 'Forensic Tools', tech: 'Hayabusa, Chainsaw, Volatility 3, Plaso, YARA' },
                { layer: 'Data & Vault', tech: 'PostgreSQL + Read-Only SHA-256 Evidence Storage' },
              ].map((row) => (
                <div
                  key={row.layer}
                  className="flex flex-col justify-between gap-1 rounded-lg border border-white/6 bg-[#111522] px-4 py-3 sm:flex-row sm:items-center"
                >
                  <span className="font-semibold text-[#3988FF]">{row.layer}</span>
                  <span className="font-mono text-white/90">{row.tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chain of Custody Banner */}
        <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[#21C995]/25 bg-[#111522] p-8 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-7 w-7 shrink-0 text-[#21C995]" />
            <div>
              <h2 className="text-lg font-bold text-white">
                Read-Only Originals &amp; SHA-256 Chain of Custody
              </h2>
              <p className="mt-1 text-sm text-[#9298AC]">
                Evidence hashes are computed at intake, verified before report finalization, and
                logged in an append-oriented audit trail.
              </p>
            </div>
          </div>
          <Link
            to="/login"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-5 py-3 text-sm font-semibold text-white"
          >
            Open Evidence Vault
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
