import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../utils/formatters';
import BrandLogo from '../../components/common/BrandLogo';
import RoleSelector from '../../components/auth/RoleSelector';
import ForgotPasswordModal from '../../components/auth/ForgotPasswordModal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN);
  const [email, setEmail] = useState('hiba.shoaib@cyberrazor.local');
  const [password, setPassword] = useState('CyberRazor@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleRoleSelect = (card) => {
    setSelectedRole(card.role);
    setEmail(card.email);
    setErrors((prev) => ({ ...prev, email: '' }));
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g., analyst@cyberrazor.local).';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setTimeout(() => {
      login(selectedRole, email.trim());
      setIsLoading(false);
      navigate('/app/dashboard');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#08090F] text-white soc-grid-bg flex flex-col justify-center px-4 py-10">
      {/* Subtle Background Lighting */}
      <div className="pointer-events-none fixed -top-24 left-1/4 h-80 w-80 rounded-full bg-[#5538DB]/15 blur-[120px]" />
      <div className="pointer-events-none fixed bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#3988FF]/12 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9298AC] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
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
            <p className="mt-1 mb-5 text-xs leading-relaxed text-[#9298AC]">
              Choose a role to preview role-aware navigation and permissions across the Cyber Razor
              2.0 SOC platform.
            </p>
            <RoleSelector selectedRole={selectedRole} onSelect={handleRoleSelect} />
          </div>

          {/* Right: Login Form */}
          <div className="p-6 sm:p-10 lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#21C995]">
                <ShieldCheck className="h-4 w-4" />
                <span>Authorized SOC Access Portal</span>
              </div>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Welcome Back</h1>
              <p className="mt-1 text-sm text-[#9298AC]">
                Sign in to Cyber Razor 2.0 as{' '}
                <span className="font-semibold text-[#3988FF]">{selectedRole}</span>
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-[#9298AC]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="analyst@cyberrazor.local"
                    className={`w-full rounded-lg border bg-[#191F30] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#9298AC]/60 focus:outline-none ${
                      errors.email ? 'border-[#F05268]' : 'border-white/10 focus:border-[#3988FF]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F05268]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-xs font-medium text-[#9298AC]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                    }}
                    placeholder="••••••••••••"
                    className={`w-full rounded-lg border bg-[#191F30] py-2.5 pl-10 pr-10 text-sm text-white placeholder-[#9298AC]/60 focus:outline-none ${
                      errors.password ? 'border-[#F05268]' : 'border-white/10 focus:border-[#3988FF]'
                    }`}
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
                {errors.password && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F05268]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-[#9298AC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-[#191F30] accent-[#5538DB]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-medium text-[#3988FF] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5538DB] to-[#3988FF] py-3 text-sm font-semibold text-white shadow-lg shadow-[#5538DB]/25 transition-opacity hover:opacity-95 disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  `Sign In as ${selectedRole}`
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-[11px] text-[#9298AC]">
              Future FastAPI JWT authentication &amp; PostgreSQL RBAC ready via{' '}
              <code className="font-mono text-white/80">src/services/api.js</code>
            </p>
          </div>
        </motion.div>
      </div>

      <ForgotPasswordModal isOpen={forgotOpen} onClose={() => setForgotOpen(false)} />
    </div>
  );
}
