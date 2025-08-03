// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    __demoEvents: any[];
    __apiCalls: Record<string, { endpoint: string; start: number }>;
    __demoMetrics: {
      totalEvents: number;
      conversionEvents: number;
      pageViews: number;
      uniqueSessions: Set<string>;
      propertyViews: number;
    };
  }
}

// Generate session and user IDs
const getSessionId = () => {
  if (typeof window === 'undefined') return 'server-session';
  let sessionId = sessionStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

const getUserId = () => {
  if (typeof window === 'undefined') return 'server-user';
  let userId = localStorage.getItem('userId');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('userId', userId);
  }
  return userId;
};

// Update demo metrics in real-time
const updateDemoMetrics = (event: string, properties: any) => {
  if (typeof window === 'undefined') return;
  
  window.__demoMetrics = window.__demoMetrics || {
    totalEvents: 0,
    conversionEvents: 0,
    pageViews: 0,
    uniqueSessions: new Set(),
    propertyViews: 0
  };
  
  const metrics = window.__demoMetrics;
  metrics.totalEvents++;
  metrics.uniqueSessions.add(getSessionId());
  
  if (event === 'page_view') metrics.pageViews++;
  if (event === 'conversion') metrics.conversionEvents++;
  if (event === 'property_view') metrics.propertyViews++;
};

// Calculate conversion rate
const calculateConversionRate = (events: any[]) => {
  const conversions = events.filter(e => e.event === 'conversion').length;
  const pageViews = events.filter(e => e.event === 'page_view').length;
  return pageViews > 0 ? ((conversions / pageViews) * 100).toFixed(2) : '0.00';
};

// Calculate average time to match
const calculateAvgTimeToMatch = (events: any[]) => {
  const matches = events.filter(e => e.event === 'investment_interest');
  if (matches.length === 0) return 0;
  
  const avgTime = matches.reduce((sum, event) => {
    return sum + (event.properties.timeToMatch || 0);
  }, 0) / matches.length;
  
  return Math.round(avgTime);
};

export const Analytics = {
  // Core tracking function
  track: (event: string, properties: any = {}) => {
    const payload = {
      event,
      properties,
      timestamp: Date.now(),
      sessionId: getSessionId(),
      userId: getUserId()
    };
    
    // Console logging for demo
    console.log('[Analytics]', payload);
    
    // Store for demo dashboard
    if (typeof window !== 'undefined') {
      window.__demoEvents = window.__demoEvents || [];
      window.__demoEvents.push(payload);
      
      // Update real-time metrics
      updateDemoMetrics(event, properties);
    }
    
    // Ready for production analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', event, properties);
    }
  },
  
  // Conversion tracking
  trackConversion: (value: number, propertyId: string, matchScore: number) => {
    Analytics.track('conversion', {
      value,
      propertyId,
      matchScore,
      conversionType: 'property_inquiry'
    });
  },
  
  // Page view tracking
  trackPageView: (page: string, additionalProps: any = {}) => {
    Analytics.track('page_view', {
      page,
      ...additionalProps
    });
  },
  
  // Get events for demo dashboard
  getEvents: () => {
    if (typeof window !== 'undefined') {
      return window.__demoEvents || [];
    }
    return [];
  },
  
  // Calculate metrics for dashboard
  getMetrics: () => {
    const events = Analytics.getEvents();
    return {
      totalEvents: events.length,
      uniqueSessions: new Set(events.map(e => e.sessionId)).size,
      conversionRate: calculateConversionRate(events),
      avgTimeToMatch: calculateAvgTimeToMatch(events)
    };
  }
};

// Initialize Google Analytics
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId) {
    console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    return;
  }

  // Add Google Analytics script to the head
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
};

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) return;
  
  window.gtag('config', measurementId, {
    page_path: url
  });
  
  // Also track in our analytics system
  Analytics.trackPageView(url);
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
  
  // Also track in our analytics system
  Analytics.track(action, {
    category,
    label,
    value
  });
};

// Advanced event tracking
export const trackAdvancedEvent = (eventName: string, properties: Record<string, any>) => {
  Analytics.track(eventName, {
    ...properties,
    timestamp: Date.now(),
    url: window.location.href,
    referrer: document.referrer
  });
};

// Track user journey milestones
export const trackMilestone = (milestone: string, data?: Record<string, any>) => {
  Analytics.track('milestone_reached', {
    milestone,
    ...data,
    timestamp: Date.now()
  });
};

// Track A/B test events
export const trackABTest = (testName: string, variant: string, event: string) => {
  Analytics.track('ab_test_event', {
    test_name: testName,
    variant,
    event,
    timestamp: Date.now()
  });
};