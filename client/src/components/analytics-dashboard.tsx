import { useState, useEffect } from 'react';
import { Analytics } from '@/lib/analytics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Users, MousePointer, TrendingUp, Eye } from 'lucide-react';

interface AnalyticsMetrics {
  totalEvents: number;
  uniqueSessions: number;
  conversionRate: string;
  avgTimeToMatch: number;
  recentEvents: any[];
  topPages: { page: string; views: number }[];
}

export default function AnalyticsDashboard() {
  const [metrics, setMetrics] = useState<AnalyticsMetrics>({
    totalEvents: 0,
    uniqueSessions: 0,
    conversionRate: '0.00',
    avgTimeToMatch: 0,
    recentEvents: [],
    topPages: []
  });

  useEffect(() => {
    const updateMetrics = () => {
      const events = Analytics.getEvents();
      const baseMetrics = Analytics.getMetrics();
      
      // Calculate top pages
      const pageViews = events.filter(e => e.event === 'page_view');
      const pageCount = pageViews.reduce((acc, event) => {
        const page = event.properties.page || '/';
        acc[page] = (acc[page] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const topPages = Object.entries(pageCount)
        .map(([page, views]) => ({ page, views }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

      setMetrics({
        ...baseMetrics,
        recentEvents: events.slice(-10).reverse(),
        topPages
      });
    };

    // Update metrics every 5 seconds
    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);

    return () => clearInterval(interval);
  }, []);

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'page_view':
        return <Eye className="h-4 w-4" />;
      case 'click':
        return <MousePointer className="h-4 w-4" />;
      case 'conversion':
        return <TrendingUp className="h-4 w-4" />;
      case 'property_view':
        return <BarChart3 className="h-4 w-4" />;
      default:
        return <BarChart3 className="h-4 w-4" />;
    }
  };

  const getEventColor = (eventType: string) => {
    switch (eventType) {
      case 'conversion':
        return 'success';
      case 'property_view':
        return 'warning';
      case 'click':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalEvents}</div>
            <p className="text-xs text-muted-foreground">
              User interactions tracked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.uniqueSessions}</div>
            <p className="text-xs text-muted-foreground">
              Unique visitor sessions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.conversionRate}%</div>
            <p className="text-xs text-muted-foreground">
              Page views to conversions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Time to Interest</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.avgTimeToMatch}s</div>
            <p className="text-xs text-muted-foreground">
              Time to property interest
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Events */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.recentEvents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No events tracked yet</p>
              ) : (
                metrics.recentEvents.map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center space-x-3">
                      {getEventIcon(event.event)}
                      <div>
                        <div className="font-medium text-sm">{event.event.replace('_', ' ')}</div>
                        <div className="text-xs text-muted-foreground">
                          {event.properties.page || event.properties.element || 'Unknown'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={getEventColor(event.event) as any}>
                        {formatTimestamp(event.timestamp)}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.topPages.length === 0 ? (
                <p className="text-sm text-muted-foreground">No page views tracked yet</p>
              ) : (
                metrics.topPages.map((page, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="font-medium text-sm">{page.page === '/' ? 'Home' : page.page}</div>
                    <Badge variant="outline">{page.views} views</Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}