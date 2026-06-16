export function Header() {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6 border-b border-border px-10 pt-12 pb-9 max-[700px]:gap-6 max-[700px]:px-4 max-[700px]:pt-7 max-[700px]:pb-5">
      <div>
        <div className="font-barlow mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-pace-gold">
          Yonkers Marathon · Sep 20, 2026 · PR: 3:45
        </div>
        <h1 className="font-barlow text-[clamp(42px,6vw,72px)] font-extrabold leading-[0.92] tracking-[-0.01em] text-text-main">
          16 Weeks to
          <br />
          <span className="text-pace-gold">Sub-3:30</span>
        </h1>
      </div>

      <div className="flex flex-wrap gap-8">
        {[
          { value: "3:29:59", label: "Goal Time" },
          { value: "8:01", label: "Goal Pace/mi" },
          { value: "22 mi", label: "Peak Long Run" },
          { value: "~620", label: "Total Miles" },
        ].map((item) => (
          <div key={item.label} className="text-right max-[700px]:text-left">
            <div className="font-barlow text-[28px] font-bold leading-none text-text-main">
              {item.value}
            </div>
            <div className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-text-dim">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </header>
  );
}
