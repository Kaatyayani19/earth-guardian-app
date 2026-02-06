export type MonitoringAspect = 'deforestation' | 'glacier' | 'ozone';

export interface MonitoringData {
  aspect: MonitoringAspect;
  title: string;
  description: string;
  icon: string;
  stats: {
    current: string;
    change: string;
    trend: 'up' | 'down' | 'stable';
    unit: string;
  };
  alerts: Alert[];
  insights: Insight[];
}

export interface Alert {
  id: string;
  severity: 'high' | 'medium' | 'low';
  title: string;
  location: string;
  timestamp: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  confidence: number;
}

export interface FilterState {
  dateRange: {
    start: string;
    end: string;
  };
  region: string;
  satelliteSource: string;
}
