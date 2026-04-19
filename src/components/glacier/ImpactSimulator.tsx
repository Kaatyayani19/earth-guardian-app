import { GlassCard } from "./GlassCard";
import { Slider } from "@/components/ui/slider";
import { Car, Zap, TreePine, Sparkles, ArrowRight } from "lucide-react";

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

const Stat = ({ label, value, unit, accent = "text-primary" }: { label: string; value: string; unit: string; accent?: string }) => (
  <div className="rounded-xl bg-background/40 border border-border/40 px-3 py-2.5">
    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
    <p className="mt-0.5">
      <span className={`text-lg font-bold tabular-nums ${accent}`}>{value}</span>
      <span className="text-xs text-muted-foreground ml-1">{unit}</span>
    </p>
  </div>
);

const Habit = ({ icon: Icon, label, value, max, unit, onChange, color }: any) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="font-medium">{label}</span>
      </div>
      <span className="font-mono text-xs text-muted-foreground">{value}{unit}</span>
    </div>
    <Slider value={[value]} min={0} max={max} step={1} onValueChange={(v) => onChange(v[0])} />
  </div>
);

export const ImpactSimulator = ({ values, onChange, baselineMelt, newMelt, co2Reduction, tempChange, improvementPct }: Props) => {
  const set = <K extends keyof HabitInputs>(k: K, v: HabitInputs[K]) => onChange({ ...values, [k]: v });

  return (
    <GlassCard className="space-y-5 h-full relative overflow-hidden">
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
      <div className="flex items-center gap-2 relative">
        <div className="w-8 h-8 rounded-lg bg-gradient-cool flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-semibold text-lg leading-tight">Your Impact on Glacier</h2>
          <p className="text-[11px] text-muted-foreground">Simulate everyday climate actions</p>
        </div>
      </div>

      <div className="space-y-4">
        <Habit icon={Car} label="Days without car" value={values.carlessDays} max={30} unit=" days" onChange={(v: number) => set("carlessDays", v)} color="text-primary" />
        <Habit icon={Zap} label="Electricity saved" value={values.electricitySaved} max={500} unit=" kWh" onChange={(v: number) => set("electricitySaved", v)} color="text-warning" />
        <Habit icon={TreePine} label="Trees planted" value={values.treesPlanted} max={100} unit="" onChange={(v: number) => set("treesPlanted", v)} color="text-success" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Stat label="CO₂ Reduction" value={co2Reduction.toFixed(0)} unit="kg" accent="text-success" />
        <Stat label="Temp Change" value={tempChange.toFixed(2)} unit="°C" accent="text-primary" />
      </div>

      <div className="rounded-xl bg-gradient-cool/10 border border-primary/20 p-4 space-y-3">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Before vs After</p>
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 text-center">
            <p className="text-[10px] text-muted-foreground">Baseline</p>
            <p className="text-xl font-bold text-critical tabular-nums">{baselineMelt.toFixed(1)}</p>
            <p className="text-[10px] text-muted-foreground">cm/yr</p>
          </div>
          <ArrowRight className="w-5 h-5 text-primary shrink-0" />
          <div className="flex-1 text-center">
            <p className="text-[10px] text-muted-foreground">After</p>
            <p className="text-xl font-bold text-success tabular-nums">{newMelt.toFixed(1)}</p>
            <p className="text-[10px] text-muted-foreground">cm/yr</p>
          </div>
        </div>
        <div className="text-center text-xs pt-2 border-t border-border/40">
          <span className="text-muted-foreground">Your actions reduce melting by </span>
          <span className="font-bold text-success">{improvementPct.toFixed(1)}%</span>
        </div>
      </div>
    </GlassCard>
  );
};
