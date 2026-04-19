import { useMemo, useState } from "react";

import { Header } from "./ozone/Header";
import { AtmosphericPanel } from "./ozone/AtmosphericPanel";
import { PredictionPanel } from "./ozone/PredictionPanel";
import { HumanImpactPanel } from "./ozone/HumanImpactPanel";
import { Charts } from "./ozone/Charts";
import { SafetyAndInsights } from "./ozone/SafetyAndInsights";

import {
  applyHumanImpact,
  computeDepletion,
  getRiskLevel,
} from "./ozone/types";

export function OzoneDashboard() {

  const [atmos, setAtmos] = useState({
    temperature: 28,
    uvIndex: 7.5,
    humidity: 55,
    pressure: 1013,
    location: "Equator Region",
  });

  const [human, setHuman] = useState({
    acReduced: 2,
    aerosolsAvoided: 3,
    ecoActions: 4,
  });

  const depletion = useMemo(() => computeDepletion(atmos), [atmos]);

  const { adjusted, pct } = useMemo(
    () => applyHumanImpact(depletion, human),
    [depletion, human]
  );

  const adjustedUv = useMemo(
    () =>
      Math.max(
        0,
        atmos.uvIndex -
          (human.acReduced * 0.05 +
            human.aerosolsAvoided * 0.03 +
            human.ecoActions * 0.04)
      ),
    [atmos.uvIndex, human]
  );

  const risk = useMemo(
    () => getRiskLevel(atmos.uvIndex),
    [atmos.uvIndex]
  );

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${new URL('../assets/bg-ozone.jpg', import.meta.url).href})`,
      }}
    >
      {/* DARK OVERLAY (IMPORTANT for readability) */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      {/* CONTENT */}
      <div className="relative z-10 p-6 space-y-6 max-w-7xl mx-auto">

        <Header />

        {/* TOP GRID */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

          <div className="lg:col-span-3">
            <AtmosphericPanel values={atmos} onChange={setAtmos} />
          </div>

          <div className="lg:col-span-5">
            <PredictionPanel
              depletion={depletion}
              adjusted={adjusted}
              risk={risk}
              uvIndex={atmos.uvIndex}
            />
          </div>

          <div className="lg:col-span-4">
            <HumanImpactPanel
              values={human}
              onChange={setHuman}
              before={depletion}
              after={adjusted}
              improvementPct={pct}
              adjustedUv={adjustedUv}
            />
          </div>

        </div>

        {/* INSIGHTS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
          <SafetyAndInsights
            risk={risk}
            uvIndex={atmos.uvIndex}
            human={human}
            depletion={depletion}
          />
        </div>

        {/* CHARTS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
          <Charts uvIndex={atmos.uvIndex} depletion={depletion} />
        </div>

      </div>
    </div>
  );
}