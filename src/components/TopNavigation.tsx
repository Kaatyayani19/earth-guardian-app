import { Trees, Mountain, Globe, User, Settings, Satellite } from 'lucide-react';
import { MonitoringAspect } from '@/types/monitoring';
import { Button } from '@/components/ui/button';

interface TopNavigationProps {
  activeAspect: MonitoringAspect;
  onAspectChange: (aspect: MonitoringAspect) => void;
}

const navItems: { aspect: MonitoringAspect; label: string; icon: React.ElementType }[] = [
  { aspect: 'deforestation', label: 'Deforestation', icon: Trees },
  { aspect: 'glacier', label: 'Glaciers', icon: Mountain }, // ✅ FIXED HERE
  { aspect: 'ozone', label: 'Ozone Layer', icon: Globe },
];

export function TopNavigation({ activeAspect, onAspectChange }: TopNavigationProps) {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-card rounded-none border-x-0 border-t-0">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/20">
                <Satellite className="w-5 h-5 text-primary" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-display font-bold gradient-text">EcoSentinel</h1>
                <p className="text-xs text-muted-foreground">Environmental AI Monitor</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-1 md:gap-2">
              {navItems.map(({ aspect, label, icon: Icon }) => (
                <button
                  key={aspect}
                  onClick={() => onAspectChange(aspect)}
                  className={`nav-tab flex items-center gap-2 text-sm font-medium transition-all ${
                    activeAspect === aspect
                      ? 'active'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{label}</span>
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <User className="w-5 h-5" />
              </Button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}