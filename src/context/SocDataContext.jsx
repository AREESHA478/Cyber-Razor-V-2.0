import { createContext, useContext, useState, useEffect } from 'react';
import {
  securityEvents,
  incidentsList,
  forensicCases,
  evidenceInventory,
  forensicReportsList,
  approvalsList,
  agentWorkspaceData,
} from '../data/mockData';
import { useNotifications } from './NotificationContext';
import {
  DEMO_STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  removeFromStorage,
} from '../utils/storage';

const SocDataContext = createContext(null);

function getInitialSocState() {
  const saved = loadFromStorage(DEMO_STORAGE_KEYS.SOC_DATA, null);
  if (!saved || typeof saved !== 'object') {
    return {
      events: securityEvents,
      incidents: incidentsList,
      cases: forensicCases,
      evidence: evidenceInventory,
      reports: forensicReportsList,
      approvals: approvalsList,
      agentWorkspace: agentWorkspaceData,
    };
  }

  return {
    events: Array.isArray(saved.events) ? saved.events : securityEvents,
    incidents: Array.isArray(saved.incidents) ? saved.incidents : incidentsList,
    cases: Array.isArray(saved.cases) ? saved.cases : forensicCases,
    evidence: Array.isArray(saved.evidence) ? saved.evidence : evidenceInventory,
    reports: Array.isArray(saved.reports) ? saved.reports : forensicReportsList,
    approvals: Array.isArray(saved.approvals) ? saved.approvals : approvalsList,
    agentWorkspace:
      saved.agentWorkspace && Array.isArray(saved.agentWorkspace.agents)
        ? saved.agentWorkspace
        : agentWorkspaceData,
  };
}

export function SocDataProvider({ children }) {
  const { addNotification, resetNotifications } = useNotifications();
  const initialState = getInitialSocState();

  const [events, setEvents] = useState(initialState.events);
  const [incidents, setIncidents] = useState(initialState.incidents);
  const [cases, setCases] = useState(initialState.cases);
  const [evidence, setEvidence] = useState(initialState.evidence);
  const [reports, setReports] = useState(initialState.reports);
  const [approvals, setApprovals] = useState(initialState.approvals);
  const [agentWorkspace, setAgentWorkspace] = useState(initialState.agentWorkspace);

  useEffect(() => {
    saveToStorage(DEMO_STORAGE_KEYS.SOC_DATA, {
      events,
      incidents,
      cases,
      evidence,
      reports,
      approvals,
      agentWorkspace,
    });
  }, [events, incidents, cases, evidence, reports, approvals, agentWorkspace]);

  // Create an incident from an ML-detected threat event (prevents duplicates)
  const createIncidentFromEvent = (event, analystName = 'Areesha Asif') => {
    if (!event) return null;
    const existing = incidents.find((inc) => inc.summary.includes(event.id));
    if (existing) return existing;

    const newId = `INC-2026-0${42 + incidents.length}`;
    const newCaseId = `CASE-FR-2026-0${20 + cases.length}`;
    const newIncident = {
      id: newId,
      title: `${event.category}: ${event.summary}`,
      severity: event.severity,
      status: 'Investigating',
      detectedAt: event.timestamp || new Date().toISOString(),
      assignedAnalyst: analystName,
      affectedHost: `${event.source} (${event.sourceIp})`,
      category: event.category,
      confidence: Math.round((event.mlScore || 0.85) * 100),
      mitreTechniques: [event.mitre],
      relatedEventsCount: 1,
      caseId: newCaseId,
      summary: `Escalated from ${event.id}. ${event.summary} (User: ${event.user}).`,
    };

    const newCase = {
      caseId: newCaseId,
      title: `${event.source} ${event.category} Investigation`,
      status: 'Active Investigation',
      createdAt: new Date().toISOString(),
      leadAnalyst: analystName,
      targetHost: event.source,
      evidenceCount: 0,
      integrityVerified: true,
      findings: [],
      timeline: [
        {
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          source: 'Threat Detection',
          event: `Escalated ${event.id} (${event.mitre}) to forensic case ${newCaseId}`,
        },
      ],
    };

    setIncidents((prev) => [newIncident, ...prev]);
    setCases((prev) => (prev.some((c) => c.caseId === newCaseId) ? prev : [newCase, ...prev]));
    setEvents((prev) =>
      prev.map((e) => (e.id === event.id ? { ...e, status: 'Investigating' } : e))
    );

    addNotification({
      type: 'alert',
      title: `Incident Created: ${newId}`,
      message: `Escalated ${event.id} (${event.severity}) on ${event.source} to ${newCaseId}.`,
    });

    return newIncident;
  };

  // Update incident status
  const updateIncidentStatus = (incidentId, newStatus) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === incidentId ? { ...inc, status: newStatus } : inc))
    );
    addNotification({
      type: 'investigation',
      title: `Incident ${incidentId} Updated`,
      message: `Status changed to "${newStatus}" in demo session.`,
    });
  };

  // Create a new forensic case
  const createForensicCase = ({ title, targetHost, leadAnalyst = 'Areesha Asif' }) => {
    const newCaseId = `CASE-FR-2026-0${20 + cases.length}`;
    const created = {
      caseId: newCaseId,
      title,
      status: 'Active Investigation',
      createdAt: new Date().toISOString(),
      leadAnalyst,
      targetHost: targetHost || 'WIN-LAB-WS01',
      evidenceCount: 0,
      integrityVerified: true,
      findings: [],
      timeline: [
        {
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          source: 'Cyber Razor',
          event: 'Demo forensic case initialized in read-only mode',
        },
      ],
    };
    setCases((prev) => [created, ...prev]);
    addNotification({
      type: 'investigation',
      title: `Forensic Case Opened: ${newCaseId}`,
      message: `Initialized investigation for ${created.targetHost}.`,
    });
    return created;
  };

  // Add simulated sample evidence to a case
  const addSampleEvidenceToCase = (caseId, custodian = 'Areesha Asif') => {
    const newEvdId = `EVD-2026-0${91 + evidence.length}`;
    const newEvd = {
      id: newEvdId,
      caseId,
      fileName: `${caseId.toLowerCase()}_sysmon_sample.evtx`,
      type: 'Windows Event Log (EVTX)',
      size: '24.8 MB',
      collectedAt: new Date().toISOString(),
      sha256: 'a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a',
      status: 'Verified (Read-Only)',
      custodian,
      custodyLog: [
        {
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          actor: 'Collector Service (Demo)',
          action: `Ingested sample EVTX into ${caseId} and locked read-only`,
        },
      ],
    };
    setEvidence((prev) => [newEvd, ...prev]);
    setCases((prev) =>
      prev.map((c) =>
        c.caseId === caseId ? { ...c, evidenceCount: c.evidenceCount + 1 } : c
      )
    );
    addNotification({
      type: 'investigation',
      title: `Evidence Ingested: ${newEvdId}`,
      message: `SHA-256 verified and linked to ${caseId}.`,
    });
    return newEvd;
  };

  // Generate (or return existing) draft forensic report for a case
  const generateReportForCase = (caseId) => {
    const existing = reports.find((r) => r.caseId === caseId);
    if (existing) return existing;

    const targetCase = cases.find((c) => c.caseId === caseId);
    const linkedEvdIds = evidence.filter((e) => e.caseId === caseId).map((e) => e.id);
    const newReportId = `RPT-2026-0${20 + reports.length}`;
    const newReport = {
      id: newReportId,
      caseId,
      title: `Digital Forensic Investigation Report: ${targetCase?.title || caseId}`,
      status: 'Draft (Awaiting Human Sign-Off)',
      generatedBy: 'Reporter Agent (Demo Simulation)',
      createdAt: new Date().toISOString(),
      analyst: targetCase?.leadAnalyst || 'Areesha Asif',
      sha256Verified: true,
      executiveSummary: `Simulated forensic report generated for ${caseId} (${targetCase?.targetHost || 'Lab Host'}). All findings are sample demonstration records.`,
      findings:
        targetCase?.findings?.length > 0
          ? targetCase.findings.map((f) => `${f.id} [${f.status}]: ${f.description}`)
          : [`Simulated initial triage completed for ${caseId}.`],
      evidenceIds: linkedEvdIds,
    };

    setReports((prev) => [newReport, ...prev]);
    addNotification({
      type: 'agent',
      title: `Draft Report Generated: ${newReportId}`,
      message: `Reporter Agent prepared draft report for ${caseId}.`,
    });
    return newReport;
  };

  // Submit a draft report for human approval (prevents duplicates)
  const submitReportForApproval = (reportId, requestedBy = 'Reporter Agent (Demo)') => {
    const report = reports.find((r) => r.id === reportId);
    if (!report) return;

    const alreadyPending = approvals.some(
      (a) => a.caseId === report.caseId && a.type === 'Final Report Release' && a.status === 'Pending'
    );
    if (alreadyPending) return;

    const newApr = {
      id: `APR-2026-0${13 + approvals.length}`,
      caseId: report.caseId,
      incidentId: incidents.find((i) => i.caseId === report.caseId)?.id || 'INC-2026-041',
      type: 'Final Report Release',
      title: `Approve & Sign-Off Forensic Report ${report.id}`,
      requestedBy,
      requestedAt: new Date().toISOString(),
      severity: 'High',
      status: 'Pending',
      impact: `Transitions ${report.id} (${report.caseId}) from Draft to Signed-Off & Archive.`,
      evidenceRefs: report.evidenceIds || [],
      reviewer: null,
      reviewedAt: null,
      comment: '',
    };

    setApprovals((prev) => [newApr, ...prev]);
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'Pending Approval' } : r))
    );
    addNotification({
      type: 'approval',
      title: `Approval Requested: ${newApr.id}`,
      message: `Report ${reportId} submitted to Approval Queue for human sign-off.`,
    });
  };

  // Approve or reject an item in Approval Management
  const decideApproval = (approvalId, decision, reviewerName, reviewerRole, commentText) => {
    const target = approvals.find((a) => a.id === approvalId);
    const finalComment = commentText || `Reviewed in demo mode as ${reviewerRole}`;

    setApprovals((prev) =>
      prev.map((item) =>
        item.id === approvalId
          ? {
            ...item,
            status: decision,
            reviewer: reviewerName || 'Demo Reviewer',
            reviewedAt: new Date().toISOString(),
            comment: finalComment,
          }
          : item
      )
    );

    if (target) {
      if (target.type === 'Final Report Release') {
        setReports((prev) =>
          prev.map((r) =>
            r.caseId === target.caseId
              ? { ...r, status: decision === 'Approved' ? 'Approved' : 'Rejected' }
              : r
          )
        );
      }
      if (decision === 'Approved' && target.type === 'Case Closure') {
        setIncidents((prev) =>
          prev.map((inc) => (inc.id === target.incidentId ? { ...inc, status: 'Closed' } : inc))
        );
      }
    }

    addNotification({
      type: 'approval',
      title: `Approval ${decision}: ${approvalId}`,
      message: `Decision recorded locally by ${reviewerName} (${reviewerRole}).`,
    });
  };

  // Reset all demo data back to original mockData
  const resetDemoData = () => {
    removeFromStorage(DEMO_STORAGE_KEYS.SOC_DATA);
    setEvents(securityEvents);
    setIncidents(incidentsList);
    setCases(forensicCases);
    setEvidence(evidenceInventory);
    setReports(forensicReportsList);
    setApprovals(approvalsList);
    setAgentWorkspace(agentWorkspaceData);
    resetNotifications();
  };

  return (
    <SocDataContext.Provider
      value={{
        events,
        setEvents,
        incidents,
        setIncidents,
        cases,
        setCases,
        evidence,
        setEvidence,
        reports,
        setReports,
        approvals,
        setApprovals,
        agentWorkspace,
        setAgentWorkspace,
        createIncidentFromEvent,
        updateIncidentStatus,
        createForensicCase,
        addSampleEvidenceToCase,
        generateReportForCase,
        submitReportForApproval,
        decideApproval,
        resetDemoData,
      }}
    >
      {children}
    </SocDataContext.Provider>
  );
}

export function useSocData() {
  const ctx = useContext(SocDataContext);
  if (!ctx) {
    throw new Error('useSocData must be used within a SocDataProvider');
  }
  return ctx;
}
