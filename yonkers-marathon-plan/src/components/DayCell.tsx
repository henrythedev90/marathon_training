import type { Day } from "../../src/data/weeks";
import { runTypeClasses, typeLabel } from "../../src/lib/plan-utils";
type DayCellProps = {
  day: Day;
  dayName: string;
};

export function DayCell({ day, dayName }: DayCellProps) {
  return (
    <div
      className={`min-h-[110px] border-r border-border px-3 py-3.5 last:border-r-0 ${
        day.type === "rest" ? "opacity-50" : ""
      }`}
    >
      <div className="mb-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-text-dim">
        {dayName}
      </div>
      <div
        className={`mb-1.5 inline-block rounded-[3px] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] ${
          runTypeClasses[day.type] ?? ""
        }`}
      >
        {typeLabel(day.type)}
      </div>
      {day.dist > 0 ? (
        <div className="font-barlow text-[22px] font-bold leading-none text-text-main">
          {day.dist}
          <span className="text-xs font-normal text-text-dim"> mi</span>
        </div>
      ) : (
        <div className="font-barlow text-sm text-rest-muted">—</div>
      )}
      <div className="mt-1 text-[10px] leading-snug text-text-dim">
        {day.note}
      </div>
    </div>
  );
}
