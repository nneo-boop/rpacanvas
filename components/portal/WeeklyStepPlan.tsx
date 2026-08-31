export function WeeklyStepPlan({
  completedSteps,
  totalSteps,
}: {
  completedSteps: number;
  totalSteps: number;
}) {
  const percent = Math.round((completedSteps / totalSteps) * 100);
  const remaining = totalSteps - completedSteps;

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 lg:flex-row lg:items-start lg:justify-between">
      <div className="flex-1">
        <p className="text-xs font-bold tracking-wider text-slate-400">WEEKLY STEP PLAN</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">
          {completedSteps} of {totalSteps} <span className="text-lg font-semibold text-slate-600">Steps Completed</span>
        </p>

        <div className="mt-4 flex items-center gap-4">
          <div className="h-2.5 w-full max-w-md overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-[#2563eb]" style={{ width: `${percent}%` }} />
          </div>
          <span className="shrink-0 text-lg font-bold text-[#2563eb]">{percent}%</span>
        </div>
        <p className="mt-2 text-sm text-slate-500">{remaining} steps remaining</p>
      </div>

      <div className="flex flex-col gap-2 lg:w-[280px] lg:shrink-0">
        <span className="w-fit rounded-md bg-[#2563eb] px-3 py-1 text-xs font-bold tracking-wide text-white">AUTO-ADJUSTED</span>
        <p className="text-sm leading-6 text-slate-600">
          Weekend work counts toward the weekly goal. Attendance is measured <span className="font-semibold text-slate-700">Monday–Friday</span> only.
        </p>
      </div>
    </div>
  );
}
