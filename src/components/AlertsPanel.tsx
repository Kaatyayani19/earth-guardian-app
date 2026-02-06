import { AlertTriangle, AlertCircle, Info, MapPin, Clock } from 'lucide-react';
import { Alert } from '@/types/monitoring';

interface AlertsPanelProps {
  alerts: Alert[];
}

const severityConfig = {
  high: {
    icon: AlertTriangle,
    bgClass: 'bg-red-500/10',
    borderClass: 'border-red-500/30',
    iconClass: 'text-red-400',
    pulseClass: 'pulse-alert',
  },
  medium: {
    icon: AlertCircle,
    bgClass: 'bg-yellow-500/10',
    borderClass: 'border-yellow-500/30',
    iconClass: 'text-yellow-400',
    pulseClass: '',
  },
  low: {
    icon: Info,
    bgClass: 'bg-blue-500/10',
    borderClass: 'border-blue-500/30',
    iconClass: 'text-blue-400',
    pulseClass: '',
  },
};

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <div className="glow-card p-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-primary" />
        Active Alerts
      </h3>
      
      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${config.bgClass} ${config.borderClass} ${config.pulseClass} animate-fade-in`}
              style={{ animationDelay: `${0.1 + index * 0.05}s` }}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 mt-0.5 ${config.iconClass}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{alert.title}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {alert.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
