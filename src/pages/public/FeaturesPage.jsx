import { Link } from 'react-router-dom';
import {
  Activity,
  Cpu,
  Layers,
  Bot,
  Lock,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Activity,
    title: 'Live Security Monitoring',
    desc: 'Ingests and normalizes Windows Security Event Logs (EVTX) and Sysmon telemetry with real-time filtering and severity triage.',
  },
  {
    icon: Cpu,
    title: 'ML-Based Threat Detection',
    desc: 'Trained Scikit-learn / XGBoost classifiers detect suspicious process chains, credential dumping, and lateral movement.',
  },
  {
    icon: Layers,
    title: 'Attack Reconstruction',
    desc: 'Correlates fragmented alerts into chronological incident timelines mapped to MITRE ATT&CK techniques.',
  },
  {
    icon: Bot,
    title: 'Three-Agent Forensic Workflow',
    desc: 'Planner, Forensic Analyst, and Reporter agents coordinate allow-listed tools using a privacy-preserving local LLM.',
  },
  {
    icon: Lock,
    title: 'Evidence Integrity & Custody',
    desc: 'SHA-256 hashing at intake, read-only originals, working-copy analysis, and append-oriented chain-of-custody logs.',
  },
  {
    icon: CheckCircle2,
    title: 'Human-in-the-Loop Governance',
    desc: 'Consequential response playbooks and final PDF forensic reports require explicit human approval via web or Flutter mobile.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
            Unified V1 &amp; V2 Capabilities
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            End-to-End Security Monitoring &amp; Investigation
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9298AC] sm:text-base">
            Cyber Razor 2.0 bridges raw Windows security logs, machine-learning threat detection,
            and verifiable digital forensic evidence into one cohesive SOC workspace.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="rounded-xl border border-white/8 bg-[#191F30] p-6 transition-colors hover:border-[#3988FF]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3988FF]/30 bg-[#111522] text-[#3988FF]">
                <feat.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-white">{feat.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9298AC]">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* AI Threat Detection & Monitoring Highlight */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#111522] p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5B942]">
                <ShieldAlert className="h-4 w-4" />
                <span>ML Threat Detection + Controlled SOAR</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Explainable Detections with Zero Unapproved Automation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9298AC]">
                Every ML-flagged anomaly is scored, mapped to MITRE ATT&amp;CK tactics, and routed
                into an investigation case. Recommended containment playbooks remain paused until an
                authorized Admin or Responder approves them.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-6 py-3 text-sm font-semibold text-white"
              >
                Launch SOC Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
