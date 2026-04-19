import { Droplets, Gauge, MapPin, Sun, Thermometer } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AtmosphericInputs } from "./types";

interface Props {
  values: AtmosphericInputs;
  onChange: (values: AtmosphericInputs) => void;
}

interface FieldProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
  accent?: string;
}

const Field = ({
  icon,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  accent = "text-cyan-400",
}: FieldProps) => (
  <div className="space-y-2.5">

    <div className="flex items-center justify-between">

      <Label className="flex items-center gap-2 text-sm font-medium text-white">
        <span className={accent}>{icon}</span>
        {label}
      </Label>

      <div className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2 py-0.5 backdrop-blur-md">
        <Input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-6 w-16 border-0 bg-transparent p-0 text-right text-sm font-semibold text-white focus-visible:ring-0"
        />
        <span className="text-xs text-white/60">{unit}</span>
      </div>

    </div>

    <Slider
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={([v]) => onChange(v)}
    />

  </div>
);

export const AtmosphericPanel = ({ values, onChange }: Props) => {

  const set = <K extends keyof AtmosphericInputs>(
    k: K,
    v: AtmosphericInputs[K]
  ) => onChange({ ...values, [k]: v });

  return (
    <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg animate-fade-in">

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">
          Atmospheric Inputs
        </h2>
        <p className="text-xs text-white/60">
          Real-time environmental parameters
        </p>
      </div>

      <div className="space-y-5">

        <Field
          icon={<Thermometer className="h-4 w-4" />}
          label="Temperature"
          value={values.temperature}
          min={-20}
          max={50}
          unit="°C"
          onChange={(v) => set("temperature", v)}
          accent="text-pink-400"
        />

        <Field
          icon={<Sun className="h-4 w-4" />}
          label="UV Index"
          value={values.uvIndex}
          min={0}
          max={15}
          step={0.1}
          unit=""
          onChange={(v) => set("uvIndex", v)}
          accent="text-yellow-400"
        />

        <Field
          icon={<Droplets className="h-4 w-4" />}
          label="Humidity"
          value={values.humidity}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => set("humidity", v)}
          accent="text-cyan-400"
        />

        <Field
          icon={<Gauge className="h-4 w-4" />}
          label="Air Pressure"
          value={values.pressure}
          min={950}
          max={1050}
          unit="hPa"
          onChange={(v) => set("pressure", v)}
          accent="text-purple-400"
        />

        {/* LOCATION */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium text-white">
            <MapPin className="h-4 w-4 text-blue-400" />
            Location
          </Label>

          <Input
            value={values.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="e.g. Antarctica"
            className="border-white/20 bg-white/10 text-white placeholder:text-white/50 backdrop-blur-md"
          />
        </div>

      </div>

    </section>
  );
};