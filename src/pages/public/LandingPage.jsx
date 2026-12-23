import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  Cpu,
  Activity,
  FileSearch,
  Bot,
  Lock,
  CheckCircle2,
  ArrowRight,
  Layers,
  Terminal,
  Smartphone,
  Database,
  Menu,
  X,
  Mail,
  Send,
  Sparkles,
  Eye,
} from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import logoImg from '../../assets/cyber-razor-logo.jpg';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'AI Agents', href: '#ai-agents' },
  { label: 'Digital Forensics', href: '#forensics' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#08090F] text-white soc-grid-bg">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#08090F]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#home">
            <BrandLogo showSubtitle />
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#9298AC] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-lg border border-white/12 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#3988FF]/50 hover:bg-white/5"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/25 transition-opacity hover:opacity-95"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-white/10 p-2 text-[#9298AC] hover:text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#111522] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#9298AC] hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/login"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[680px] -translate-x-1/2 rounded-full bg-[#5538DB]/15 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3988FF]/30 bg-[#111522] px-3.5 py-1.5 text-xs font-medium text-[#3988FF]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered SOC Monitoring &amp; Agentic Digital Forensics</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
              Intelligent Cybersecurity.{' '}
              <span className="bg-gradient-to-r from-[#3988FF] via-[#7A63FF] to-[#21C995] bg-clip-text text-transparent">
                Smarter Digital Investigations.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9298AC] sm:text-lg">
              Cyber Razor 2.0 unifies Windows security event monitoring, machine-learning threat
              detection, MITRE ATT&amp;CK attack reconstruction, and a three-agent digital forensic
              workflow backed by real forensic tools and human-in-the-loop governance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/30 transition-transform hover:-translate-y-0.5"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#3988FF]/50 hover:bg-[#191F30]"
              >
                Explore Platform
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/8 pt-6">
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">3 AI Agents</p>
                <p className="text-xs text-[#9298AC]">Planner, Analyst &amp; Reporter</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">SHA-256</p>
                <p className="text-xs text-[#9298AC]">Read-Only Evidence Integrity</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">100%</p>
                <p className="text-xs text-[#9298AC]">Human-Approved Actions</p>
              </div>
            </div>
          </motion.div>

          {/* Shield / SOC Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-white/10 bg-[#111522]/90 p-6 shadow-2xl shadow-[#5538DB]/15">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <Shield className="h-5 w-5 text-[#3988FF]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    Cyber Razor Core Engine
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#21C995]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#21C995]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#21C995] animate-pulse" />
                  Lab Prototype
                </span>
              </div>

              <div className="my-6 flex flex-col items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-[#3988FF]/30 bg-[#08090F] p-3 shadow-inner shadow-[#5538DB]/25">
                  <img
                    src={logoImg}
                    alt="Cyber Razor Official Shield"
                    className="h-full w-full object-contain mix-blend-lighten"
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-[#9298AC]">
                  EVTX + Sysmon → ML Inference → LangGraph Forensics
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: 'Planner Agent', status: 'Task Plan Ready', color: 'text-[#21C995]' },
                  { label: 'Forensic Analyst Agent', status: 'Hayabusa + Volatility 3', color: 'text-[#3988FF]' },
                  { label: 'Reporter Agent', status: 'Evidence-Backed Draft', color: 'text-[#F5B942]' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-white/6 bg-[#191F30] px-3.5 py-2.5 text-xs"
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

      {/* Platform Features */}
      <section id="features" className="border-t border-white/8 bg-[#111522]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
              Unified V1 &amp; V2 Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              End-to-End Security Monitoring &amp; Investigation
            </h2>
            <p className="mt-3 text-sm text-[#9298AC]">
              Built to bridge the gap between raw Windows security logs, machine-learning threat
              detection, and verifiable digital forensic evidence.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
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
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-white/8 bg-[#191F30] p-6 transition-colors hover:border-[#3988FF]/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3988FF]/30 bg-[#111522] text-[#3988FF]">
                  <feat.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9298AC]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three-Agent Workflow Section */}
      <section id="ai-agents" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8F7BFF]">
              Agentic AI Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Three Specialized Agents. Zero Unverified Claims.
            </h2>
            <p className="mt-3 text-sm text-[#9298AC]">
              Orchestrated via LangGraph with local Ollama (Llama / Qwen) inference. Every confirmed
              finding must trace back to an exact forensic tool output and evidence locator.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                step: '01',
                name: 'Planner Agent',
                badge: 'Strategy & Tasking',
                points: [
                  'Receives case context and evidence inventory',
                  'Selects approved forensic tools & validates parameters',
                  'Tracks coverage and requests follow-up scans',
                ],
              },
              {
                step: '02',
                name: 'Forensic Analyst Agent',
                badge: 'Tool Execution',
                points: [
                  'Runs Hayabusa, Chainsaw, Volatility 3, Plaso & YARA',
                  'Extracts Event IDs, PIDs, file paths & memory offsets',
                  'Separates confirmed findings from AI hypotheses',
                ],
              },
              {
                step: '03',
                name: 'Reporter Agent',
                badge: 'Synthesis & Reporting',
                points: [
                  'Builds chronological incident timeline & narrative',
                  'Maps supported activity to MITRE ATT&CK',
                  'Prepares draft PDF report for human sign-off',
                ],
              },
            ].map((agent) => (
              <div
                key={agent.name}
                className="relative rounded-xl border border-white/10 bg-[#111522] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#3988FF]">AGENT {agent.step}</span>
                  <span className="rounded-full bg-[#5538DB]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#A799FF]">
                    {agent.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{agent.name}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#9298AC]">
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
        </div>
      </section>

      {/* Digital Forensics & Architecture Overview */}
      <section id="forensics" className="border-t border-white/8 bg-[#111522]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#21C995]">
                Digital Forensics &amp; Architecture
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Real Forensic Tools. Layered Production Architecture.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9298AC]">
                Unlike generic chatbots, Cyber Razor 2.0 wraps real forensic utilities in controlled,
                allow-listed execution interfaces and preserves all evidence as read-only artefacts
                verified by SHA-256 hashes.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: Terminal, title: 'Hayabusa & Chainsaw', sub: 'EVTX & Sigma Hunting' },
                  { icon: Eye, title: 'Volatility 3', sub: 'Memory Image Analysis' },
                  { icon: FileSearch, title: 'Plaso & YARA', sub: 'Timelines & Pattern Match' },
                  { icon: Smartphone, title: 'Flutter Mobile App', sub: 'Alerts & Approvals' },
                ].map((tool) => (
                  <div
                    key={tool.title}
                    className="flex items-center gap-3 rounded-lg border border-white/8 bg-[#191F30] p-3.5"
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
                <h3 className="text-sm font-semibold text-white">Proposed System Architecture</h3>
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
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#111522] p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
                  Final Year Project • Batch SE 24 A &amp; B (2024–2027)
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  Jinnah University for Women
                </h2>
                <p className="mt-1 text-sm font-medium text-[#9298AC]">
                  Department of Computer Science &amp; Software Engineering
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#9298AC]">
                  Cyber Razor 2.0 is developed as an academic Final Year Project under the supervision
                  of <span className="font-semibold text-white">Miss Hiba Sharif</span>, combining
                  practical SOC workflows, machine-learning threat classification, and auditable
                  agentic digital forensics.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {['Hiba Shoaib', 'Areesha Asif', 'Fiza Sagheer', 'Maryam Farrukh'].map((member) => (
                  <div
                    key={member}
                    className="rounded-xl border border-white/8 bg-[#191F30] p-4 text-center"
                  >
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#5538DB]/25 text-xs font-bold text-[#A799FF]">
                      {member
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-white">{member}</p>
                    <p className="text-[11px] text-[#9298AC]">Project Researcher</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/8 bg-[#111522]/40 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3988FF]">
              Project Inquiry
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Contact the Cyber Razor Team</h2>
            <p className="mt-2 text-sm text-[#9298AC]">
              Questions regarding our FYP demonstration, architecture, or evaluation? Send a message.
            </p>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#191F30] p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Full Name</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Dr. / Evaluator Name"
                  className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Email Address</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="evaluator@juw.edu.pk"
                  className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Message</label>
              <textarea
                rows={3}
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Write your feedback or inquiry..."
                className="w-full rounded-lg border border-white/10 bg-[#111522] px-3.5 py-2.5 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              {contactSent ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#21C995]">
                  <CheckCircle2 className="h-4 w-4" />
                  Demo inquiry recorded locally.
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9298AC]">
                  <Mail className="h-3.5 w-3.5" />
                  Frontend demo form (no external server)
                </span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6649EC] transition-colors"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 bg-[#08090F] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#9298AC] sm:flex-row sm:px-6 lg:px-8">
          <BrandLogo />
          <p>
            Cyber Razor 2.0 • Final Year Project • Jinnah University for Women (SE 24 A &amp; B)
          </p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-white transition-colors">
              SOC Portal
            </Link>
            <a href="#features" className="hover:text-white transition-colors">
              Capabilities
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
