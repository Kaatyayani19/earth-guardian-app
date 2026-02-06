import { MonitoringAspect } from '@/types/monitoring';
import bgDeforestation from '@/assets/bg-deforestation.jpg';
import bgGlacier from '@/assets/bg-glacier.jpg';
import bgOzone from '@/assets/bg-ozone.jpg';

interface DynamicBackgroundProps {
  activeAspect: MonitoringAspect;
}

const backgrounds: Record<MonitoringAspect, string> = {
  deforestation: bgDeforestation,
  glacier: bgGlacier,
  ozone: bgOzone,
};

export function DynamicBackground({ activeAspect }: DynamicBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Background images with fade transitions */}
      {Object.entries(backgrounds).map(([aspect, src]) => (
        <div
          key={aspect}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            aspect === activeAspect ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background/95" />
      
      {/* Subtle animated particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20 animate-pulse-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
