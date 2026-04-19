import { Leaf, Snowflake, SprayCan, Sparkles } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import type { HumanInputs } from "./types";

interface Props {
  values: HumanInputs;
  onChange: (v: HumanInputs) => void;
  before: number;
  after: number;
  improvementPct: number;
  adjustedUv: number;
}

const ImpactSlider = ({
  icon,
  label,
  value,
  max,
  unit,
  onChange,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
  accent: string;
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <Label className="flex items-center gap-2 text-sm font-medium">
        <span className={accent}>{icon}</span>
        {label}
      </Label>
      <span className="text-sm font-semibold tabular-nums text-foreground">
        {value} <span className="text-xs font-normal text-muted-foreground">{unit}</span>
      </span>
    </div>
    <Slider value={[value]} min={0} max={max} step={1} onValueChange={([v]) => onChange(v)} />
  </div>
);

export const HumanImpactPanel = ({
  values,
  onChange,
  before,
  after,
  improvementPct,
  adjustedUv,
}: Props) => {
  const set = <K extends keyof HumanInputs>(k: K, v: HumanInputs[K]) =>
    onChange({ ...values, [k]: v });

  return (
    <section className="glass-card relative overflow-hidden p-6 animate-fade-in">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-aurora opacity-20 blur-3xl" />

      <div className="relative mb-5 flex items-start gap-3">
        <div className="rounded-xl bg-gradient-aurora p-2">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Your Contribution</h2>
          <p className="text-xs text-muted-foreground">Ozone Protection Impact</p>
        </div>
      </div>

      <div className="space-y-5">
        <ImpactSlider
          icon={<Snowflake className="h-4 w-4" />}
          label="AC Usage Reduced"
          value={values.acReduced}
          max={12}
          unit="hrs/day"
          onChange={(v) => set("acReduced", v)}
          accent="text-uv-cyan"
        />
        <ImpactSlider
          icon={<SprayCan className="h-4 w-4" />}
          label="Aerosols Avoided"
          value={values.aerosolsAvoided}
          max={20}
          unit="/week"
          onChange={(v) => set("aerosolsAvoided", v)}
          accent="text-uv-pink"
        />
        <ImpactSlider
          icon={<Leaf className="h-4 w-4" />}
          label="Eco Actions"
          value={values.ecoActions}
          max={20}
          unit="/week"
          onChange={(v) => set("ecoActions", v)}
          accent="text-safe"
        />
      </div>

      {/* Before / After */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Before vs After</span>
          <span className="text-xs font-semibold text-safe">↓ {improvementPct.toFixed(1)}%</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Compare label="Before" value={before} tone="text-extreme" />
          <Compare label="After" value={after} tone="text-safe" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg bg-white/5 p-2">
            <div className="text-muted-foreground">Improvement</div>
            <div className="font-semibold text-safe tabular-nums">+{(before - after).toFixed(1)} pts</div>
          </div>
          <div className="rounded-lg bg-white/5 p-2">
            <div className="text-muted-foreground">Adjusted UV</div>
            <div className="font-semibold text-foreground tabular-nums">{adjustedUv.toFixed(1)}</div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-safe/30 bg-safe/10 p-3 text-sm text-foreground">
          <span className="font-medium text-safe">Insight:</span> Your actions reduce ozone depletion by{" "}
          <span className="font-semibold">{improvementPct.toFixed(1)}%</span>.
        </div>
      </div>
    </section>
  );
};

const Compare = ({ label, value, tone }: { label: string; value: number; tone: string }) => (
  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    <div className={`mt-1 text-2xl font-bold tabular-nums ${tone}`}>{value.toFixed(1)}</div>
  </div>
);
