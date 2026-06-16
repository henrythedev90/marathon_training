export type RunType =
  | "easy"
  | "tempo"
  | "intervals"
  | "long"
  | "rest"
  | "race"
  | "hills"
  | "cutdown"
  | "mp";

export type Day = { type: RunType; dist: number; note: string };

export type Week = {
  phase?: string | null;
  phaseDesc?: string;
  label: string;
  dates: string;
  miles: number;
  focus: string;
  badges?: ("hills" | "track" | "mp" | "cutdown")[];
  taper?: boolean;
  recovery?: boolean;
  days: Day[];
};

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const weeks: Week[] = [
  /* paste your array */
];
export const maxMiles = Math.max(...weeks.map((w) => w.miles));
