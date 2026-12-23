import { useState } from 'react';
import { Save, CheckCircle2, Shield, Bell, User, Server } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';

export default function SettingsPage() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({
    emailEscalation: true,
    pushAlerts: true,
    criticalOnly: false,
    localLlmOnly: true,
    requireApprovalForPlaybooks: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title="Platform & Account Settings"
        subtitle="Manage profile preferences, notification channels, security guardrails, and architecture details."
      />

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Profile Settings */}
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <User className="h-4 w-4 text-[#3988FF]" />
              Profile &amp; Account Preferences
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs">
              <div>
                <label className="mb-1 block text-[#9298AC]">Display Name</label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full rounded-lg border border-white/10 bg-[#111522] px-3 py-2 text-white focus:border-[#3988FF] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[#9298AC]">Email Address</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full rounded-lg border border-white/10 bg-[#111522] px-3 py-2 text-white focus:border-[#3988FF] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <Bell className="h-4 w-4 text-[#3988FF]" />
              Notification &amp; Escalation Preferences
            </h2>
            <div className="mt-4 space-y-3 text-xs">
              {[
                { key: 'emailEscalation', label: 'SMTP Email Escalation for Critical Incidents' },
                { key: 'pushAlerts', label: 'Flutter Mobile Push Notifications (FCM)' },
                { key: 'criticalOnly', label: 'Restrict Mobile Push to Critical Severity Only' },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between rounded-lg bg-[#111522] px-4 py-3 cursor-pointer">
                  <span className="text-white/90">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={prefs[item.key]}
                    onChange={(e) => setPrefs({ ...prefs, [item.key]: e.target.checked })}
                    className="h-4 w-4 accent-[#5538DB]"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Security Settings */}
          <div className="rounded-xl border border-white/8 bg-[#191F30] p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <Shield className="h-4 w-4 text-[#21C995]" />
              AI &amp; Forensic Security Guardrails
            </h2>
            <div className="mt-4 space-y-3 text-xs">
              <label className="flex items-center justify-between rounded-lg bg-[#111522] px-4 py-3 cursor-pointer">
                <span className="text-white/90">Enforce Local Ollama LLM for Sensitive Evidence</span>
                <input
                  type="checkbox"
                  checked={prefs.localLlmOnly}
                  onChange={(e) => setPrefs({ ...prefs, localLlmOnly: e.target.checked })}
                  className="h-4 w-4 accent-[#21C995]"
                />
              </label>
              <label className="flex items-center justify-between rounded-lg bg-[#111522] px-4 py-3 cursor-pointer">
                <span className="text-white/90">Require Human Approval Before Playbook Execution</span>
                <input
                  type="checkbox"
                  checked={prefs.requireApprovalForPlaybooks}
                  onChange={(e) =>
                    setPrefs({ ...prefs, requireApprovalForPlaybooks: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#21C995]"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#21C995]">
                <CheckCircle2 className="h-4 w-4" />
                Demo preferences saved locally.
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6649EC]"
            >
              <Save className="h-4 w-4" />
              Save Preferences
            </button>
          </div>
        </div>

        {/* Platform Information */}
        <div className="rounded-xl border border-white/8 bg-[#191F30] p-5 lg:col-span-5 h-fit">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Server className="h-4 w-4 text-[#3988FF]" />
            Cyber Razor 2.0 Platform Information
          </h2>
          <div className="mt-4 space-y-2.5 text-xs">
            {[
              { k: 'Version', v: '2.0.0 (Frontend Prototype)' },
              { k: 'Target Backend', v: 'Python + FastAPI (REST)' },
              { k: 'Target Database', v: 'PostgreSQL + Read-Only Vault' },
              { k: 'Mobile Companion', v: 'Flutter (Dart) • Android' },
              { k: 'Agent Framework', v: 'LangGraph + Ollama (Llama/Qwen)' },
              { k: 'Forensic Tools', v: 'Hayabusa, Chainsaw, Volatility 3, Plaso, YARA' },
              { k: 'Institution', v: 'Jinnah University for Women (SE 24 A & B)' },
            ].map((row) => (
              <div
                key={row.k}
                className="flex justify-between gap-2 rounded-lg bg-[#111522] px-3.5 py-2.5"
              >
                <span className="text-[#9298AC]">{row.k}</span>
                <span className="font-mono text-right text-white">{row.v}</span>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
