import { Snowflake } from "lucide-react";

export const Header = () => (
  <header className="glass rounded-2xl px-6 py-5 flex items-center justify-between flex-wrap gap-4 animate-fade-in">
    <div className="flex items-center gap-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center ring-glow animate-float">
          <Snowflake className="w-6 h-6 text-primary-foreground" strokeWidth={2.2} />
        </div>
      </div>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          <span className="text-gradient-primary">AI Glacier</span>{" "}
          <span className="text-foreground">Monitoring & Prediction System</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Real-time Climate Analysis and Glacier Risk Prediction
        </p>
      </div>
    </div>
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
      </span>
      <span className="text-xs font-semibold text-success uppercase tracking-wider">System Active</span>
    </div>
  </header>
);
