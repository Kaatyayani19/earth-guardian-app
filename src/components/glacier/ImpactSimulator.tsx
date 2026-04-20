import { GlassCard } from "./GlassCard";
import { Slider } from "@/components/ui/slider";

export interface HabitInputs {
  carlessDays: number;
  electricitySaved: number;
  treesPlanted: number;
}

interface Props {
  values: HabitInputs;
  onChange: (v: HabitInputs) => void;
  baselineMelt: number;
  newMelt: number;
  co2Reduction: number;
  tempChange: number;
  improvementPct: number;
}

export const ImpactSimulator = ({ values, onChange, baselineMelt, newMelt, co2Reduction, tempChange, improvementPct }: Props) => {

  const set = (k: keyof HabitInputs, v: number) => {
    onChange({ ...values, [k]: v });
  };

  return (
    <GlassCard className="space-y-4">

      <h2 className="font-semibold text-lg">Impact Simulator</h2>

      <div>
        <p>Carless Days: {values.carlessDays}</p>
        <Slider value={[values.carlessDays]} max={30} onValueChange={(v) => set("carlessDays", v[0])} />
      </div>

      <div>
        <p>Electricity Saved: {values.electricitySaved}</p>
        <Slider value={[values.electricitySaved]} max={500} onValueChange={(v) => set("electricitySaved", v[0])} />
      </div>

      <div>
        <p>Trees Planted: {values.treesPlanted}</p>
        <Slider value={[values.treesPlanted]} max={100} onValueChange={(v) => set("treesPlanted", v[0])} />
      </div>

      <div>
        <p>CO2 Reduction: {co2Reduction.toFixed(2)}</p>
        <p>Temp Change: {tempChange.toFixed(2)}</p>
      </div>

      <div>
        <p>Before: {baselineMelt.toFixed(2)}</p>
        <p>After: {newMelt.toFixed(2)}</p>
        <p>Improvement: {improvementPct.toFixed(2)}%</p>
      </div>

    </GlassCard>
  );
};