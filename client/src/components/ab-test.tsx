// A/B Testing utilities for optimization
export const ABTest = {
  // Store variants
  variants: {
    cta_text: ['Find Your Perfect Investment', 'Start Building Wealth Today', 'Discover Your Investment Match'],
    hero_layout: ['centered', 'split', 'minimal'],
    pricing_display: ['monthly', 'total', 'roi_focused']
  },

  // Get variant for user (persistent per session)
  getVariant: (testName: string): string => {
    const key = `ab_test_${testName}`;
    let variant = sessionStorage.getItem(key);
    
    if (!variant) {
      const variants = ABTest.variants[testName as keyof typeof ABTest.variants];
      if (variants) {
        variant = variants[Math.floor(Math.random() * variants.length)];
        sessionStorage.setItem(key, variant);
        
        // Track assignment
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'ab_test_assignment', {
            test_name: testName,
            variant: variant,
            session_id: sessionStorage.getItem('sessionId')
          });
        }
      }
    }
    
    return variant || '';
  },

  // Track conversion for A/B test
  trackConversion: (testName: string, conversionType: string) => {
    const variant = ABTest.getVariant(testName);
    
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'ab_test_conversion', {
        test_name: testName,
        variant: variant,
        conversion_type: conversionType,
        session_id: sessionStorage.getItem('sessionId')
      });
    }
  }
};