import { Header } from "../../src/components/Header";
import { Legend } from "../../src/components/Legend";
import { PhaseHeader } from "../../src/components/PhaseHeader";
import { WeekCard } from "../../src/components/WeekCard";
import { PaceGuide } from "../../src/components/PaceGuide";
import { weeks } from "../../src/data/weeks";

export default function Home() {
  let currentPhase: string | null = null;

  return (
    <>
      <Header />
      <Legend />
      <main className="px-10 pt-8 pb-[60px] max-[700px]:px-4 max-[700px]:pt-5 max-[700px]:pb-10">
        {weeks.map((week, i) => (
          <div key={week.label}>
            <WeekCard week={week} index={i} defaultOpen={i === 0} />
          </div>
        ))}
      </main>
      <PaceGuide />
    </>
  );
}
