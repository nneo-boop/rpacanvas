const LEGEND = [
  { label: "Full", description: "Logged in and met goal", icon: "check", color: "text-emerald-600" },
  { label: "Partial", description: "Logged in but goal incomplete", icon: "half", color: "text-orange-500" },
  { label: "Absent", description: "No login Monday–Friday", icon: "x", color: "text-red-500" },
] as const;

function LegendIcon({ icon, className }: { icon: (typeof LEGEND)[number]["icon"]; className: string }) {
  if (icon === "check") {
    return (
      <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="m8 12.3 2.6 2.6 5.4-5.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    );
  }
  if (icon === "half") {
    return (
      <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" opacity="0.9" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9 9 6 6m0-6-6 6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export function AttendanceLegend() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
      {LEGEND.map((item) => (
        <div key={item.label} className="flex items-start gap-3">
          <LegendIcon className={`size-5 shrink-0 ${item.color}`} icon={item.icon} />
          <p className="text-sm leading-6 text-slate-600">
            <span className="font-semibold text-slate-800">{item.label}:</span> {item.description}
          </p>
        </div>
      ))}
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 rounded bg-[#2563eb] px-1.5 py-0.5 text-[10px] font-bold text-white">OPTIONAL</span>
        <p className="text-sm leading-6 text-slate-600">Weekend work counts, but no attendance penalty</p>
      </div>
    </div>
  );
}
