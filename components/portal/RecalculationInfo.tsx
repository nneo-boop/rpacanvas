const STEPS = [
  { number: 1, text: "Original plan: 4 steps × 5 weekdays = 20" },
  { number: 2, text: "Sunday completed: 2 steps" },
  { number: 3, text: "Adjusted weekday plan:", detail: "MON 4 • TUE 4 • WED 4 • THU 4 • FRI 3" },
  { number: 4, text: "Remaining after Tuesday:", detail: "WED 4 • THU 4 • FRI 3" },
] as const;

export function RecalculationInfo() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <p className="mb-5 text-sm font-bold tracking-wide text-slate-800">HOW RECALCULATION WORKS</p>

      <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
        {STEPS.map((step) => (
          <div key={step.number} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#2563eb] text-xs font-bold text-white">
              {step.number}
            </span>
            <p className="text-sm leading-6 text-slate-600">
              {step.text}
              {"detail" in step ? (
                <>
                  <br />
                  <span className="font-semibold text-slate-800">{step.detail}</span>
                </>
              ) : null}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
