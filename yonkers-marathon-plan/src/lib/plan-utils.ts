import type { Week } from "@/data/weeks";

export function typeLabel(t: string): string {
  const map: Record<string, string> = {
    easy: "Easy",
    tempo: "Tempo",
    intervals: "Intervals",
    long: "Long Run",
    rest: "Rest",
    race: "Race",
    hills: "Hills",
    cutdown: "Cutdown",
    mp: "MP Run",
  };
  return map[t] ?? t;
}

export function badgeLabel(
  b: string,
): { className: string; label: string } | null {
  const map: Record<string, { className: string; label: string }> = {
    hills: { className: "badge-hill", label: "Hills" },
    track: { className: "badge-track", label: "Track" },
    mp: { className: "badge-mp", label: "MP Work" },
    cutdown: { className: "badge-cutdown", label: "Cutdown" },
  };
  return map[b] ?? null;
}

export function barColor(week: Week): string {
  if (week.label === "W15") return "var(--pace-gold)";
  if (week.taper) return "var(--tempo-red)";
  if (week.recovery) return "var(--rest-muted)";
  return "var(--easy-blue)";
}

export const runTypeClasses: Record<string, string> = {
  easy: "bg-easy-blue/15 text-easy-blue",
  tempo: "bg-tempo-red/15 text-tempo-red",
  long: "bg-long-green/15 text-long-green",
  rest: "bg-rest-muted/20 text-rest-muted",
  race: "bg-pace-gold/15 text-pace-gold",
  intervals: "bg-tempo-red/20 text-interval",
  hills: "bg-hill-purple/15 text-hill-purple",
  cutdown: "bg-long-green/20 text-cutdown",
  mp: "bg-pace-gold/[0.12] text-mp",
};

export const badgeClasses: Record<string, string> = {
  hills: "bg-hill-purple/15 text-hill-purple",
  track: "bg-tempo-red/15 text-tempo-red",
  mp: "bg-pace-gold/15 text-pace-gold",
  cutdown: "bg-long-green/15 text-long-green",
};

export function barColorClass(week: Week): string {
  if (week.label === "W15") return "bg-pace-gold";
  if (week.taper) return "bg-tempo-red";
  if (week.recovery) return "bg-rest-muted";
  return "bg-easy-blue";
}
