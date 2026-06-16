import { Header } from "@/components/Header";
import { Legend } from "@/components/Legend";
import { PhaseHeader } from "@/components/PhaseHeader";
import { WeekCard } from "@/components/WeekCard";
import { PaceGuide } from "@/components/PaceGuide";
import { weeks } from "@/data/weeks";

export default function Home() {
  let currentPhase: string | null = null;

  return (
    <>
      <Header />
      <Legend />
      <main>
        {weeks.map((week, i) => {
          const showPhase = week.phase && week.phase !== currentPhase;
          if (showPhase) currentPhase = week.phase!;

          return (
            <div key={week.label}>
              {showPhase && (
                <PhaseHeader title={week.phase!} desc={week.phaseDesc!} />
              )}
              <WeekCard week={week} index={i} defaultOpen={i === 0} />
            </div>
          );
        })}
        <PaceGuide />
      </main>
    </>
  );
}
