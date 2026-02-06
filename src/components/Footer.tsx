import { Satellite, Database, FileDown, ExternalLink, Github, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Project Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Satellite className="w-5 h-5 text-primary" />
              <span className="font-display font-semibold">EcoSentinel</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered environmental monitoring platform using satellite data to track deforestation, glacier melting, and ozone layer changes.
            </p>
          </div>
          
          {/* Data Sources */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <span className="font-display font-semibold">Data Sources</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Landsat 8/9', 'MODIS', 'Sentinel-2', 'VIIRS', 'NASA EOSDIS'].map((source) => (
                <span
                  key={source}
                  className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>
          
          {/* Export Options */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FileDown className="w-5 h-5 text-primary" />
              <span className="font-display font-semibold">Export Data</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" className="text-xs">
                <FileDown className="w-3 h-3 mr-1" />
                CSV
              </Button>
              <Button variant="secondary" size="sm" className="text-xs">
                <FileDown className="w-3 h-3 mr-1" />
                GeoJSON
              </Button>
              <Button variant="secondary" size="sm" className="text-xs">
                <ExternalLink className="w-3 h-3 mr-1" />
                API
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="mt-6 pt-4 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-destructive" /> for our planet
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground transition-colors flex items-center gap-1">
              <Github className="w-4 h-4" />
              Open Source
            </a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
