import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { GlassCard } from "./GlassCard";
import { Thermometer, CloudSnow, Mountain, Droplets, Calendar, SlidersHorizontal } from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface EnvInputs {
  temperature: number;
  precipitation: number;
  elevation: number;
  humidity: number;
  year: number;
}

interface Props {
  values: EnvInputs;
  onChange: (v: EnvInputs) => void;
}

interface FieldProps {
  icon: LucideIcon;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  accent?: string;
}

const Field = ({ icon: Icon, label, unit, value, min, max, step = 1, onChange, accent = "text-primary" }: FieldProps) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${accent}`} />
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      <Input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-24 h-8 text-right text-sm bg-background/50 border-border/60"
      />
    </div>
    <Slider
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={(v) => onChange(v[0])}
      className="cursor-pointer"
    />
    <div className="flex justify-between text-[10px] text-muted-foreground/70 font-mono">
      <span>{min}{unit}</span>
      <span>{max}{unit}</span>
    </div>
  </div>
);

export const InputPanel = ({ values, onChange }: Props) => {
  const set = <K extends keyof EnvInputs>(k: K, v: EnvInputs[K]) => onChange({ ...values, [k]: v });
  return (
    <GlassCard className="space-y-6 h-full">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-lg">Environmental Inputs</h2>
      </div>
      <div className="space-y-5">
        <Field icon={Thermometer} label="Temperature" unit="°C" value={values.temperature} min={-30} max={30} onChange={(v) => set("temperature", v)} accent="text-critical" />
        <Field icon={CloudSnow} label="Precipitation" unit="mm" value={values.precipitation} min={0} max={500} onChange={(v) => set("precipitation", v)} accent="text-primary-glow" />
        <Field icon={Mountain} label="Elevation" unit="m" value={values.elevation} min={0} max={8000} step={50} onChange={(v) => set("elevation", v)} accent="text-foreground" />
        <Field icon={Droplets} label="Humidity" unit="%" value={values.humidity} min={0} max={100} onChange={(v) => set("humidity", v)} accent="text-primary" />
        <Field icon={Calendar} label="Year" unit="" value={values.year} min={2000} max={2100} onChange={(v) => set("year", v)} accent="text-accent" />
      </div>
    </GlassCard>
  );
};
