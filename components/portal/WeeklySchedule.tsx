type AttendanceStatus = "full" | "partial" | "pending" | "upcoming" | "optional";

type DayPlan = {
  day: string;
  optional?: boolean;
  isToday?: boolean;
  stepsCompleted: number;
  stepsTotal: number | null;
  stepsNote: string;
  attendance: AttendanceStatus;
  attendanceLabel: string;
  attendanceDetail?: string;
};

const WEEK: DayPlan[] = [
  { day: "SUN", optional: true, stepsCompleted: 2, stepsTotal: 2, stepsNote: "Advancement", attendance: "optional", attendanceLabel: "Not Required", attendanceDetail: "(Optional Day)" },
  { day: "MON", stepsCompleted: 4, stepsTotal: 4, stepsNote: "Goal Met", attendance: "full", attendanceLabel: "Full" },
  { day: "TUE", stepsCompleted: 3, stepsTotal: 4, stepsNote: "1 Left", attendance: "partial", attendanceLabel: "Partial" },
  { day: "WED", isToday: true, stepsCompleted: 0, stepsTotal: 4, stepsNote: "4 Left", attendance: "pending", attendanceLabel: "Pending" },
  { day: "THU", stepsCompleted: 0, stepsTotal: 4, stepsNote: "4 Left", attendance: "upcoming", attendanceLabel: "Upcoming" },
  { day: "FRI", stepsCompleted: 0, stepsTotal: 3, stepsNote: "3 Left", attendance: "upcoming", attendanceLabel: "Upcoming" },
  { day: "SAT", optional: true, stepsCompleted: 0, stepsTotal: null, stepsNote: "Catch-Up", attendance: "optional", attendanceLabel: "Not Required", attendanceDetail: "(Optional Day)" },
];

function StatusIcon({ status, className = "size-5" }: { status: AttendanceStatus; className?: string }) {
  if (status === "full") {
    return (
      <svg aria-hidden="true" className={`${className} text-emerald-600`} fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" fill="currentColor" />
        <path d="m8 12.3 2.6 2.6 5.4-5.8" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </svg>
    );
  }
  if (status === "partial") {
    return (
      <svg aria-hidden="true" className={`${className} text-orange-500`} fill="none" viewBox="0 0 24 24">
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (status === "optional") {
    return (
      <svg aria-hidden="true" className={`${className} text-emerald-700`} fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }
  if (status === "pending") {
    return (
      <svg aria-hidden="true" className={`${className} text-slate-400`} fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7.5V12l3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className={`${className} text-slate-400`} fill="none" viewBox="0 0 24 24">
      <rect height="15" rx="2" stroke="currentColor" strokeWidth="1.8" width="15" x="4.5" y="5.5" />
      <path d="M4.5 9.5h15M8.5 3.5v3M15.5 3.5v3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function statusTextColor(status: AttendanceStatus) {
  if (status === "full") return "text-emerald-600";
  if (status === "partial") return "text-orange-500";
  if (status === "optional") return "text-slate-600";
  if (status === "pending") return "text-slate-900";
  return "text-slate-600";
}

function DayHeaderCell({ day }: { day: DayPlan }) {
  return (
    <div
      className={`flex flex-col items-center gap-0.5 rounded-t-lg px-2 py-3 ${
        day.optional ? "bg-emerald-50/60" : ""
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span className="text-sm font-bold tracking-wide text-slate-800">{day.day}</span>
        {day.isToday ? (
          <span className="rounded bg-[#2563eb] px-1.5 py-0.5 text-[10px] font-bold text-white">TODAY</span>
        ) : null}
      </div>
      {day.optional ? <span className="text-[10px] font-bold tracking-wide text-emerald-700">OPTIONAL</span> : null}
    </div>
  );
}

export function WeeklySchedule() {
  const sunday = WEEK[0];
  const weekdays = WEEK.slice(1, 6);
  const saturday = WEEK[6];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="overflow-x-auto">
        <div className="grid min-w-[900px] grid-cols-[130px_repeat(7,1fr)]">
          {/* Row: attendance days banner */}
          <div />
          <div className="rounded-tl-lg bg-emerald-50/60" />
          <div className="col-span-5 flex items-center justify-center border-b border-slate-100 pb-1.5">
            <span className="text-xs font-bold tracking-wider text-slate-400">ATTENDANCE DAYS</span>
          </div>
          <div className="rounded-tr-lg bg-emerald-50/60" />

          {/* Row: day headers */}
          <div />
          <DayHeaderCell day={sunday} />
          {weekdays.map((day) => (
            <DayHeaderCell key={day.day} day={day} />
          ))}
          <DayHeaderCell day={saturday} />

          {/* Row: steps */}
          <div className="flex flex-col justify-center border-t border-slate-100 py-4 pr-3">
            <p className="text-xs font-bold tracking-wide text-slate-500">STEPS</p>
            <p className="text-[11px] text-slate-400">(toward weekly goal)</p>
          </div>
          {[sunday, ...weekdays, saturday].map((day) => (
            <div
              key={day.day}
              className={`flex flex-col items-center gap-1 border-t border-slate-100 py-4 ${day.optional ? "bg-emerald-50/60" : ""}`}
            >
              <p className={`text-lg font-bold ${statusTextColor(day.attendance)}`}>
                {day.stepsTotal !== null ? (
                  <>
                    {day.stepsCompleted} / {day.stepsTotal} <span className="text-sm font-semibold text-slate-500">Steps</span>
                  </>
                ) : (
                  <>
                    {day.stepsCompleted} <span className="text-sm font-semibold text-slate-500">Steps</span>
                  </>
                )}
              </p>
              <div className="flex items-center gap-1.5">
                <StatusIcon className="size-5" status={day.attendance} />
                <span className={`text-sm font-semibold ${statusTextColor(day.attendance)}`}>{day.stepsNote}</span>
              </div>
            </div>
          ))}

          {/* Row: attendance */}
          <div className="flex flex-col justify-center border-t border-slate-100 py-4 pr-3">
            <p className="text-xs font-bold tracking-wide text-slate-500">ATTENDANCE</p>
            <p className="text-[11px] text-slate-400">(Mon–Fri only)</p>
          </div>
          {[sunday, ...weekdays, saturday].map((day) => (
            <div
              key={day.day}
              className={`flex flex-col items-center gap-1 rounded-b-lg border-t border-slate-100 py-4 ${day.optional ? "bg-emerald-50/60" : ""}`}
            >
              {day.attendance === "full" || day.attendance === "partial" ? (
                <StatusIcon className="size-6" status={day.attendance} />
              ) : null}
              <span className={`text-sm font-semibold ${statusTextColor(day.attendance)}`}>{day.attendanceLabel}</span>
              {day.attendanceDetail ? <span className="text-[11px] text-slate-400">{day.attendanceDetail}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
