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
  // ─── PHASE 1: BASE (Weeks 1–4) ───
  {
    phase: "Phase 1 — Base Building",
    phaseDesc: "Build weekly volume · establish the aerobic engine",
    label: "W1",
    dates: "Jun 16–22",
    miles: 35,
    focus: "Transition into structured training",
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest or walk" },
      { type: "easy", dist: 6, note: "Easy pace, 9:30–10:00/mi" },
      {
        type: "hills",
        dist: 6,
        note: "1mi warm + 8×90s hill repeats (jog down) + 1mi cool",
      },
      { type: "easy", dist: 6, note: "Recovery easy, very relaxed" },
      { type: "rest", dist: 0, note: "Rest or light cross-train" },
      { type: "easy", dist: 7, note: "Easy medium-long, 9:30/mi" },
      { type: "long", dist: 10, note: "Easy long run, 9:45–10:15/mi" },
    ],
  },
  {
    phase: null,
    label: "W2",
    dates: "Jun 23–29",
    miles: 38,
    focus: "Hill strength + aerobic volume",
    badges: ["hills"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 7, note: "Easy" },
      {
        type: "hills",
        dist: 7,
        note: "1mi warm + 10×90s hill repeats + 1mi cool",
      },
      { type: "easy", dist: 6, note: "Recovery easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 6, note: "Easy" },
      { type: "long", dist: 12, note: "Easy long, practice taking gels" },
    ],
  },
  {
    phase: null,
    label: "W3",
    dates: "Jun 30–Jul 6",
    miles: 42,
    focus: "First track session + hill strength",
    badges: ["track", "hills"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 7, note: "Easy" },
      {
        type: "hills",
        dist: 8,
        note: "1mi warm + 12×90s hill repeats + 1mi cool",
      },
      { type: "easy", dist: 7, note: "Recovery easy" },
      { type: "rest", dist: 0, note: "Rest" },
      {
        type: "intervals",
        dist: 6,
        note: "Track: 1mi warm + 4×1mi@7:45 (90s rest) + 1mi cool",
      },
      { type: "long", dist: 14, note: "Easy long, 9:30–10:00/mi" },
    ],
  },
  {
    phase: null,
    label: "W4",
    dates: "Jul 7–13",
    miles: 30,
    focus: "Recovery week ↓",
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 5, note: "Easy" },
      { type: "easy", dist: 6, note: "Easy + 6×20s strides at end" },
      { type: "easy", dist: 5, note: "Recovery" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 5, note: "Easy" },
      { type: "long", dist: 9, note: "Easy recovery long" },
    ],
  },
  // ─── PHASE 2: BUILD 1 (Weeks 5–8) ───
  {
    phase: "Phase 2 — Build I",
    phaseDesc: "Tempo runs · track work · long runs to 18 mi",
    label: "W5",
    dates: "Jul 14–20",
    miles: 44,
    focus: "Tempo + hills combo week",
    badges: ["hills", "track"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 7, note: "Easy" },
      {
        type: "hills",
        dist: 8,
        note: "1mi warm + 10×2min hill repeats + 1mi cool",
      },
      { type: "easy", dist: 7, note: "Recovery easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "tempo", dist: 7, note: "2mi warm + 4mi@8:10/mi + 1mi cool" },
      { type: "long", dist: 15, note: "Easy long, 9:30/mi" },
    ],
  },
  {
    phase: null,
    label: "W6",
    dates: "Jul 21–27",
    miles: 47,
    focus: "Track — 1mi repeats",
    badges: ["track"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy" },
      {
        type: "intervals",
        dist: 9,
        note: "Track: 1mi warm + 6×1mi@7:45 (90s jog rest) + 1mi cool",
      },
      { type: "easy", dist: 7, note: "Recovery easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 7, note: "Easy" },
      { type: "long", dist: 16, note: "Easy, last 3mi @ 8:15/mi" },
    ],
  },
  {
    phase: null,
    label: "W7",
    dates: "Jul 28–Aug 3",
    miles: 50,
    focus: "Peak build + tempo",
    badges: ["track", "mp"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy" },
      {
        type: "intervals",
        dist: 9,
        note: "Track: 1mi warm + 3×2mi@7:50/mi (2min rest) + 1mi cool",
      },
      { type: "easy", dist: 8, note: "Easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "tempo", dist: 7, note: "2mi warm + 4mi@8:05/mi + 1mi cool" },
      {
        type: "long",
        dist: 18,
        note: "Easy, miles 15–18 @ marathon pace 8:01",
      },
    ],
  },
  {
    phase: null,
    label: "W8",
    dates: "Aug 4–10",
    miles: 32,
    focus: "Recovery week ↓",
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 6, note: "Easy" },
      { type: "easy", dist: 6, note: "Easy + 6×20s strides" },
      { type: "easy", dist: 5, note: "Recovery" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 5, note: "Easy" },
      { type: "long", dist: 10, note: "Easy recovery long" },
    ],
  },
  // ─── PHASE 3: BUILD 2 (Weeks 9–12) ───
  {
    phase: "Phase 3 — Build II",
    phaseDesc: "Peak mileage · 20 & 22 mile long runs · race-specific work",
    label: "W9",
    dates: "Aug 11–17",
    miles: 52,
    focus: "Big week — cutdown long run",
    badges: ["track", "mp", "cutdown"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy" },
      {
        type: "intervals",
        dist: 10,
        note: "Track: 1mi warm + 8×800m@7:30/mi pace (90s rest) + 1mi cool",
      },
      { type: "easy", dist: 8, note: "Easy" },
      { type: "rest", dist: 0, note: "Rest" },
      {
        type: "tempo",
        dist: 7,
        note: "2mi warm + 4mi@8:01 (race pace) + 1mi cool",
      },
      {
        type: "long",
        dist: 19,
        note: "Miles 1–14 easy, miles 15–19 @ 8:10/mi",
      },
    ],
  },
  {
    phase: null,
    label: "W10",
    dates: "Aug 18–24",
    miles: 55,
    focus: "20-miler week",
    badges: ["track", "mp"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy" },
      {
        type: "intervals",
        dist: 10,
        note: "Track: 1mi warm + 6×1mi@7:45 (90s rest) + 1mi cool",
      },
      { type: "easy", dist: 8, note: "Easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 9, note: "Easy medium-long" },
      {
        type: "long",
        dist: 20,
        note: "Easy, miles 17–20 @ 8:05/mi · practice full race nutrition",
      },
    ],
  },
  {
    phase: null,
    label: "W11",
    dates: "Aug 25–31",
    miles: 54,
    focus: "22-miler — peak long run",
    badges: ["mp"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy" },
      { type: "tempo", dist: 9, note: "2mi warm + 5mi@8:05/mi + 2mi cool" },
      { type: "easy", dist: 7, note: "Easy recovery" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 8, note: "Easy shakeout" },
      {
        type: "long",
        dist: 22,
        note: "Longest run · easy · miles 19–22 @ 8:15/mi · race nutrition required",
      },
    ],
  },
  {
    phase: null,
    label: "W12",
    dates: "Sep 1–7",
    miles: 36,
    focus: "Recovery week ↓",
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 6, note: "Easy" },
      { type: "easy", dist: 7, note: "Easy + 6×20s strides" },
      { type: "easy", dist: 6, note: "Recovery" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 5, note: "Easy" },
      { type: "long", dist: 12, note: "Easy recovery long" },
    ],
  },
  // ─── PHASE 4: TAPER (Weeks 13–15) ───
  {
    phase: "Phase 4 — Taper",
    phaseDesc: "Sharpen & freshen · trust the training",
    label: "W13",
    dates: "Sep 8–14",
    miles: 42,
    focus: "Final quality track session",
    taper: true,
    badges: ["track", "mp"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 7, note: "Easy" },
      {
        type: "intervals",
        dist: 9,
        note: "Track: 1mi warm + 4×1mi@7:45 (90s rest) + 1mi cool",
      },
      { type: "easy", dist: 7, note: "Easy" },
      { type: "rest", dist: 0, note: "Rest" },
      {
        type: "tempo",
        dist: 7,
        note: "2mi warm + 3mi@8:01 (race pace) + 2mi cool",
      },
      { type: "long", dist: 14, note: "Final long run — easy, feel strong" },
    ],
  },
  {
    phase: null,
    label: "W14",
    dates: "Sep 15–21",
    miles: 28,
    focus: "Volume drops — stay sharp",
    taper: true,
    badges: ["mp"],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 6, note: "Easy" },
      { type: "tempo", dist: 7, note: "2mi warm + 3mi@8:01 + 2mi cool" },
      { type: "easy", dist: 5, note: "Easy" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 4, note: "Easy + 4×20s strides" },
      { type: "long", dist: 6, note: "Easy shakeout long, feel fresh" },
    ],
  },
  {
    phase: null,
    label: "W15",
    dates: "Sep 22–28",
    miles: 16,
    focus: "Race week — protect the legs",
    taper: true,
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest" },
      { type: "easy", dist: 4, note: "Easy, 9:30/mi" },
      { type: "easy", dist: 3, note: "Easy + 4×20s strides" },
      { type: "easy", dist: 3, note: "Easy shakeout" },
      { type: "rest", dist: 0, note: "Full rest — feet up" },
      {
        type: "easy",
        dist: 2,
        note: "2mi easy shakeout + 4×strides · lay out race gear",
      },
      {
        type: "race",
        dist: 26.2,
        note: "🏁 Yonkers Marathon · Goal: 3:29:59 · Go get it",
      },
    ],
  },
  // ─── PHASE 5: RECOVERY (Week 16) ───
  {
    phase: "Phase 5 — Recovery",
    phaseDesc: "Honor the work · rebuild",
    label: "W16",
    dates: "Sep 29–Oct 5",
    miles: 0,
    focus: "Full recovery — no running",
    recovery: true,
    badges: [],
    days: [
      { type: "rest", dist: 0, note: "Rest — celebrate!" },
      { type: "rest", dist: 0, note: "Walk only if desired" },
      { type: "rest", dist: 0, note: "Gentle stretch / foam roll" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "rest", dist: 0, note: "Rest" },
      { type: "rest", dist: 0, note: "Short easy walk" },
      { type: "rest", dist: 0, note: "Rest" },
    ],
  },
];
export const maxMiles = Math.max(...weeks.map((w) => w.miles));
