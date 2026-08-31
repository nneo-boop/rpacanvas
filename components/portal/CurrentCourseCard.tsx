import { MicroscopeIcon } from "./icons";

export function CurrentCourseCard({
  subject,
  gradeLabel,
  progressPercent,
}: {
  subject: string;
  gradeLabel: string;
  progressPercent: number;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#2563eb]">
          <MicroscopeIcon className="size-8" />
        </span>
        <div>
          <p className="text-lg font-bold text-slate-900">{subject}</p>
          <p className="text-sm text-slate-500">{gradeLabel}</p>
        </div>
      </div>

      <div className="flex flex-1 items-center gap-6 sm:justify-end">
        <div className="w-full max-w-[260px]">
          <p className="mb-1.5 text-right text-lg font-bold text-slate-900">{progressPercent}%</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
        <button className="shrink-0 rounded-lg bg-[#0b1c3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132a54]" type="button">
          Continue
        </button>
      </div>
    </div>
  );
}
