import { CalendarCheckIcon, CheckCircleIcon, ClockIcon, TargetIcon } from "./icons";

const STATS = [
  {
    label: "Weekly Goal",
    value: "20",
    unit: "Steps",
    icon: TargetIcon,
    iconBg: "bg-blue-50",
    iconColor: "text-[#2563eb]",
    valueColor: "text-[#2563eb]",
  },
  {
    label: "Completed",
    value: "9",
    unit: "Steps",
    icon: CheckCircleIcon,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    valueColor: "text-emerald-600",
  },
  {
    label: "Remaining",
    value: "11",
    unit: "Steps",
    icon: ClockIcon,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    valueColor: "text-orange-500",
  },
  {
    label: "Attendance",
    value: "2 of 5",
    unit: "Days",
    icon: CalendarCheckIcon,
    iconBg: "bg-blue-50",
    iconColor: "text-[#2563eb]",
    valueColor: "text-[#2563eb]",
  },
] as const;

export function SummaryStats() {
  return (
    <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="flex items-center gap-4 px-6 py-5">
            <span className={`grid size-12 shrink-0 place-items-center rounded-full ${stat.iconBg} ${stat.iconColor}`}>
              <Icon className="size-6" />
            </span>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-[22px] font-bold leading-tight text-slate-900">
                <span className={stat.valueColor}>{stat.value}</span> <span className="text-base font-semibold text-slate-700">{stat.unit}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
