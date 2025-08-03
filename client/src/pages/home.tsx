import { useState, useEffect } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import StatsOverview from "@/components/stats-overview";
import DashboardPreview from "@/components/dashboard-preview";
import FeaturedProperties from "@/components/featured-properties";
import CommunitySection from "@/components/community-section";
import Footer from "@/components/footer";
import DemoGuide from "@/components/demo-guide";
import WhatsAppButton from "@/components/whatsapp-button";
import TrustBadges from "@/components/trust-badges";
import { useAnalytics } from "@/hooks/use-analytics";
import { PerformanceMonitor } from "@shared/performance";

export default function Home() {
  const { trackClick } = useAnalytics();
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    // Track page load performance
    PerformanceMonitor.trackPageLoad('home');
    
    // Check for demo mode in URL params
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('demo') === 'true') {
      setDemoMode(true);
      trackClick('demo_mode_auto_start', { source: 'url_param' });
    }
  }, [trackClick]);

  const handleDemoStart = () => {
    setDemoMode(true);
    trackClick('demo_mode_manual_start', { source: 'user_action' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {demoMode && (
        <DemoGuide currentStep="landing" onClose={() => setDemoMode(false)} />
      )}
      <Navigation onDemoStart={handleDemoStart} />
      <HeroSection onDemoStart={handleDemoStart} />
      <TrustBadges />
      <StatsOverview />
      <DashboardPreview />
      <FeaturedProperties />
      <CommunitySection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
