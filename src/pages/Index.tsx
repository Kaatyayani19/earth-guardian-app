import { useMonitoring } from '@/hooks/useMonitoring';
import { DynamicBackground } from '@/components/DynamicBackground';
import { TopNavigation } from '@/components/TopNavigation';
import { MainContent } from '@/components/MainContent';
import { Footer } from '@/components/Footer';

const Index = () => {
  const {
    activeAspect,
    handleAspectChange,
    getThemeClass,
  } = useMonitoring();

  return (
    <div className={`min-h-screen flex flex-col ${getThemeClass()} theme-transition`}>
      
      {/* Background */}
      <DynamicBackground activeAspect={activeAspect} />

      {/* Top Navigation */}
      <TopNavigation
        activeAspect={activeAspect}
        onAspectChange={handleAspectChange}
      />

      {/* Main Content */}
      <div className="flex-1 flex relative">
        <MainContent activeAspect={activeAspect} />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;