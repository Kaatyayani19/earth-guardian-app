import { Brain, Sparkles } from 'lucide-react';
import { Insight } from '@/types/monitoring';

interface InsightsPanelProps {
  insights: Insight[];
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="glow-card p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
        <Brain className="w-5 h-5 text-primary" />
        AI Insights
      </h3>
      
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={insight.id}
            className="p-4 rounded-lg bg-secondary/30 border border-border/50 animate-fade-in"
            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
          >
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm mb-1">{insight.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {insight.description}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-primary">
                    {insight.confidence}% confidence
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
