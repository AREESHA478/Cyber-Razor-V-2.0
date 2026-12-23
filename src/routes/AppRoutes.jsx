import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { ShieldOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/formatters';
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

function RoleGuard({ allowedRoles, children }) {
  const { user } = useAuth();
  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <div className="rounded-xl border border-[#F05268]/30 bg-[#191F30] p-8 text-center">
        <ShieldOff className="mx-auto h-10 w-10 text-[#F05268]" />
        <h2 className="mt-3 text-lg font-bold text-white">Role Access Restricted (Demo Mode)</h2>
        <p className="mt-1 text-sm text-[#9298AC]">
          Your current demo role (<strong>{user?.role}</strong>) does not have permission to view
          this module. Switch roles from the top-right profile menu or return to the Dashboard.
        </p>
        <Link
          to="/app/dashboard"
          className="mt-4 inline-flex items-center rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
        >
          Return to Dashboard
        </Link>
      </div>
    );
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
        <Route
          path="monitoring"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <LiveMonitoringPage />
            </RoleGuard>
          }
        />
        <Route
          path="threat-detection"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <ThreatDetectionPage />
            </RoleGuard>
          }
        />
        <Route path="incidents" element={<IncidentsPage />} />
        <Route path="incidents/:id" element={<IncidentDetailPage />} />
        <Route
          path="attack-reconstruction"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <AttackReconstructionPage />
            </RoleGuard>
          }
        />
        <Route
          path="forensics"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <DigitalForensicsPage />
            </RoleGuard>
          }
        />
        <Route
          path="ai-agents"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <AIAgentWorkspacePage />
            </RoleGuard>
          }
        />
        <Route
          path="evidence"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.ANALYST]}>
              <EvidenceManagementPage />
            </RoleGuard>
          }
        />
        <Route path="reports" element={<ForensicReportsPage />} />
        <Route
          path="approvals"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.RESPONDER]}>
              <ApprovalManagementPage />
            </RoleGuard>
          }
        />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route
          path="users"
          element={
            <RoleGuard allowedRoles={[ROLES.ADMIN]}>
              <UserManagementPage />
            </RoleGuard>
          }
        />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
