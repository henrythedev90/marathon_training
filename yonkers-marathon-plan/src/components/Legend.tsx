const items = [
  { color: "bg-easy-blue", label: "Easy" },
  { color: "bg-tempo-red", label: "Tempo / Intervals" },
  { color: "bg-long-green", label: "Long Run" },
  { color: "bg-hill-purple", label: "Hill Repeats" },
  { color: "bg-rest-muted", label: "Rest / Cross" },
  { color: "bg-pace-gold", label: "Race" },
] as const;

export function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-5 border-b border-border px-10 py-4 max-[700px]:px-4 max-[700px]:py-3">
      <span className="mr-1 text-[10px] uppercase tracking-[0.1em] text-text-dim">
        Key
      </span>
      {items.map(({ color, label }) => (
        <div
          key={label}
          className="flex items-center gap-[7px] text-[11px] text-text-label"
        >
          <div className={`size-[9px] shrink-0 rounded-full ${color}`} />
          {label}
        </div>
      ))}
    </div>
  );
}
