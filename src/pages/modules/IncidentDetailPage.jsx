import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bot, GitBranch, ShieldAlert, UserCheck, Microscope } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { SeverityBadge, StatusBadge } from '../../components/common/StatusBadge';
import { useSocData } from '../../context/SocDataContext';
import { useAuth } from '../../context/AuthContext';
import { formatDateTime, ROLES } from '../../utils/formatters';

export default function IncidentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { incidents, events, updateIncidentStatus } = useSocData();

  const incident = incidents.find((inc) => inc.id === id) || incidents[0];
  const isResponder = user?.role === ROLES.RESPONDER;

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate('/app/incidents')}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#9298AC] hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Incidents
      </button>

      <PageHeader
        title={`${incident.id}: ${incident.title}`}
        subtitle={`Affected Host: ${incident.affectedHost} • Case Ref: ${incident.caseId}`}
        actions={
          !isResponder && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(`/app/attack-reconstruction?incidentId=${incident.id}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111522] px-3.5 py-2 text-xs font-medium text-white hover:border-[#3988FF]/50"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#3988FF]" />
                Attack Timeline
              </button>
              <button
                type="button"
                onClick={() => navigate(`/app/forensics?caseId=${incident.caseId}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111522] px-3.5 py-2 text-xs font-medium text-white hover:border-[#21C995]/50"
              >
                <Microscope className="h-3.5 w-3.5 text-[#21C995]" />
                Digital Forensics
              </button>
              <button
                type="button"
                onClick={() => navigate(`/app/ai-agents?caseId=${incident.caseId}`)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#5538DB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
              >
                <Bot className="h-3.5 w-3.5" />
                AI Agent Workspace
              </button>
            </div>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <div className="flex flex-wrap items-center gap-3 border-b border-white/8 pb-4">
              <SeverityBadge severity={incident.severity} />
              <StatusBadge status={incident.status} />
              <span className="font-mono text-xs text-[#9298AC]">
                Detected: {formatDateTime(incident.detectedAt)}
              </span>
            </div>
            <h2 className="mt-4 text-sm font-semibold text-white">Incident Summary</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#9298AC]">{incident.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {incident.mitreTechniques.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#5538DB]/35 bg-[#5538DB]/15 px-2.5 py-1 font-mono text-xs text-[#A799FF]"
                >
                  MITRE {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Related Events */}
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="mb-3 text-sm font-semibold text-white">Correlated Security Events</h2>
            <div className="space-y-2.5">
              {events.slice(0, 4).map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-white/6 bg-[#111522] p-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#3988FF]">{ev.id}</span>
                      <span className="text-xs font-medium text-white">{ev.summary}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#9298AC]">
                      {ev.channel} EID {ev.eventId} • {ev.user}
                    </p>
                  </div>
                  <SeverityBadge severity={ev.severity} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Investigation Tracking */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
              <UserCheck className="h-4 w-4 text-[#3988FF]" />
              Investigation Tracking
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#9298AC]">Assigned Analyst</span>
                <span className="font-medium text-white">{incident.assignedAnalyst}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9298AC]">ML Confidence</span>
                <span className="font-mono font-semibold text-[#21C995]">
                  {incident.confidence}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9298AC]">Linked Case</span>
                <span className="font-mono text-[#3988FF]">{incident.caseId}</span>
              </div>
            </div>

            <div className="mt-5 border-t border-white/8 pt-4">
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">
                Update Demo Status
              </label>
              <select
                value={incident.status}
                onChange={(e) => updateIncidentStatus(incident.id, e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#111522] px-3 py-2 text-xs text-white focus:border-[#3988FF] focus:outline-none"
              >
                {['Open', 'Investigating', 'Pending Approval', 'Contained', 'Closed'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-[#F5B942]/25 bg-[#F5B942]/5 p-4 text-xs text-[#9298AC]">
            <div className="flex items-center gap-2 font-semibold text-[#F5B942]">
              <ShieldAlert className="h-4 w-4" />
              Human-in-the-Loop Policy
            </div>
            <p className="mt-1.5 leading-relaxed">
              Containment playbooks and final case closure require explicit human approval in the
              Approval Queue.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
