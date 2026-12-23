import logoImg from '../../assets/cyber-razor-logo.jpg';

export default function BrandLogo({ compact = false, showSubtitle = false, className = '' }) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#3988FF]/25 bg-[#08090F] shadow-sm shadow-[#5538DB]/20">
        <img
          src={logoImg}
          alt="Cyber Razor 2.0 Logo"
          className="h-9 w-9 object-contain mix-blend-lighten"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold tracking-wider text-white">CYBER RAZOR</span>
            <span className="rounded bg-[#5538DB]/25 px-1.5 py-0.5 text-[10px] font-semibold text-[#3988FF] border border-[#3988FF]/30">
              2.0
            </span>
          </div>
          {showSubtitle && (
            <span className="text-[10px] font-medium tracking-wide text-[#9298AC]">
              SOC &amp; Agentic Forensics
            </span>
          )}
        </div>
      )}
    </div>
  );
}
