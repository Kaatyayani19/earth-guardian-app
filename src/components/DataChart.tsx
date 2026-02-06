import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { MonitoringAspect } from '@/types/monitoring';
import { chartData } from '@/data/monitoringData';
import { BarChart3 } from 'lucide-react';

interface DataChartProps {
  aspect: MonitoringAspect;
}

const chartConfig: Record<MonitoringAspect, { label: string; unit: string; color: string }> = {
  deforestation: {
    label: 'Forest Loss',
    unit: 'M hectares',
    color: 'hsl(var(--forest-primary))',
  },
  glacier: {
    label: 'Ice Mass Loss',
    unit: 'B tons',
    color: 'hsl(var(--glacier-primary))',
  },
  ozone: {
    label: 'Ozone Level',
    unit: 'DU',
    color: 'hsl(var(--ozone-primary))',
  },
};

export function DataChart({ aspect }: DataChartProps) {
  const data = chartData[aspect];
  const config = chartConfig[aspect];

  return (
    <div className="glow-card p-6 animate-fade-in" style={{ animationDelay: '0.15s' }}>
      <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        Historical Trend
      </h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${aspect}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={config.color} stopOpacity={0.4} />
                <stop offset="100%" stopColor={config.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="year" 
              stroke="hsl(var(--muted-foreground))" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
              itemStyle={{ color: config.color }}
              formatter={(value: number) => [`${value} ${config.unit}`, config.label]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={config.color}
              strokeWidth={2}
              fill={`url(#gradient-${aspect})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <p className="text-xs text-muted-foreground mt-4 text-center">
        {config.label} ({config.unit}) over the past 6 years
      </p>
    </div>
  );
}
