/**
 * Cyber Razor 2.0 - Frontend API Service Layer
 *
 * Designed for future integration with the Python + FastAPI + PostgreSQL backend
 * specified in the Cyber Razor 2.0 FYP Proposal.
 *
 * Currently operates in frontend-only demo mode using local mock data.
 */

import {
  dashboardStats,
  securityEvents,
  incidentsList,
  forensicCases,
  evidenceInventory,
  agentWorkspaceData,
  approvalsList,
  forensicReportsList,
  initialUsersList,
} from '../data/mockData';

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  mode: 'DEMO_LOCAL_MOCK',
};

const simulateDelay = (data, ms = 120) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

export const apiService = {
  // Auth (FastAPI JWT endpoints in production)
  async loginDemo(credentials) {
    return simulateDelay({ status: 'ok', mode: API_CONFIG.mode, credentials });
  },

  // Dashboard
  async getDashboardOverview() {
    return simulateDelay({ stats: dashboardStats });
  },

  // Security Events (GET /api/v1/events)
  async getSecurityEvents() {
    return simulateDelay(securityEvents);
  },

  // Incidents (GET /api/v1/incidents)
  async getIncidents() {
    return simulateDelay(incidentsList);
  },

  // Digital Forensics (GET /api/v1/forensics/cases)
  async getForensicCases() {
    return simulateDelay(forensicCases);
  },

  // Evidence (GET /api/v1/evidence)
  async getEvidenceInventory() {
    return simulateDelay(evidenceInventory);
  },

  // AI Agents (GET /api/v1/agents/workspace)
  async getAgentWorkspace() {
    return simulateDelay(agentWorkspaceData);
  },

  // Approvals (GET /api/v1/approvals)
  async getApprovals() {
    return simulateDelay(approvalsList);
  },

  // Reports (GET /api/v1/reports)
  async getForensicReports() {
    return simulateDelay(forensicReportsList);
  },

  // Users (GET /api/v1/users)
  async getUsers() {
    return simulateDelay(initialUsersList);
  },
};
