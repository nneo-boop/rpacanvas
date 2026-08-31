import { CheckCircleIcon, FileIcon, TrendUpIcon } from "./icons";

const STATS = [
  {
    label: "Assignments Left",
    value: "12",
    icon: FileIcon,
    iconBg: "bg-blue-50",
    iconColor: "text-[#2563eb]",
    valueColor: "text-slate-900",
  },
  {
    label: "Daily Goals Met",
    value: "4 of 7",
    icon: CheckCircleIcon,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    valueColor: "text-emerald-600",
  },
  {
    label: "Weekly Progress",
    value: "72%",
    icon: TrendUpIcon,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    valueColor: "text-emerald-600",
  },
] as const;

export function ClassesSummary() {
  return (
    <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="flex items-center gap-4 px-6 py-5">
            <span className={`grid size-10 shrink-0 place-items-center rounded-full ${stat.iconBg} ${stat.iconColor}`}>
              <Icon className="size-5" />
            </span>
            <div>
              <p className={`text-xl font-bold leading-tight ${stat.valueColor}`}>{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
