import { DailyGoalChecker } from "./DailyGoalChecker";
import { CalculatorIcon, GlobeIcon, MicroscopeIcon, MonitorCodeIcon, OpenBookIcon } from "./icons";
import type { ClassCourse } from "./classesData";

const ICONS: Record<ClassCourse["icon"], (props: { className?: string }) => React.ReactElement> = {
  science: MicroscopeIcon,
  socialStudies: GlobeIcon,
  technology: MonitorCodeIcon,
  math: CalculatorIcon,
  languageArts: OpenBookIcon,
};

export function ClassCourseCard({ course }: { course: ClassCourse }) {
  const Icon = ICONS[course.icon];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className={`grid size-14 shrink-0 place-items-center rounded-xl ${course.theme.iconBg} ${course.theme.iconColor}`}>
            <Icon className="size-8" />
          </span>
          <div>
            <p className="text-lg font-bold text-slate-900">{course.title}</p>
            <p className="text-sm text-slate-500">{course.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-1 items-center gap-6 sm:justify-end">
          <div className="w-full max-w-[220px]">
            <p className="mb-1.5 text-right text-lg font-bold text-slate-900">{course.progress}%</p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${course.theme.barColor}`} style={{ width: `${course.progress}%` }} />
            </div>
          </div>
          <button className="shrink-0 rounded-lg bg-[#0b1c3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132a54]" type="button">
            Continue
          </button>
        </div>
      </div>

      <div className="my-5 border-t border-slate-100" />

      <DailyGoalChecker assignmentsLeft={course.assignmentsLeft} goals={course.dailyGoals} />
    </div>
  );
}
