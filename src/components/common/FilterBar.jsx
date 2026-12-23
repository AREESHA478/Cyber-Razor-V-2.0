import { Search } from 'lucide-react';

export default function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  rightContent,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 rounded-xl border border-white/8 bg-[#191F30] p-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-2.5">
        <div className="relative w-full sm:w-auto sm:min-w-[220px] flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-white/10 bg-[#111522] py-2 pl-9 pr-3 text-sm text-white placeholder-[#9298AC] focus:border-[#3988FF] focus:outline-none"
          />
        </div>
        {filters.map((f) => (
          <select
            key={f.label}
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
            aria-label={f.label}
            className="w-full sm:w-auto rounded-lg border border-white/10 bg-[#111522] px-3 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
          >
            <option value="All">{f.label}: All</option>
            {f.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ))}
      </div>
      {rightContent && <div className="flex items-center gap-2">{rightContent}</div>}
    </div>
  );
}
