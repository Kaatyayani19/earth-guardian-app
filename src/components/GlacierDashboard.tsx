import { useEffect, useState } from "react";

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

  const [region, setRegion] = useState("ALA");
  const [prediction, setPrediction] = useState<number>(0);
  const [newPrediction, setNewPrediction] = useState<number>(0);

  // =========================
  // API CALLS (WITH DEBUG)
  // =========================
  const fetchPrediction = async () => {
    const res = await fetch("http://localhost:5001/glacier", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        region,
        temperature: env.temperature,
        snow: env.precipitation,
        elevation: env.elevation,
        humidity: env.humidity,
        year: env.year,
      }),
    });

    const data = await res.json();
    console.log("GLACIER RESPONSE:", data);   // 🔥 DEBUG

    setPrediction(data.prediction ?? 0);
  };

  const fetchImpact = async () => {
    const res = await fetch("http://localhost:5001/glacier-impact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        region,
        temperature: env.temperature,
        snow: env.precipitation,
        elevation: env.elevation,
        humidity: env.humidity,
        year: env.year,
        cars: habits.carlessDays,
        trees: habits.treesPlanted,
      }),
    });

    const data = await res.json();
    console.log("IMPACT RESPONSE:", data);   // 🔥 DEBUG

    setNewPrediction(data.new_prediction ?? 0);
  };

  // =========================
  // AUTO UPDATE
  // =========================
  useEffect(() => {
    fetchPrediction();
  }, [env, region]);

  useEffect(() => {
    fetchImpact();
  }, [env, habits, region]);

  // =========================
  // CALCULATIONS
  // =========================
  const baselineMelt = prediction;
  const newMelt = newPrediction || baselineMelt;

  const co2Reduction =
    habits.carlessDays * 4.6 +
    habits.electricitySaved * 0.4 +
    habits.treesPlanted * 21;

  const tempChange = -(co2Reduction / 5000);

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
    <div className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${new URL('../assets/bg-glacier.jpg', import.meta.url).href})`,
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 space-y-6 p-6">

        <Header />

        <div className="flex justify-end">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="px-3 py-2 rounded-lg bg-background border border-border"
          >
            <option value="ALA">ALA</option>
            <option value="ACS">ACS</option>
            <option value="ACN">ACN</option>
          </select>
        </div>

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