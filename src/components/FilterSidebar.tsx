import { Calendar, MapPin, Radio, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { FilterState } from '@/types/monitoring';
import { regions, satelliteSources } from '@/data/monitoringData';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function FilterSidebar({ filters, onFilterChange, isOpen, onToggle }: FilterSidebarProps) {
  return (
    <>
      {/* Toggle button for collapsed state */}
      <button
        onClick={onToggle}
        className={`fixed left-0 top-1/2 -translate-y-1/2 z-40 glass-card p-2 rounded-r-lg border-l-0 transition-transform duration-300 ${
          isOpen ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 z-30 w-72 glass-card rounded-none border-l-0 border-t-0 transform transition-transform duration-300 overflow-y-auto custom-scrollbar ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary" />
              <h2 className="font-display font-semibold">Filters</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onToggle}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>

          {/* Date Range */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              Date Range
            </Label>
            <div className="space-y-2">
              <div>
                <Label className="text-xs text-muted-foreground">Start Date</Label>
                <Input
                  type="date"
                  value={filters.dateRange.start}
                  onChange={(e) =>
                    onFilterChange({
                      dateRange: { ...filters.dateRange, start: e.target.value },
                    })
                  }
                  className="bg-secondary/50 border-border/50 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">End Date</Label>
                <Input
                  type="date"
                  value={filters.dateRange.end}
                  onChange={(e) =>
                    onFilterChange({
                      dateRange: { ...filters.dateRange, end: e.target.value },
                    })
                  }
                  className="bg-secondary/50 border-border/50 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Region Selection */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              Region
            </Label>
            <Select
              value={filters.region}
              onValueChange={(value) => onFilterChange({ region: value })}
            >
              <SelectTrigger className="bg-secondary/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region.value} value={region.value}>
                    {region.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Satellite Source */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Radio className="w-4 h-4" />
              Satellite Source
            </Label>
            <Select
              value={filters.satelliteSource}
              onValueChange={(value) => onFilterChange({ satelliteSource: value })}
            >
              <SelectTrigger className="bg-secondary/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {satelliteSources.map((source) => (
                  <SelectItem key={source.value} value={source.value}>
                    {source.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quick Presets */}
          <div className="space-y-3">
            <Label className="text-sm text-muted-foreground">Quick Presets</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() =>
                  onFilterChange({
                    dateRange: { start: '2024-01-01', end: '2025-02-06' },
                  })
                }
              >
                This Year
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() =>
                  onFilterChange({
                    dateRange: { start: '2025-01-01', end: '2025-02-06' },
                  })
                }
              >
                Last 30 Days
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() =>
                  onFilterChange({
                    dateRange: { start: '2020-01-01', end: '2025-02-06' },
                  })
                }
              >
                5 Years
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() =>
                  onFilterChange({
                    dateRange: { start: '2015-01-01', end: '2025-02-06' },
                  })
                }
              >
                10 Years
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
