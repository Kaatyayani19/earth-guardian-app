import { useMonitoring } from '@/hooks/useMonitoring';
import { DynamicBackground } from '@/components/DynamicBackground';
import { TopNavigation } from '@/components/TopNavigation';
import { FilterSidebar } from '@/components/FilterSidebar';
import { MainContent } from '@/components/MainContent';
import { Footer } from '@/components/Footer';

const Index = () => {
  const {
    activeAspect,
    filters,
    sidebarOpen,
    handleAspectChange,
    handleFilterChange,
    toggleSidebar,
    getThemeClass,
  } = useMonitoring();

  return (
    <div className={`min-h-screen flex flex-col ${getThemeClass()} theme-transition`}>
      {/* Dynamic Background */}
      <DynamicBackground activeAspect={activeAspect} />

      {/* Top Navigation */}
      <TopNavigation
        activeAspect={activeAspect}
        onAspectChange={handleAspectChange}
      />

      {/* Main Layout */}
      <div className="flex-1 flex relative">
        {/* Filter Sidebar */}
        <FilterSidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          isOpen={sidebarOpen}
          onToggle={toggleSidebar}
        />

        {/* Main Content */}
        <MainContent
          activeAspect={activeAspect}
          filters={filters}
          sidebarOpen={sidebarOpen}
        />
      </div>

      {/* Footer */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-0'}`}>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
