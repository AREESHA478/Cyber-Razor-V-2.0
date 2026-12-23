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
} from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24">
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
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#3988FF]/50 hover:bg-[#191F30]"
              >
                Explore Platform
              </Link>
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

          {/* Cyber Razor Core Engine Card (No Logo Image Inside) */}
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

              {/* Clean Telemetry Pipeline Visual */}
              <div className="my-5 rounded-xl border border-[#3988FF]/20 bg-[#08090F] p-5">
                <div className="flex items-center justify-between text-xs text-[#9298AC]">
                  <span className="flex items-center gap-1.5 text-white font-medium">
                    <Cpu className="h-4 w-4 text-[#3988FF]" />
                    Detection &amp; Forensic Pipeline
                  </span>
                  <span className="font-mono text-[#21C995]">ACTIVE</span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-3">
                    <Activity className="mx-auto h-4 w-4 text-[#3988FF]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-white">EVTX</p>
                    <p className="text-[10px] text-[#9298AC]">Sysmon Logs</p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-3">
                    <Bot className="mx-auto h-4 w-4 text-[#8F7BFF]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-white">LangGraph</p>
                    <p className="text-[10px] text-[#9298AC]">3 AI Agents</p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#111522] p-3">
                    <Lock className="mx-auto h-4 w-4 text-[#21C995]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-white">SHA-256</p>
                    <p className="text-[10px] text-[#9298AC]">Verified Vault</p>
                  </div>
                </div>

                <p className="mt-4 text-center font-mono text-[11px] text-[#9298AC]">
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

      {/* Quick Explore Section */}
      <section className="border-t border-white/8 bg-[#111522]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Activity,
                title: 'Platform Features',
                desc: 'Explore ML threat detection, live monitoring, and human-in-the-loop governance.',
                to: '/features',
              },
              {
                icon: Bot,
                title: 'Three-Agent AI Workflow',
                desc: 'See how Planner, Forensic Analyst, and Reporter agents collaborate safely.',
                to: '/ai-agents',
              },
              {
                icon: Microscope,
                title: 'Digital Forensics & Stack',
                desc: 'Inspect Hayabusa, Volatility 3, Plaso, YARA, and FastAPI + PostgreSQL design.',
                to: '/digital-forensics',
              },
            ].map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group rounded-xl border border-white/8 bg-[#191F30] p-6 transition-all hover:border-[#3988FF]/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3988FF]/30 bg-[#111522] text-[#3988FF]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#9298AC] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-white">{card.title}</h2>
                <p className="mt-1.5 text-sm text-[#9298AC]">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
