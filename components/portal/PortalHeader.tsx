import { BellIcon } from "./icons";

export function PortalHeader({
  title,
  subtitle,
  studentName,
  studentInitials,
}: {
  title: string;
  subtitle: string;
  studentName: string;
  studentInitials: string;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-slate-900 sm:text-[32px]">{title}</h1>
        <p className="mt-1 text-sm text-slate-500 sm:text-[15px]">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#2563eb] text-sm font-semibold text-white">
            {studentInitials}
          </span>
          <span className="text-[15px] font-medium text-slate-700">{studentName}</span>
        </div>
        <button aria-label="Notifications" className="grid size-9 shrink-0 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700" type="button">
          <BellIcon className="size-5" />
        </button>
      </div>
    </header>
  );
}
