import { MonitoringData, MonitoringAspect } from '@/types/monitoring';

export const monitoringData: Record<MonitoringAspect, MonitoringData> = {
  deforestation: {
    aspect: 'deforestation',
    title: 'Deforestation Monitoring',
    description: 'Real-time tracking of global forest cover changes using satellite imagery and AI analysis.',
    icon: 'trees',
    stats: {
      current: '4.1M',
      change: '-2.3%',
      trend: 'down',
      unit: 'hectares lost this year',
    },
    alerts: [
      {
        id: 'd1',
        severity: 'high',
        title: 'Rapid deforestation detected',
        location: 'Amazon Basin, Brazil',
        timestamp: '2 hours ago',
      },
      {
        id: 'd2',
        severity: 'medium',
        title: 'Illegal logging activity',
        location: 'Borneo, Indonesia',
        timestamp: '5 hours ago',
      },
      {
        id: 'd3',
        severity: 'low',
        title: 'Forest fire risk elevated',
        location: 'Congo Basin, DRC',
        timestamp: '1 day ago',
      },
    ],
    insights: [
      {
        id: 'di1',
        title: 'Predicted hotspot in Q2',
        description: 'AI models predict 15% increase in deforestation activity in Southeast Asia during dry season.',
        confidence: 87,
      },
      {
        id: 'di2',
        title: 'Recovery zone detected',
        description: 'Reforestation efforts in Costa Rica showing 8% canopy recovery over 12 months.',
        confidence: 92,
      },
    ],
  },

  // ✅ FIXED (glacier → glaciers)
  glaciers: {
    aspect: 'glaciers',
    title: 'Glacier Monitoring',
    description: 'Continuous surveillance of polar ice caps and mountain glaciers to track climate impact.',
    icon: 'mountain-snow',
    stats: {
      current: '267B',
      change: '+4.7%',
      trend: 'up',
      unit: 'tons of ice lost annually',
    },
    alerts: [
      {
        id: 'g1',
        severity: 'high',
        title: 'Major calving event',
        location: 'Thwaites Glacier, Antarctica',
        timestamp: '6 hours ago',
      },
      {
        id: 'g2',
        severity: 'high',
        title: 'Accelerated melt rate',
        location: 'Greenland Ice Sheet',
        timestamp: '12 hours ago',
      },
      {
        id: 'g3',
        severity: 'medium',
        title: 'Glacier retreat observed',
        location: 'Swiss Alps, Europe',
        timestamp: '2 days ago',
      },
    ],
    insights: [
      {
        id: 'gi1',
        title: 'Sea level projection update',
        description: 'Current melt rates suggest 3.2mm annual sea level rise, exceeding previous models by 12%.',
        confidence: 94,
      },
      {
        id: 'gi2',
        title: 'Seasonal anomaly detected',
        description: 'Arctic sea ice extent 18% below 30-year average for this time of year.',
        confidence: 98,
      },
    ],
  },

  ozone: {
    aspect: 'ozone',
    title: 'Ozone Layer Monitoring',
    description: 'Atmospheric analysis of ozone concentrations and UV radiation patterns from orbit.',
    icon: 'globe',
    stats: {
      current: '283',
      change: '+1.2%',
      trend: 'up',
      unit: 'Dobson units (recovery rate)',
    },
    alerts: [
      {
        id: 'o1',
        severity: 'medium',
        title: 'Seasonal hole expansion',
        location: 'Antarctica',
        timestamp: '3 hours ago',
      },
      {
        id: 'o2',
        severity: 'low',
        title: 'UV index elevated',
        location: 'Southern Hemisphere',
        timestamp: '1 day ago',
      },
      {
        id: 'o3',
        severity: 'low',
        title: 'CFC trace detected',
        location: 'Eastern China',
        timestamp: '3 days ago',
      },
    ],
    insights: [
      {
        id: 'oi1',
        title: 'Recovery on track',
        description: 'Montreal Protocol effects continue positive. Full recovery projected by 2066.',
        confidence: 89,
      },
      {
        id: 'oi2',
        title: 'Polar vortex influence',
        description: 'Unusually strong polar vortex may temporarily expand Antarctic ozone hole this season.',
        confidence: 76,
      },
    ],
  },
};

export const chartData = {
  deforestation: [
    { year: '2019', value: 5.2 },
    { year: '2020', value: 4.9 },
    { year: '2021', value: 4.7 },
    { year: '2022', value: 4.5 },
    { year: '2023', value: 4.3 },
    { year: '2024', value: 4.1 },
  ],
  glaciers: [
    { year: '2019', value: 220 },
    { year: '2020', value: 235 },
    { year: '2021', value: 248 },
    { year: '2022', value: 255 },
    { year: '2023', value: 261 },
    { year: '2024', value: 267 },
  ],
  ozone: [
    { year: '2019', value: 275 },
    { year: '2020', value: 278 },
    { year: '2021', value: 279 },
    { year: '2022', value: 280 },
    { year: '2023', value: 282 },
    { year: '2024', value: 283 },
  ],
};

export const regions = [
  { value: 'global', label: 'Global' },
  { value: 'north-america', label: 'North America' },
  { value: 'south-america', label: 'South America' },
  { value: 'europe', label: 'Europe' },
  { value: 'africa', label: 'Africa' },
  { value: 'asia', label: 'Asia' },
  { value: 'oceania', label: 'Oceania' },
  { value: 'antarctica', label: 'Antarctica' },
];

export const satelliteSources = [
  { value: 'all', label: 'All Sources' },
  { value: 'landsat', label: 'Landsat 8/9' },
  { value: 'modis', label: 'MODIS' },
  { value: 'sentinel', label: 'Sentinel-2' },
  { value: 'viirs', label: 'VIIRS' },
];