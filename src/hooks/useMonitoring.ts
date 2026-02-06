import { useState, useCallback } from 'react';
import { MonitoringAspect, FilterState } from '@/types/monitoring';

const defaultFilters: FilterState = {
  dateRange: {
    start: '2024-01-01',
    end: '2025-02-06',
  },
  region: 'global',
  satelliteSource: 'all',
};

export function useMonitoring() {
  const [activeAspect, setActiveAspect] = useState<MonitoringAspect>('deforestation');
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleAspectChange = useCallback((aspect: MonitoringAspect) => {
    setActiveAspect(aspect);
  }, []);

  const handleFilterChange = useCallback((newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const getThemeClass = useCallback(() => {
    switch (activeAspect) {
      case 'deforestation':
        return 'theme-forest';
      case 'glacier':
        return 'theme-glacier';
      case 'ozone':
        return 'theme-ozone';
      default:
        return 'theme-forest';
    }
  }, [activeAspect]);

  return {
    activeAspect,
    filters,
    sidebarOpen,
    handleAspectChange,
    handleFilterChange,
    toggleSidebar,
    getThemeClass,
  };
}
