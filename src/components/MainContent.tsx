import { MonitoringAspect, FilterState } from '@/types/monitoring';
import { monitoringData } from '@/data/monitoringData';
import { SatelliteMap } from './SatelliteMap';
import { StatCard } from './StatCard';
import { AlertsPanel } from './AlertsPanel';
import { InsightsPanel } from './InsightsPanel';
import { DataChart } from './DataChart';

interface MainContentProps {
  activeAspect: MonitoringAspect;
  filters: FilterState;
  sidebarOpen: boolean;
}

export function MainContent({ activeAspect, sidebarOpen }: MainContentProps) {
  const data = monitoringData[activeAspect];

  return (
    <main
      className={`flex-1 transition-all duration-300 ${
        sidebarOpen ? 'ml-72' : 'ml-0'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-6 py-6">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 gradient-text">
            {data.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            {data.description}
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Map & Chart */}
          <div className="lg:col-span-7 space-y-6">
            <SatelliteMap aspect={activeAspect} />
            <DataChart aspect={activeAspect} />
          </div>

          {/* Right Column - Stats, Alerts, Insights */}
          <div className="lg:col-span-5 space-y-6">
            <StatCard data={data} />
            <AlertsPanel alerts={data.alerts} />
            <InsightsPanel insights={data.insights} />
          </div>
        </div>
      </div>
    </main>
  );
}
