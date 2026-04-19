import { useState } from "react";
import { MonitoringAspect, FilterState } from '@/types/monitoring';
import { monitoringData } from '@/data/monitoringData';
import { SatelliteMap } from './SatelliteMap';
import { DataChart } from './DataChart';
import { GlacierDashboard } from './GlacierDashboard';

interface MainContentProps {
  activeAspect: MonitoringAspect;
  filters: FilterState;
  sidebarOpen: boolean;
}

export function MainContent({ activeAspect, sidebarOpen }: MainContentProps) {
  const data = monitoringData[activeAspect];

  const [selectedRegion, setSelectedRegion] = useState("Global");

  return (
    <main
      className={`flex-1 transition-all duration-300 ${
        sidebarOpen ? 'ml-72' : 'ml-0'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-6 py-6">
        
        {/* HEADER */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 gradient-text">
            {data.title}
          </h1>

          <p className="text-muted-foreground max-w-2xl">
            {data.description}
          </p>

          <p className="text-sm text-green-400 mt-2">
            📍 Selected Region: {selectedRegion}
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="space-y-6">
          
          {activeAspect === "deforestation" && (
            <>
              <SatelliteMap 
                aspect={activeAspect} 
                setSelectedRegion={setSelectedRegion}
              />
              <DataChart aspect={activeAspect} />
            </>
          )}

          {activeAspect === "glaciers" && (
            <GlacierDashboard />
          )}

          {activeAspect === "ozone" && (
            <DataChart aspect={activeAspect} />
          )}

        </div>

      </div>
    </main>
  );
}