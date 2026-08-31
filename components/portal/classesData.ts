export type DailyGoalStatus = "met" | "left" | "none";

export type DailyGoal = {
  day: string;
  status: DailyGoalStatus;
  leftCount?: number;
  isToday?: boolean;
};

export type ClassTheme = {
  iconBg: string;
  iconColor: string;
  barColor: string;
};

export type ClassCourse = {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  assignmentsLeft: number;
  icon: "science" | "socialStudies" | "technology" | "math" | "languageArts";
  theme: ClassTheme;
  dailyGoals: DailyGoal[];
};

export const CLASSES: ClassCourse[] = [
  {
    id: "science",
    title: "Science",
    subtitle: "Grade 2 Science",
    progress: 68,
    assignmentsLeft: 3,
    icon: "science",
    theme: { iconBg: "bg-blue-50", iconColor: "text-[#2563eb]", barColor: "bg-[#2563eb]" },
    dailyGoals: [
      { day: "SUN", status: "met" },
      { day: "MON", status: "met" },
      { day: "TUE", status: "met" },
      { day: "WED", status: "left", leftCount: 3, isToday: true },
      { day: "THU", status: "none" },
      { day: "FRI", status: "none" },
      { day: "SAT", status: "none" },
    ],
  },
  {
    id: "social-studies",
    title: "Social Studies",
    subtitle: "Grade 5 Social Studies",
    progress: 42,
    assignmentsLeft: 3,
    icon: "socialStudies",
    theme: { iconBg: "bg-orange-50", iconColor: "text-orange-500", barColor: "bg-red-400" },
    dailyGoals: [
      { day: "SUN", status: "met" },
      { day: "MON", status: "left", leftCount: 1 },
      { day: "TUE", status: "met" },
      { day: "WED", status: "left", leftCount: 2, isToday: true },
      { day: "THU", status: "none" },
      { day: "FRI", status: "none" },
      { day: "SAT", status: "none" },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    subtitle: "STEM 1: Introduction to Coding",
    progress: 75,
    assignmentsLeft: 0,
    icon: "technology",
    theme: { iconBg: "bg-emerald-50", iconColor: "text-emerald-600", barColor: "bg-emerald-600" },
    dailyGoals: [
      { day: "SUN", status: "met" },
      { day: "MON", status: "met" },
      { day: "TUE", status: "met" },
      { day: "WED", status: "met", isToday: true },
      { day: "THU", status: "none" },
      { day: "FRI", status: "none" },
      { day: "SAT", status: "none" },
    ],
  },
  {
    id: "math",
    title: "Math",
    subtitle: "Grade 5 Math",
    progress: 56,
    assignmentsLeft: 3,
    icon: "math",
    theme: { iconBg: "bg-purple-50", iconColor: "text-purple-500", barColor: "bg-purple-500" },
    dailyGoals: [
      { day: "SUN", status: "left", leftCount: 2 },
      { day: "MON", status: "met" },
      { day: "TUE", status: "left", leftCount: 1 },
      { day: "WED", status: "met", isToday: true },
      { day: "THU", status: "none" },
      { day: "FRI", status: "none" },
      { day: "SAT", status: "none" },
    ],
  },
  {
    id: "language-arts",
    title: "Language Arts/Reading",
    subtitle: "Grade 5 Language Arts/Reading",
    progress: 61,
    assignmentsLeft: 3,
    icon: "languageArts",
    theme: { iconBg: "bg-amber-50", iconColor: "text-amber-500", barColor: "bg-amber-500" },
    dailyGoals: [
      { day: "SUN", status: "met" },
      { day: "MON", status: "met" },
      { day: "TUE", status: "left", leftCount: 2 },
      { day: "WED", status: "left", leftCount: 1, isToday: true },
      { day: "THU", status: "none" },
      { day: "FRI", status: "none" },
      { day: "SAT", status: "none" },
    ],
  },
];
