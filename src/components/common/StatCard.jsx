import { motion } from 'framer-motion';

const ACCENT_MAP = {
  blue: 'from-[#3988FF]/20 to-transparent border-[#3988FF]/25 text-[#3988FF]',
  purple: 'from-[#5538DB]/25 to-transparent border-[#5538DB]/30 text-[#8F7BFF]',
  success: 'from-[#21C995]/20 to-transparent border-[#21C995]/25 text-[#21C995]',
  warning: 'from-[#F5B942]/20 to-transparent border-[#F5B942]/25 text-[#F5B942]',
  critical: 'from-[#F05268]/20 to-transparent border-[#F05268]/25 text-[#F05268]',
};

export default function StatCard({ label, value, delta, subtitle, icon: Icon, accent = 'blue' }) {
  const style = ACCENT_MAP[accent] || ACCENT_MAP.blue;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="relative overflow-hidden rounded-xl border border-white/8 bg-[#191F30] p-4 shadow-lg shadow-black/20 hover:border-[#3988FF]/35 transition-colors"
    >
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style}`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#9298AC]">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-[#111522] ${style}`}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <span className="text-[#9298AC] truncate">{subtitle}</span>
        {delta && (
          <span className="shrink-0 rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] font-medium text-white/90">
            {delta}
          </span>
        )}
      </div>
    </motion.div>
  );
}
