import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initGA, Analytics } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { initPerformanceMonitor, initWebVitals } from "@shared/performance";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import Properties from "@/pages/properties";
import AnalyticsPage from "@/pages/analytics";
import Community from "@/pages/community";
import NotFound from "@/pages/not-found";

function Router() {
  useAnalytics();
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/properties" component={Properties} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/community" component={Community} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    // Initialize Google Analytics
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
    
    // Initialize Performance Monitor with Analytics
    initPerformanceMonitor(Analytics.track);
    
    // Initialize Web Vitals
    initWebVitals();
    
    // Track initial app load
    Analytics.track('app_initialized', {
      timestamp: Date.now(),
      userAgent: navigator.userAgent
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
