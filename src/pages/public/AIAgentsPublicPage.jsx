import { Link } from 'react-router-dom';
import { Bot, CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';

const AGENTS = [
  {
    step: '01',
    name: 'Planner Agent',
    badge: 'Strategy & Tasking',
    points: [
      'Receives case context, incident alerts, and evidence inventory',
      'Selects approved forensic tools & validates execution parameters',
      'Tracks coverage and requests follow-up analysis when gaps remain',
      'Never directly modifies original evidence or runs response actions',
    ],
  },
  {
    step: '02',
    name: 'Forensic Analyst Agent',
    badge: 'Tool Execution',
    points: [
      'Executes Hayabusa, Chainsaw, Volatility 3, Plaso & YARA via wrappers',
      'Extracts Event IDs, PIDs, file paths & memory offsets',
      'Produces structured findings with exact source locators',
      'Labels unsupported interpretations as hypotheses, not confirmed facts',
    ],
  },
  {
    step: '03',
    name: 'Reporter Agent',
    badge: 'Synthesis & Reporting',
    points: [
      'Combines validated findings into a chronological incident timeline',
      'Generates a readable security narrative grounded in evidence',
      'Maps supported adversary activity to MITRE ATT&CK techniques',
      'Prepares draft PDF forensic report for human review and sign-off',
    ],
  },
];

export default function AIAgentsPublicPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8F7BFF]">
            Agentic AI Architecture
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Three Specialized Agents. Zero Unverified Claims.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9298AC] sm:text-base">
            Orchestrated via LangGraph with local Ollama (Llama / Qwen) inference so sensitive
            forensic evidence stays inside the controlled lab environment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {AGENTS.map((agent) => (
            <div
              key={agent.name}
              className="rounded-xl border border-white/10 bg-[#111522] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#3988FF]">AGENT {agent.step}</span>
                <span className="rounded-full bg-[#5538DB]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#A799FF]">
                  {agent.badge}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5538DB]/25 text-[#A799FF]">
                  <Bot className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">{agent.name}</h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-[#9298AC]">
                {agent.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#21C995]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Guardrails */}
        <div className="mt-12 rounded-2xl border border-[#F5B942]/25 bg-[#191F30] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F5B942]">
                <ShieldAlert className="h-4 w-4" />
                <span>Prompt-Injection &amp; Tool-Execution Guardrails</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm text-[#9298AC]">
                All evidence text is treated as untrusted data. Agents have no unrestricted shell
                access—every forensic tool runs through allow-listed command templates with
                auditable input/output hashes.
              </p>
            </div>
            <Link
              to="/login"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#5538DB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6649EC]"
            >
              Preview Agent Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
