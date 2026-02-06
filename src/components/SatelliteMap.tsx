import { Map, Layers, ZoomIn, ZoomOut, Maximize2, RefreshCw } from 'lucide-react';
import { MonitoringAspect } from '@/types/monitoring';
import { Button } from '@/components/ui/button';
import bgDeforestation from '@/assets/bg-deforestation.jpg';
import bgGlacier from '@/assets/bg-glacier.jpg';
import bgOzone from '@/assets/bg-ozone.jpg';

interface SatelliteMapProps {
  aspect: MonitoringAspect;
}

const mapImages: Record<MonitoringAspect, string> = {
  deforestation: bgDeforestation,
  glacier: bgGlacier,
  ozone: bgOzone,
};

const mapLabels: Record<MonitoringAspect, { title: string; coordinates: string }> = {
  deforestation: { title: 'Amazon Basin Overview', coordinates: '-3.4653° S, 62.2159° W' },
  glacier: { title: 'Thwaites Glacier Region', coordinates: '-75.5° S, 106.75° W' },
  ozone: { title: 'Antarctic Polar View', coordinates: '-90° S, 0° E' },
};

export function SatelliteMap({ aspect }: SatelliteMapProps) {
  const config = mapLabels[aspect];

  return (
    <div className="glow-card overflow-hidden animate-fade-in" style={{ animationDelay: '0.05s' }}>
      {/* Map Header */}
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Map className="w-5 h-5 text-primary" />
          <div>
            <h3 className="font-display font-semibold text-sm">{config.title}</h3>
            <p className="text-xs text-muted-foreground">{config.coordinates}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Layers className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      {/* Map View */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={mapImages[aspect]}
          alt={`Satellite view of ${aspect} monitoring area`}
          className="w-full h-full object-cover transition-all duration-700"
        />
        
        {/* Overlay grid */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        
        {/* Markers */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 rounded-full border-2 border-primary bg-primary/30 animate-pulse"
              style={{
                left: `${30 + i * 25}%`,
                top: `${40 + (i % 2) * 20}%`,
              }}
            >
              <div className="absolute inset-0 rounded-full bg-primary/50 animate-ping" />
            </div>
          ))}
        </div>
        
        {/* Map Controls */}
        <div className="absolute right-3 bottom-3 flex flex-col gap-1">
          <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur-sm">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur-sm">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur-sm">
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Scale bar */}
        <div className="absolute left-3 bottom-3 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
          <div className="flex items-center gap-2">
            <div className="w-16 h-1 bg-foreground/50 rounded" />
            <span className="text-xs text-muted-foreground">50 km</span>
          </div>
        </div>
      </div>
      
      {/* Before/After Toggle */}
      <div className="p-3 border-t border-border/50 flex items-center justify-center gap-4">
        <Button variant="secondary" size="sm" className="text-xs">
          Before (2020)
        </Button>
        <div className="w-px h-4 bg-border" />
        <Button variant="secondary" size="sm" className="text-xs bg-primary/20 text-primary">
          After (2024)
        </Button>
      </div>
    </div>
  );
}
