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

  const data = monitoringData[activeAspect] || monitoringData.deforestation;

  const [selectedRegion, setSelectedRegion] = useState("Global");

  return (
    <main
      className={`flex-1 transition-all duration-300 ${
        sidebarOpen ? 'ml-72' : 'ml-0'
      }`}
    >

      {/* 🌲 BACKGROUND */}
      <div
        className="min-h-screen bg-cover bg-center bg-no-repeat relative"
        style={
          activeAspect === "deforestation"
            ? {
                backgroundImage: `url(${new URL('../assets/bg-forest.jpg', import.meta.url).href})`,
              }
            : {}
        }
      >

        {/* ✅ LIGHT OVERLAY (no blur) */}
        {activeAspect === "deforestation" && (
          <div className="absolute inset-0 bg-black/10"></div>
        )}

        {/* CONTENT */}
        <div className="relative z-10 container mx-auto px-4 lg:px-6 py-6">
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {data.title}
            </h1>

            <p className="text-muted-foreground">
              {data.description}
            </p>

            <p className="text-sm text-green-400 mt-2">
              📍 Selected Region: {selectedRegion}
            </p>
          </div>

          <div className="space-y-6">
            
            {/* 🌲 DEFORESTATION */}
            {activeAspect === "deforestation" && (
              <>
                <SatelliteMap 
                  aspect={activeAspect} 
                  setSelectedRegion={setSelectedRegion}
                />
                <DataChart aspect={activeAspect} />
              </>
            )}

            {/* ❄️ GLACIER */}
            {activeAspect === "glacier" && (
              <GlacierDashboard />
            )}

            {/* 🌍 OZONE */}
            {activeAspect === "ozone" && (
              <DataChart aspect={activeAspect} />
            )}

          </div>

        </div>

      </div>

    </main>
  );
}