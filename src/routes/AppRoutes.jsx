import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import HomePage from '../pages/public/HomePage';
import FeaturesPage from '../pages/public/FeaturesPage';
import AIAgentsPublicPage from '../pages/public/AIAgentsPublicPage';
import DigitalForensicsPublicPage from '../pages/public/DigitalForensicsPublicPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import LoginPage from '../pages/auth/LoginPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import LiveMonitoringPage from '../pages/modules/LiveMonitoringPage';
import ThreatDetectionPage from '../pages/modules/ThreatDetectionPage';
import IncidentsPage from '../pages/modules/IncidentsPage';
import IncidentDetailPage from '../pages/modules/IncidentDetailPage';
import AttackReconstructionPage from '../pages/modules/AttackReconstructionPage';
import DigitalForensicsPage from '../pages/modules/DigitalForensicsPage';
import AIAgentWorkspacePage from '../pages/modules/AIAgentWorkspacePage';
import EvidenceManagementPage from '../pages/modules/EvidenceManagementPage';
import ForensicReportsPage from '../pages/modules/ForensicReportsPage';
import ApprovalManagementPage from '../pages/modules/ApprovalManagementPage';
import NotificationsPage from '../pages/modules/NotificationsPage';
import UserManagementPage from '../pages/modules/UserManagementPage';
import SettingsPage from '../pages/modules/SettingsPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Separate Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/ai-agents" element={<AIAgentsPublicPage />} />
        <Route path="/digital-forensics" element={<DigitalForensicsPublicPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />

      {/* Authenticated SOC Platform */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="monitoring" element={<LiveMonitoringPage />} />
        <Route path="threat-detection" element={<ThreatDetectionPage />} />
        <Route path="incidents" element={<IncidentsPage />} />
        <Route path="incidents/:id" element={<IncidentDetailPage />} />
        <Route path="attack-reconstruction" element={<AttackReconstructionPage />} />
        <Route path="forensics" element={<DigitalForensicsPage />} />
        <Route path="ai-agents" element={<AIAgentWorkspacePage />} />
        <Route path="evidence" element={<EvidenceManagementPage />} />
        <Route path="reports" element={<ForensicReportsPage />} />
        <Route path="approvals" element={<ApprovalManagementPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
