import { ClassCourseCard } from "@/components/portal/ClassCourseCard";
import { ClassesSummary } from "@/components/portal/ClassesSummary";
import { PortalHeader } from "@/components/portal/PortalHeader";
import { CLASSES } from "@/components/portal/classesData";

export default function MyClassesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PortalHeader
        studentInitials="LC"
        studentName="Lily C."
        subtitle="Monitor coursework and daily learning goals."
        title="My Classes"
      />

      <ClassesSummary />

      {CLASSES.map((course) => (
        <ClassCourseCard course={course} key={course.id} />
      ))}
    </div>
  );
}
