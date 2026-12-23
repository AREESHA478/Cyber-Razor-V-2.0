export default function PageHeader({ title, subtitle, badge = 'Demo Mode • Local Mock Data', actions }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{title}</h1>
          {badge && (
            <span className="inline-flex items-center rounded-full border border-[#3988FF]/30 bg-[#3988FF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#3988FF]">
              {badge}
            </span>
          )}
        </div>
        {subtitle && <p className="mt-1 text-sm text-[#9298AC]">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
