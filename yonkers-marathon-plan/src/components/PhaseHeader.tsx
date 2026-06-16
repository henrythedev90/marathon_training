export function PhaseHeader({
  title,
  desc,
  isFirst,
}: {
  title: string;
  desc: string;
  isFirst?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 mb-3.5 ${isFirst ? "mt-0" : "mt-9"}`}
    >
      <div className="font-barlow whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.14em] text-pace-gold">
        {title}
      </div>
      <div className="h-px flex-1 bg-border" />
      <div className="whitespace-nowrap text-[11px] text-text-dim">{desc}</div>
    </div>
  );
}
