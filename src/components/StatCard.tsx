import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MonitoringData } from '@/types/monitoring';

interface StatCardProps {
  data: MonitoringData;
}

export function StatCard({ data }: StatCardProps) {
  const { stats } = data;
  
  const TrendIcon = stats.trend === 'up' ? TrendingUp : stats.trend === 'down' ? TrendingDown : Minus;
  const trendColor = 
    data.aspect === 'deforestation' 
      ? (stats.trend === 'down' ? 'text-green-400' : 'text-red-400')
      : data.aspect === 'glacier'
        ? (stats.trend === 'up' ? 'text-red-400' : 'text-green-400')
        : (stats.trend === 'up' ? 'text-green-400' : 'text-red-400');

  return (
    <div className="glow-card p-6 animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Current Status</p>
          <p className="text-4xl font-display font-bold stat-value">
            {stats.current}
          </p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${trendColor} bg-current/10`}>
          <TrendIcon className="w-4 h-4" />
          <span>{stats.change}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{stats.unit}</p>
      
      {/* Mini progress visualization */}
      <div className="mt-4">
        <div className="eco-progress">
          <div 
            className="eco-progress-bar" 
            style={{ width: data.aspect === 'ozone' ? '78%' : data.aspect === 'glacier' ? '45%' : '62%' }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {data.aspect === 'ozone' 
            ? 'Recovery progress toward pre-1980 levels'
            : data.aspect === 'glacier'
              ? 'Ice mass relative to 1990 baseline'
              : 'Forest cover relative to 2000 baseline'}
        </p>
      </div>
    </div>
  );
}
