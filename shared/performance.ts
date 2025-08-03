// Track performance event function - will be injected at runtime
let trackEvent: (event: string, properties: any) => void = () => {};

// Generate unique ID for tracking
const generateId = () => {
  return `perf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const PerformanceMonitor = {
  // API call tracking
  startAPICall: (endpoint: string) => {
    const id = generateId();
    const start = performance.now();
    
    if (typeof window !== 'undefined') {
      window.__apiCalls = window.__apiCalls || {};
      window.__apiCalls[id] = { endpoint, start };
    }
    
    return id;
  },
  
  endAPICall: (id: string, status: string = 'success') => {
    const end = performance.now();
    const callData = typeof window !== 'undefined' ? window.__apiCalls?.[id] : null;
    
    if (callData) {
      const duration = end - callData.start;
      
      // Log if exceeds budget
      if (duration > 200) {
        console.warn(`API call to ${callData.endpoint} took ${duration.toFixed(2)}ms - exceeds 200ms target`);
      }
      
      // Store metrics
      trackEvent('api_performance', {
        endpoint: callData.endpoint,
        duration,
        status,
        exceedsBudget: duration > 200
      });
      
      if (typeof window !== 'undefined' && window.__apiCalls) {
        delete window.__apiCalls[id];
      }
      return duration;
    }
  },
  
  // Web Vitals tracking
  reportWebVitals: (metric: { name: string; value: number; rating: string }) => {
    const { name, value, rating } = metric;
    
    trackEvent('web_vitals', {
      metric: name,
      value,
      rating
    });
    
    // Log warnings for poor performance
    if (rating !== 'good') {
      console.warn(`Poor ${name} performance: ${value}ms`);
    }
  },
  
  // Lighthouse score placeholder
  getLighthouseScore: () => {
    // Demo placeholder - in production would run actual Lighthouse
    return {
      performance: 92,
      accessibility: 98,
      bestPractices: 95,
      seo: 100
    };
  },

  // Track page load time
  trackPageLoad: (pageName: string) => {
    if (typeof window !== 'undefined' && 'navigation' in performance) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        
        trackEvent('page_load_time', {
          page: pageName,
          loadTime,
          exceedsTarget: loadTime > 2000 // 2 second target
        });
        
        if (loadTime > 2000) {
          console.warn(`Page ${pageName} took ${loadTime.toFixed(2)}ms to load - exceeds 2s target`);
        }
        
        return loadTime;
      }
    }
    return null;
  }
};

// Initialize performance monitor with analytics
export const initPerformanceMonitor = (analyticsTracker: (event: string, properties: any) => void) => {
  trackEvent = analyticsTracker;
};

// Web Vitals integration
export const initWebVitals = async () => {
  if (typeof window !== 'undefined') {
    try {
      const { onCLS, onFID, onFCP, onLCP, onTTFB } = await import('web-vitals');
      
      onCLS(PerformanceMonitor.reportWebVitals);
      onFID(PerformanceMonitor.reportWebVitals);
      onFCP(PerformanceMonitor.reportWebVitals);
      onLCP(PerformanceMonitor.reportWebVitals);
      onTTFB(PerformanceMonitor.reportWebVitals);
    } catch (error) {
      console.warn('Web Vitals library not available:', error);
    }
  }
};