import { Activity, Globe2 } from "lucide-react";

export const Header = () => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl glass-card">
          <Globe2 className="h-7 w-7 text-uv-cyan" />
          <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-aurora opacity-30 blur-xl" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-gradient">AI Ozone Layer</span>{" "}
            <span className="text-foreground">Monitoring System</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            UV Radiation Analysis and Ozone Protection Insights
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 self-start rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-pulse-glow rounded-full bg-safe opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-safe" />
        </span>
        <span className="text-xs font-medium text-foreground sm:text-sm">System Active</span>
        <Activity className="h-3.5 w-3.5 text-safe" />
      </div>
    </header>
  );
};
