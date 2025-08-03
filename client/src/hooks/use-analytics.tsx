import { useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'wouter';
import { trackPageView, Analytics } from '../lib/analytics';

export const useAnalytics = () => {
  const [location] = useLocation();
  const prevLocationRef = useRef<string>(location);
  
  useEffect(() => {
    if (location !== prevLocationRef.current) {
      trackPageView(location);
      prevLocationRef.current = location;
    }
  }, [location]);

  // Track click events
  const trackClick = useCallback((elementName: string, properties: any = {}) => {
    Analytics.track('click', {
      element: elementName,
      page: location,
      ...properties
    });
  }, [location]);

  // Track form submissions
  const trackFormSubmit = useCallback((formName: string, formData: any = {}) => {
    Analytics.track('form_submit', {
      form: formName,
      page: location,
      ...formData
    });
  }, [location]);

  // Track investment interest
  const trackInvestmentInterest = useCallback((propertyId: string, matchScore: number) => {
    Analytics.track('investment_interest', {
      propertyId,
      matchScore,
      page: location,
      timeToMatch: Math.random() * 5000 + 2000 // Demo: Random time between 2-7 seconds
    });
  }, [location]);

  // Track property views
  const trackPropertyView = useCallback((propertyId: string, properties: any = {}) => {
    Analytics.track('property_view', {
      propertyId,
      page: location,
      ...properties
    });
  }, [location]);

  return {
    trackClick,
    trackFormSubmit,
    trackInvestmentInterest,
    trackPropertyView,
    trackConversion: Analytics.trackConversion
  };
};