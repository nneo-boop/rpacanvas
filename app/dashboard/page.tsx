import { AttendanceLegend } from "@/components/portal/AttendanceLegend";
import { CurrentCourseCard } from "@/components/portal/CurrentCourseCard";
import { PortalHeader } from "@/components/portal/PortalHeader";
import { RecalculationInfo } from "@/components/portal/RecalculationInfo";
import { SummaryStats } from "@/components/portal/SummaryStats";
import { WeeklySchedule } from "@/components/portal/WeeklySchedule";
import { WeeklyStepPlan } from "@/components/portal/WeeklyStepPlan";

export default function DashboardHomePage() {
  return (
    <div className="flex flex-col gap-6">
      <PortalHeader
        studentInitials="LC"
        studentName="Lily C."
        subtitle="Track weekly steps, daily goals, and attendance."
        title="Home"
      />

      <SummaryStats />

      <CurrentCourseCard gradeLabel="Grade 2 Science" progressPercent={68} subject="Science" />

      <WeeklyStepPlan completedSteps={9} totalSteps={20} />

      <WeeklySchedule />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <RecalculationInfo />
        <AttendanceLegend />
      </div>
    </div>
  );
}
