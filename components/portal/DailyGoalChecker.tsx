import { CheckCircleIcon, DashIcon } from "./icons";
import type { DailyGoal } from "./classesData";

function DailyGoalCell({ goal }: { goal: DailyGoal }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1">
      <div className="flex w-full flex-col items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-3">
        <p className="text-[11px] font-bold tracking-wide text-slate-500">{goal.day}</p>
        {goal.status === "met" ? (
          <CheckCircleIcon className="size-5 text-emerald-600" />
        ) : goal.status === "left" ? (
          <p className="text-lg font-bold leading-none text-orange-500">{goal.leftCount}</p>
        ) : (
          <DashIcon className="size-4 text-slate-300" />
        )}
        <p
          className={`text-[11px] font-medium ${
            goal.status === "met" ? "text-emerald-600" : goal.status === "left" ? "text-orange-500" : "text-slate-400"
          }`}
        >
          {goal.status === "met" ? "Goal Met" : goal.status === "left" ? "Left" : "No Activity"}
        </p>
      </div>
      <span className="text-xs font-semibold text-[#2563eb]">{goal.isToday ? "Today" : " "}</span>
    </div>
  );
}

export function DailyGoalChecker({ assignmentsLeft, goals }: { assignmentsLeft: number; goals: DailyGoal[] }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-bold tracking-wider text-slate-600">DAILY GOAL CHECKER</p>
        <p className="text-sm text-slate-500">
          Assignments Left: <span className="font-semibold text-slate-800">{assignmentsLeft}</span>
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="flex min-w-[560px] gap-2">
          {goals.map((goal) => (
            <DailyGoalCell key={goal.day} goal={goal} />
          ))}
        </div>
      </div>
    </div>
  );
}
