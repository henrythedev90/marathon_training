"use client";

import { useState } from "react";
import { DAYS, maxMiles, type Week } from "@/data/weeks";
import { badgeClasses, badgeLabel, barColorClass } from "@/lib/plan-utils";
import { DayCell } from "@/components/DayCell";

type WeekCardProps = {
  week: Week;
  index: number;
  defaultOpen?: boolean;
};

export function WeekCard({ week, index, defaultOpen = false }: WeekCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const pct = maxMiles > 0 ? Math.round((week.miles / maxMiles) * 100) : 0;

  const cardBorder =
    week.label === "W15"
      ? "border-l-[3px] border-l-pace-gold"
      : week.taper
        ? "border-l-[3px] border-l-tempo-red"
        : week.recovery
          ? "border-l-[3px] border-l-rest-muted"
          : "";

  return (
    <div
      className={`mb-2.5 overflow-hidden rounded-lg border border-border bg-slate transition-colors hover:border-white/14 ${cardBorder}`}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
        className={`grid cursor-pointer select-none grid-cols-[80px_1fr_auto] items-center gap-4 px-[18px] py-3.5 ${
          open ? "border-b border-border" : ""
        }`}
      >
        <div className="font-barlow text-[32px] font-extrabold leading-none text-text-dim">
          {week.label}
          <span className="block text-xs font-normal tracking-[0.06em] text-text-dim/60">
            WEEK {index + 1}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="text-[11px] text-text-dim">{week.dates}</div>
          <div>
            <div className="font-barlow text-[22px] font-bold text-text-main">
              {week.miles}
              <span className="ml-0.5 text-[11px] font-normal text-text-dim">
                mi
              </span>
            </div>
            <div className="mt-1 h-[3px] max-w-40 overflow-hidden rounded-sm bg-white/[0.06]">
              <div
                className={`h-full rounded-sm ${barColorClass(week)}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="text-[11px] italic text-text-dim">{week.focus}</div>
          {week.badges && week.badges.length > 0 && (
            <div className="flex flex-wrap gap-[5px]">
              {week.badges.map((b) => {
                const badge = badgeLabel(b);
                if (!badge) return null;
                return (
                  <span
                    key={b}
                    className={`rounded-[3px] px-[7px] py-0.5 text-[9px] font-semibold uppercase tracking-[0.07em] ${badgeClasses[b]}`}
                  >
                    {badge.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div
          className={`text-lg leading-none text-text-dim transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          ⌄
        </div>
      </div>

      <div
        className={`border-t border-border ${
          open ? "grid grid-cols-7 max-[700px]:grid-cols-4" : "hidden"
        } max-[700px]:[&>*:nth-child(n+5)]:border-t max-[700px]:[&>*:nth-child(n+5)]:border-border`}
      >
        {week.days.map((day, di) => (
          <DayCell key={di} day={day} dayName={DAYS[di]} />
        ))}
      </div>
    </div>
  );
}
