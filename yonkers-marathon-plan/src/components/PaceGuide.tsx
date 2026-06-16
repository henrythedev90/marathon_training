const rows = [
  {
    color: "var(--color-easy-blue)",
    type: "Easy / Recovery",
    value: "9:15–10:00",
    desc: "Fully conversational, Zone 2",
  },
  // ... rest of rows
] as const;

export function PaceGuide() {
  return (
    <div className="mt-9 grid grid-cols-[auto_1fr] items-start gap-6 rounded-lg border border-border bg-stripe p-7 max-[700px]:grid-cols-1">
      <div className="font-barlow whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.12em] text-pace-gold [writing-mode:vertical-rl] rotate-180 max-[700px]:[writing-mode:horizontal-tb] max-[700px]:rotate-0">
        Pace Guide
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        {rows.map((row) => (
          <div key={row.type}>
            <div
              className="mb-0.5 text-[10px] uppercase tracking-[0.08em]"
              style={{ color: row.color }}
            >
              {row.type}
            </div>
            <div className="font-barlow text-xl font-bold text-text-main">
              {row.value}
            </div>
            <div className="mt-0.5 text-[10px] text-text-dim">{row.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
