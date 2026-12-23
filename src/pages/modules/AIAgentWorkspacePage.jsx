import { useState } from 'react';
import { Bot, ArrowRight, Terminal, CheckCircle2, RefreshCw, Cpu, ShieldAlert } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { agentWorkspaceData } from '../../data/mockData';

export default function AIAgentWorkspacePage() {
  const [workspace, setWorkspace] = useState(agentWorkspaceData);
  const [simulating, setSimulating] = useState(false);

  const handleSimulateCycle = () => {
    setSimulating(true);
    setTimeout(() => {
      setWorkspace((prev) => ({
        ...prev,
        agents: prev.agents.map((ag) =>
          ag.id === 'reporter'
            ? { ...ag, progress: 100, status: 'Completed', currentTask: 'Draft PDF report finalized for human sign-off.' }
            : { ...ag, progress: 100, status: 'Completed' }
        ),
        activityLog: [
          {
            time: new Date().toLocaleTimeString('en-US', { hour12: false }),
            agent: 'Reporter Agent',
            message: 'Simulated demo cycle complete: Draft report RPT-2026-019 ready for human approval.',
          },
          ...prev.activityLog,
        ],
      }));
      setSimulating(false);
    }, 900);
  };

  return (
    <div>
      <PageHeader
        title="AI Agent Workspace"
        subtitle={`Three-agent forensic orchestration for ${workspace.caseId} • ${workspace.llmEngine}`}
        badge="Simulated Demo Status • Not Live LLM"
        actions={
          <button
            type="button"
            onClick={handleSimulateCycle}
            disabled={simulating}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${simulating ? 'animate-spin' : ''}`} />
            {simulating ? 'Simulating Workflow...' : 'Simulate Next Agent Step'}
          </button>
        }
      />

      {/* Guardrail Notice */}
      <div className="mb-6 flex flex-col gap-2 rounded-xl border border-[#3988FF]/25 bg-[#3988FF]/5 p-4 text-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-4 w-4 shrink-0 text-[#3988FF]" />
          <span className="text-white/90">
            <strong>Orchestrator:</strong> {workspace.orchestrator} •{' '}
            <span className="text-[#9298AC]">
              All forensic tool calls use allow-listed wrappers; evidence text is treated as untrusted data.
            </span>
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#F5B942]">Demo Simulation</span>
      </div>

      {/* Three-Agent Pipeline Flow */}
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        {workspace.agents.map((agent, idx) => (
          <div
            key={agent.id}
            className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#191F30] p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5538DB]/25 text-[#A799FF]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">{agent.name}</h2>
                    <p className="text-[11px] text-[#9298AC]">{agent.role}</p>
                  </div>
                </div>
                <StatusBadge status={agent.status} />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-white/85">{agent.currentTask}</p>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-[11px]">
                  <span className="text-[#9298AC]">Stage Progress</span>
                  <span className="font-mono font-semibold text-white">{agent.progress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#08090F]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5538DB] to-[#3988FF] transition-all duration-300"
                    style={{ width: `${agent.progress}%` }}
                  />
                </div>
              </div>

              {/* Agent-Specific Details */}
              {agent.tasks && (
                <div className="mt-4 space-y-2 border-t border-white/8 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9298AC]">
                    Task Breakdown
                  </p>
                  {agent.tasks.map((t) => (
                    <div key={t.id} className="flex items-center justify-between text-xs">
                      <span className="text-white/90">{t.label}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#21C995]" />
                    </div>
                  ))}
                </div>
              )}

              {agent.toolsExecuted && (
                <div className="mt-4 space-y-2 border-t border-white/8 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9298AC]">
                    Allow-Listed Tools Executed
                  </p>
                  {agent.toolsExecuted.map((tool) => (
                    <div key={tool.tool} className="rounded-lg bg-[#111522] p-2.5 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#3988FF]">{tool.tool}</span>
                        <span className="text-[#21C995]">{tool.findings} findings</span>
                      </div>
                      <code className="mt-1 block truncate font-mono text-[10px] text-[#9298AC]">
                        {tool.command}
                      </code>
                    </div>
                  ))}
                </div>
              )}

              {agent.reportSections && (
                <div className="mt-4 space-y-2 border-t border-white/8 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9298AC]">
                    Draft Report Sections
                  </p>
                  {agent.reportSections.map((sec) => (
                    <div key={sec.section} className="flex items-center justify-between text-xs">
                      <span className="text-white/90 truncate pr-2">{sec.section}</span>
                      <StatusBadge status={sec.status === 'Ready' ? 'Confirmed' : 'Pending'} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {idx < 2 && (
              <ArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#3988FF] z-10 bg-[#08090F] rounded-full p-0.5" />
            )}
          </div>
        ))}
      </div>

      {/* Activity History */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-8">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Terminal className="h-4 w-4 text-[#3988FF]" />
            Agent-to-Agent Execution &amp; Audit History
          </h3>
          <div className="space-y-2.5">
            {workspace.activityLog.map((log, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 rounded-lg border border-white/6 bg-[#111522] px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[#3988FF]">{log.agent}</span>
                  <span className="text-white/90">{log.message}</span>
                </div>
                <span className="font-mono text-[11px] text-[#9298AC] shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldAlert className="h-4 w-4 text-[#F5B942]" />
            Agentic Guardrails
          </h3>
          <ul className="space-y-2.5 text-xs text-[#9298AC]">
            <li>• Agents cannot modify original read-only evidence.</li>
            <li>• No unrestricted shell access; predefined wrappers only.</li>
            <li>• Confirmed findings require exact tool &amp; locator provenance.</li>
            <li>• Final report &amp; response actions require human sign-off.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
