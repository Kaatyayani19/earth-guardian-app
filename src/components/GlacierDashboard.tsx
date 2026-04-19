import { useMemo, useState } from "react";

import { Header } from "./glacier/Header";
import { InputPanel } from "./glacier/InputPanel";
import { PredictionCard } from "./glacier/PredictionCard";
import { ImpactSimulator } from "./glacier/ImpactSimulator";
import { Charts } from "./glacier/Charts";
import { StatusAndInsights } from "./glacier/StatusAndInsights";

export function GlacierDashboard() {

  const [env, setEnv] = useState({
    temperature: 2,
    precipitation: 120,
    elevation: 4200,
    humidity: 55,
    year: 2025,
  });

  const [habits, setHabits] = useState({
    carlessDays: 5,
    electricitySaved: 80,
    treesPlanted: 10,
  });

  const predictMelt = (e: any) => {
    const tempEffect = Math.max(0, e.temperature + 5) * 1.4;
    const precipEffect = -e.precipitation * 0.02;
    const elevEffect = -(e.elevation / 8000) * 12;
    const humidityEffect = -(e.humidity / 100) * 3;
    const yearEffect = (e.year - 2020) * 0.15;
    return Math.max(0, 12 + tempEffect + precipEffect + elevEffect + humidityEffect + yearEffect);
  };

  const baselineMelt = useMemo(() => predictMelt(env), [env]);

  const co2Reduction =
    habits.carlessDays * 4.6 +
    habits.electricitySaved * 0.4 +
    habits.treesPlanted * 21;

  const tempChange = -(co2Reduction / 5000);

  const adjustedEnv = { ...env, temperature: env.temperature + tempChange };

  const newMelt = useMemo(() => predictMelt(adjustedEnv), [adjustedEnv]);

  const improvementPct =
    baselineMelt > 0
      ? Math.max(0, ((baselineMelt - newMelt) / baselineMelt) * 100)
      : 0;

  const riskScore = Math.min(100, (newMelt / 40) * 100);

  const riskLevel =
    riskScore < 33 ? "Low" : riskScore < 66 ? "Medium" : "High";

  const status =
    riskScore < 33 ? "Stable" : riskScore < 66 ? "Warning" : "Critical";

  const insights = [
    "Temperature increase has the highest impact on glacier melting.",
    improvementPct > 5
      ? `Your habit changes reduce melting by ${improvementPct.toFixed(1)}%`
      : "Adjust habits to reduce melting",
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${new URL('../assets/bg-glacier.jpg', import.meta.url).href})`,
      }}
    >
      {/* LIGHT OVERLAY (image clear rahegi) */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* CONTENT */}
      <div className="relative z-10 space-y-6 p-6">

        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          <div className="lg:col-span-3">
            <InputPanel values={env} onChange={setEnv} />
          </div>

          <div className="lg:col-span-5">
            <PredictionCard
              meltRate={newMelt}
              riskLevel={riskLevel}
              riskScore={riskScore}
              delta={newMelt - baselineMelt}
            />
          </div>

          <div className="lg:col-span-4">
            <ImpactSimulator
              values={habits}
              onChange={setHabits}
              baselineMelt={baselineMelt}
              newMelt={newMelt}
              co2Reduction={co2Reduction}
              tempChange={tempChange}
              improvementPct={improvementPct}
            />
          </div>

        </div>

        <StatusAndInsights status={status} insights={insights} />

        <Charts />

      </div>
    </div>
  );
}