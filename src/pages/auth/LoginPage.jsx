import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  UserCog,
  SearchCheck,
  ShieldAlert,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/formatters';
import BrandLogo from '../../components/common/BrandLogo';
import Modal from '../../components/common/Modal';

const ROLE_CARDS = [
  {
    role: ROLES.ADMIN,
    icon: UserCog,
    desc: 'Full SOC oversight, user & role management, approvals & system settings.',
    email: 'hiba.shoaib@cyberrazor.local',
  },
  {
    role: ROLES.ANALYST,
    icon: SearchCheck,
    desc: 'Live monitoring, ML threat analysis, AI forensic agents & evidence review.',
    email: 'areesha.asif@cyberrazor.local',
  },
  {
    role: ROLES.RESPONDER,
    icon: ShieldAlert,
    desc: 'View assigned incidents, investigation findings, reports & approve actions.',
    email: 'fiza.sagheer@cyberrazor.local',
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN);
  const [email, setEmail] = useState('hiba.shoaib@cyberrazor.local');
  const [password, setPassword] = useState('CyberRazor@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleRoleSelect = (card) => {
    setSelectedRole(card.role);
    setEmail(card.email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(selectedRole, email);
    navigate('/app/dashboard');
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setResetSent(true);
    setTimeout(() => {
      setResetSent(false);
      setForgotOpen(false);
      setResetEmail('');
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#08090F] text-white soc-grid-bg flex flex-col justify-center px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9298AC] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Public Landing
          </Link>
          <span className="rounded-full border border-[#3988FF]/30 bg-[#111522] px-3 py-1 text-[11px] font-medium text-[#3988FF]">
            Frontend Demo Mode • No Backend Auth Connected
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#111522] shadow-2xl shadow-black/60 lg:grid-cols-12"
        >
          {/* Left: Demo Role Selector */}
          <div className="border-b border-white/8 bg-[#0D101B] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <BrandLogo showSubtitle />
            <h2 className="mt-6 text-lg font-bold text-white">Select Demo Role</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#9298AC]">
              Choose a role to preview role-aware navigation and permissions across the Cyber Razor
              2.0 SOC platform.
            </p>

            <div className="mt-5 space-y-3">
              {ROLE_CARDS.map((card) => {
                const active = selectedRole === card.role;
                return (
                  <button
                    key={card.role}
                    type="button"
                    onClick={() => handleRoleSelect(card)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-[#3988FF] bg-[#191F30] shadow-md shadow-[#3988FF]/10'
                        : 'border-white/8 bg-[#111522] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <card.icon
                          className={`h-4 w-4 ${active ? 'text-[#3988FF]' : 'text-[#9298AC]'}`}
                        />
                        <span className="text-sm font-semibold text-white">{card.role}</span>
                      </div>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#21C995]" />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9298AC]">{card.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Login Form */}
          <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#21C995]">
                <ShieldCheck className="h-4 w-4" />
                <span>Authorized SOC Access Portal</span>
              </div>
              <h1 className="mt-2 text-2xl font-bold text-white">Sign in to Cyber Razor 2.0</h1>
              <p className="mt-1 text-sm text-[#9298AC]">
                Active demo profile: <span className="text-white font-medium">{selectedRole}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="analyst@cyberrazor.local"
                    className="w-full rounded-lg border border-white/10 bg-[#191F30] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-lg border border-white/10 bg-[#191F30] py-2.5 pl-10 pr-10 text-sm text-white placeholder-[#9298AC]/60 focus:border-[#3988FF] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9298AC] hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-[#9298AC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-[#191F30] accent-[#5538DB]"
                  />
                  Remember demo session
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-medium text-[#3988FF] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] py-3 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/25 transition-opacity hover:opacity-95"
              >
                Enter SOC Platform as {selectedRole}
              </button>
            </form>

            <p className="mt-6 text-center text-[11px] text-[#9298AC]">
              Future FastAPI JWT authentication &amp; PostgreSQL RBAC ready via{' '}
              <code className="font-mono text-white/80">src/services/api.js</code>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Account Password"
        subtitle="Demo password recovery interface (no email server connected)"
        maxWidth="max-w-md"
      >
        {resetSent ? (
          <div className="flex flex-col items-center py-4 text-center">
            <CheckCircle2 className="h-10 w-10 text-[#21C995]" />
            <p className="mt-3 text-sm font-medium text-white">
              Demo recovery instructions simulated.
            </p>
            <p className="mt-1 text-xs text-[#9298AC]">
              In production, FastAPI SMTP service dispatches a signed reset link.
            </p>
          </div>
        ) : (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#9298AC]">
                Registered SOC Email
              </label>
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="name@cyberrazor.local"
                className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3.5 py-2.5 text-sm text-white focus:border-[#3988FF] focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-[#9298AC] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
              >
                Send Reset Link
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
