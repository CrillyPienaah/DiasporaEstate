import { useEffect, useState } from 'react';
import { PerformanceMonitor } from '@shared/performance';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Zap, Globe, Accessibility } from 'lucide-react';

interface PerformanceMetrics {
  apiCalls: Array<{
    endpoint: string;
    duration: number;
    status: string;
    timestamp: number;
  }>;
  pageLoadTime: number | null;
  lighthouseScore: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
}

export default function PerformanceMonitorComponent() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    apiCalls: [],
    pageLoadTime: null,
    lighthouseScore: PerformanceMonitor.getLighthouseScore()
  });

  useEffect(() => {
    // Track initial page load
    const loadTime = PerformanceMonitor.trackPageLoad(window.location.pathname);
    setMetrics(prev => ({ ...prev, pageLoadTime: loadTime }));

    // Simulate some API calls for demo
    const demoApiCalls = [
      { endpoint: '/api/properties', duration: 145, status: 'success', timestamp: Date.now() - 5000 },
      { endpoint: '/api/platform-stats', duration: 89, status: 'success', timestamp: Date.now() - 3000 },
      { endpoint: '/api/portfolio/metrics', duration: 234, status: 'success', timestamp: Date.now() - 1000 }
    ];

    setMetrics(prev => ({ ...prev, apiCalls: demoApiCalls }));
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'destructive';
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Performance Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Page Load Time */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {metrics.pageLoadTime ? `${metrics.pageLoadTime.toFixed(0)}ms` : 'N/A'}
              </div>
              <div className="text-sm text-gray-600">Page Load Time</div>
              {metrics.pageLoadTime && (
                <Badge variant={metrics.pageLoadTime > 2000 ? 'destructive' : 'success'} className="mt-1">
                  {metrics.pageLoadTime > 2000 ? 'Slow' : 'Fast'}
                </Badge>
              )}
            </div>

            {/* API Performance */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {metrics.apiCalls.length > 0 
                  ? `${Math.round(metrics.apiCalls.reduce((sum, call) => sum + call.duration, 0) / metrics.apiCalls.length)}ms`
                  : 'N/A'
                }
              </div>
              <div className="text-sm text-gray-600">Avg API Response</div>
              <Badge variant="success" className="mt-1">
                <Zap className="h-3 w-3 mr-1" />
                Fast
              </Badge>
            </div>

            {/* Lighthouse Performance */}
            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(metrics.lighthouseScore.performance)}`}>
                {metrics.lighthouseScore.performance}
              </div>
              <div className="text-sm text-gray-600">Performance Score</div>
              <Badge variant={getScoreBadge(metrics.lighthouseScore.performance)} className="mt-1">
                Excellent
              </Badge>
            </div>

            {/* Accessibility */}
            <div className="text-center">
              <div className={`text-2xl font-bold ${getScoreColor(metrics.lighthouseScore.accessibility)}`}>
                {metrics.lighthouseScore.accessibility}
              </div>
              <div className="text-sm text-gray-600">Accessibility</div>
              <Badge variant={getScoreBadge(metrics.lighthouseScore.accessibility)} className="mt-1">
                <Accessibility className="h-3 w-3 mr-1" />
                Great
              </Badge>
            </div>
          </div>

          {/* Recent API Calls */}
          {metrics.apiCalls.length > 0 && (
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Recent API Calls</h4>
              <div className="space-y-2">
                {metrics.apiCalls.slice(-3).map((call, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm font-mono">{call.endpoint}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">{call.duration}ms</span>
                      <Badge variant={call.duration > 200 ? 'destructive' : 'success'}>
                        {call.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}