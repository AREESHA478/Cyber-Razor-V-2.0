import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  ArrowRight,
  Sparkles,
  Activity,
  Bot,
  Microscope,
  Cpu,
  Lock,
  GitBranch,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  Hash,
  Clock,
  FileText,
  FolderLock,
  Database,
  Server,
  Monitor,
} from 'lucide-react';

const PLATFORM_FEATURES = [
  {
    icon: BrainCircuit,
    title: 'AI-Powered Threat Detection',
    desc: 'Trained ML classifiers score Windows EVTX and Sysmon events to flag credential dumping, malicious PowerShell, and lateral movement.',
  },
  {
    icon: Activity,
    title: 'Real-Time Security Monitoring',
    desc: 'Continuous telemetry ingestion, log normalization, severity triage, and searchable live event streams for SOC analysts.',
  },
  {
    icon: Microscope,
    title: 'Digital Forensic Investigation',
    desc: 'Controlled forensic workflows integrating Hayabusa, Chainsaw, Volatility 3, Plaso, and YARA on preserved working copies.',
  },
  {
    icon: Bot,
    title: 'Three-Agent AI Workflow',
    desc: 'Planner, Forensic Analyst, and Reporter agents collaborate via LangGraph and local LLM inference with strict tool guardrails.',
  },
  {
    icon: GitBranch,
    title: 'Attack Reconstruction',
    desc: 'Correlates fragmented alerts into chronological incident timelines mapped directly to MITRE ATT&CK techniques.',
  },
  {
    icon: Lock,
    title: 'Evidence Integrity & Chain of Custody',
    desc: 'Automatic SHA-256 hashing at intake, read-only original evidence preservation, and append-oriented custody audit trails.',
  },
];

const AGENT_WORKFLOW = [
  {
    step: '01',
    name: 'Planner Agent',
    role: 'Investigation Strategy & Tasking',
    desc: 'Analyzes case context and available evidence inventory, selects allow-listed forensic tools, validates parameters, and tracks investigation coverage.',
    badge: 'Plans & Assigns',
  },
  {
    step: '02',
    name: 'Forensic Analyst Agent',
    role: 'Tool Execution & Evidence Extraction',
    desc: 'Executes Hayabusa, Volatility 3, Plaso, and YARA wrappers on working copies, extracting Event IDs, PIDs, and memory offsets.',
    badge: 'Analyzes Evidence',
  },
  {
    step: '03',
    name: 'Reporter Agent',
    role: 'Timeline Synthesis & Draft PDF',
    desc: 'Consolidates verified findings, maps supported activity to MITRE ATT&CK, separates hypotheses, and prepares a human-reviewable report.',
    badge: 'Synthesizes Report',
  },
];

const FORENSIC_CAPABILITIES = [
  {
    icon: FolderLock,
    title: 'Evidence Collection',
    desc: 'Preserves Windows EVTX logs, memory images, and suspicious binaries as read-only originals.',
  },
  {
    icon: FileSearch,
    title: 'File Metadata Analysis',
    desc: 'Extracts timestamps, file paths, process lineage, and binary attributes from artefacts.',
  },
  {
    icon: Hash,
    title: 'SHA-256 Hash Verification',
    desc: 'Computes cryptographic digests at intake and re-verifies integrity prior to report release.',
  },
  {
    icon: Lock,
    title: 'Chain of Custody',
    desc: 'Maintains an auditable log of every analyst and agent action performed on evidence.',
  },
  {
    icon: Clock,
    title: 'Investigation Timeline',
    desc: 'Correlates Plaso and Sysmon records into a unified chronological attack narrative.',
  },
  {
    icon: FileText,
    title: 'Forensic Reporting',
    desc: 'Generates structured, evidence-linked PDF reports gated by explicit human sign-off.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-18 lg:py-20">
        {/* Subtle Purple & Blue Background Lighting */}
        <div className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[520px] rounded-full bg-[#5538DB]/16 blur-[130px]" />
        <div className="pointer-events-none absolute top-16 right-1/6 h-[360px] w-[460px] rounded-full bg-[#3988FF]/14 blur-[130px]" />

        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3988FF]/30 bg-[#111522] px-4 py-1.5 text-xs font-medium text-[#3988FF]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered SOC Monitoring &amp; Agentic Digital Forensics</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-[58px] xl:leading-[1.08]">
              Intelligent Cybersecurity.{' '}
              <span className="bg-gradient-to-r from-[#3988FF] via-[#7A63FF] to-[#21C995] bg-clip-text text-transparent">
                Smarter Digital Investigations.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9298AC] sm:text-lg">
              Cyber Razor 2.0 unifies Windows security event monitoring, machine-learning threat
              detection, MITRE ATT&amp;CK attack reconstruction, and a three-agent digital forensic
              workflow backed by real forensic tools and human-in-the-loop governance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/30 transition-all hover:-translate-y-0.5 hover:shadow-[#3988FF]/30"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111522] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#3988FF]/60 hover:bg-[#191F30]"
              >
                Explore Platform
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/8 pt-6">
              <div>
                <p className="text-2xl font-bold text-white">3 AI Agents</p>
                <p className="mt-0.5 text-xs text-[#9298AC]">Planner, Analyst &amp; Reporter</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">SHA-256</p>
                <p className="mt-0.5 text-xs text-[#9298AC]">Read-Only Evidence Integrity</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-xs text-[#9298AC]">Human-Approved Actions</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Enlarged Cyber Razor AI Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-white/12 bg-[#111522]/95 p-6 shadow-2xl shadow-[#5538DB]/20">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <Shield className="h-5 w-5 text-[#3988FF]" />
                  <span className="text-sm font-semibold tracking-wide text-white">
                    Cyber Razor Core Engine • Live SOC Preview
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#21C995]/15 px-3 py-1 text-xs font-medium text-[#21C995]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#21C995] animate-pulse" />
                  Lab Prototype
                </span>
              </div>

              {/* Mini KPI Strip */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/8 bg-[#191F30] p-3.5">
                  <p className="text-[11px] text-[#9298AC]">Security Events</p>
                  <p className="mt-1 text-xl font-bold text-white">148,920</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#3988FF]">EVTX + Sysmon</p>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#191F30] p-3.5">
                  <p className="text-[11px] text-[#9298AC]">ML Detections</p>
                  <p className="mt-1 text-xl font-bold text-[#F5B942]">342</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#F5B942]">5 Critical</p>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#191F30] p-3.5">
                  <p className="text-[11px] text-[#9298AC]">Active Cases</p>
                  <p className="mt-1 text-xl font-bold text-[#21C995]">7</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#21C995]">SHA-256 OK</p>
                </div>
              </div>

              {/* Telemetry Pipeline */}
              <div className="mt-4 rounded-xl border border-[#3988FF]/20 bg-[#08090F] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-white">
                    <Cpu className="h-4 w-4 text-[#3988FF]" />
                    Detection &amp; Forensic Pipeline
                  </span>
                  <span className="font-mono text-[#21C995]">T1003.001 • LSASS</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-2.5">
                    <Activity className="mx-auto h-4 w-4 text-[#3988FF]" />
                    <p className="mt-1 text-xs font-semibold text-white">EVTX</p>
                    <p className="text-[10px] text-[#9298AC]">Log Ingestion</p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-2.5">
                    <Bot className="mx-auto h-4 w-4 text-[#8F7BFF]" />
                    <p className="mt-1 text-xs font-semibold text-white">LangGraph</p>
                    <p className="text-[10px] text-[#9298AC]">3 AI Agents</p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-2.5">
                    <Lock className="mx-auto h-4 w-4 text-[#21C995]" />
                    <p className="mt-1 text-xs font-semibold text-white">SHA-256</p>
                    <p className="text-[10px] text-[#9298AC]">Verified Vault</p>
                  </div>
                </div>
              </div>

              {/* Agent Status Feed */}
              <div className="mt-4 space-y-2.5">
                {[
                  { label: 'Planner Agent', status: 'Task Plan Ready', color: 'text-[#21C995]' },
                  { label: 'Forensic Analyst Agent', status: 'Hayabusa + Volatility 3', color: 'text-[#3988FF]' },
                  { label: 'Reporter Agent', status: 'Draft Report Awaiting Sign-Off', color: 'text-[#F5B942]' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-white/6 bg-[#191F30] px-4 py-2.5 text-xs"
                  >
                    <span className="font-medium text-white">{item.label}</span>
                    <span className={`font-mono ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Platform Features Section (6 Cards) */}
      <section className="border-t border-white/8 bg-[#111522]/40 py-14 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
                Platform Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Unified Security Monitoring &amp; Forensic Investigation
              </h2>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3988FF] hover:underline"
            >
              View Detailed Features
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="group rounded-xl border border-white/8 bg-[#191F30] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#3988FF]/45"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#3988FF]/30 bg-[#111522] text-[#3988FF]">
                  <feat.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9298AC]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Three-Agent Workflow Section */}
      <section className="border-t border-white/8 py-14 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8F7BFF]">
              Agentic AI Orchestration
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Three-Agent Forensic Investigation Workflow
            </h2>
            <p className="mt-2 text-sm text-[#9298AC] sm:text-base">
              Planner Agent → Forensic Analyst Agent → Reporter Agent collaborate in a controlled
              LangGraph loop backed by local Ollama inference.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {AGENT_WORKFLOW.map((agent, idx) => (
              <div
                key={agent.name}
                className="relative rounded-xl border border-white/10 bg-[#111522] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#3988FF]">
                    STEP {agent.step}
                  </span>
                  <span className="rounded-full bg-[#5538DB]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#A799FF]">
                    {agent.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{agent.name}</h3>
                <p className="text-xs font-medium text-[#3988FF]">{agent.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#9298AC]">{agent.desc}</p>

                {idx < AGENT_WORKFLOW.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full border border-[#3988FF]/40 bg-[#08090F] p-1 text-[#3988FF] z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Digital Forensics Section */}
      <section className="border-t border-white/8 bg-[#111522]/40 py-14 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#21C995]">
                Digital Forensics Layer
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Verifiable Evidence Handling &amp; Reporting
              </h2>
            </div>
            <Link
              to="/digital-forensics"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#21C995] hover:underline"
            >
              Explore Forensic Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FORENSIC_CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-white/8 bg-[#191F30] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#111522] text-[#21C995] border border-[#21C995]/25">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9298AC]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Platform Architecture Section */}
      <section className="border-t border-white/8 py-14 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
              System Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Production-Ready Layered Architecture
            </h2>
            <p className="mt-2 text-sm text-[#9298AC]">
              Structured for seamless integration between the React.js SOC dashboard, Python
              FastAPI backend, AI/ML &amp; Three-Agent engine, and PostgreSQL database.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-11">
            {/* React.js Frontend */}
            <div className="rounded-xl border border-white/10 bg-[#191F30] p-6 lg:col-span-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#3988FF]">
                  <Monitor className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase">Client Layer</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">React.js Frontend</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9298AC]">
                  Interactive SOC dashboard, live monitoring, attack timelines, forensic workspace,
                  and human approval controls (+ Flutter mobile companion).
                </p>
              </div>
              <div className="mt-4 rounded-lg bg-[#111522] px-3 py-2 font-mono text-[11px] text-white/80">
                REST + Role-Based UI
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden lg:flex items-center justify-center lg:col-span-1">
              <ArrowRight className="h-6 w-6 text-[#3988FF]" />
            </div>

            {/* FastAPI Backend + AI/ML + 3-Agent */}
            <div className="rounded-xl border border-[#5538DB]/40 bg-[#111522] p-6 lg:col-span-4">
              <div className="flex items-center gap-2.5 text-[#A799FF]">
                <Server className="h-5 w-5" />
                <span className="font-mono text-xs font-bold uppercase">Application &amp; AI Core</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">Python + FastAPI Backend</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9298AC]">
                Coordinates authentication, log normalization, ML threat inference, and forensic tool
                wrappers.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-white/8 bg-[#191F30] p-3">
                  <p className="font-semibold text-[#3988FF]">AI / ML Engine</p>
                  <p className="mt-1 text-[11px] text-[#9298AC]">Scikit-learn / XGBoost</p>
                </div>
                <div className="rounded-lg border border-white/8 bg-[#191F30] p-3">
                  <p className="font-semibold text-[#21C995]">3-Agent Layer</p>
                  <p className="mt-1 text-[11px] text-[#9298AC]">LangGraph + Ollama</p>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden lg:flex items-center justify-center lg:col-span-1">
              <ArrowRight className="h-6 w-6 text-[#21C995]" />
            </div>

            {/* PostgreSQL Database */}
            <div className="rounded-xl border border-white/10 bg-[#191F30] p-6 lg:col-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#21C995]">
                  <Database className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase">Data Layer</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">PostgreSQL</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9298AC]">
                  Stores events, incidents, evidence hashes, agent runs, approvals &amp; audit logs.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] font-mono text-[#21C995]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Read-Only Vault
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
