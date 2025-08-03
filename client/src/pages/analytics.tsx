import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import AnalyticsDashboard from "@/components/analytics-dashboard";
import PerformanceMonitorComponent from "@/components/performance-monitor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, Zap, Activity, Download, RefreshCw } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";
import BusinessImpactDashboard from "@/components/business-impact-dashboard";

export default function Analytics() {
  const { trackClick } = useAnalytics();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    trackClick('analytics_refresh');
    
    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false);
      trackClick('analytics_refresh_complete');
    }, 1000);
  };

  const handleExport = () => {
    trackClick('analytics_export');
    // In a real app, this would trigger a data export
    console.log('Exporting analytics data...');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Performance</h1>
              <p className="text-xl text-gray-600">Real-time insights into platform usage and performance</p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                onClick={handleExport}
                className="flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
          
          {/* Status Badges */}
          <div className="flex space-x-4 mt-4">
            <Badge variant="success" className="flex items-center">
              <Activity className="h-3 w-3 mr-1" />
              Analytics Active
            </Badge>
            <Badge variant="success" className="flex items-center">
              <Zap className="h-3 w-3 mr-1" />
              Performance Monitoring
            </Badge>
            <Badge variant="outline" className="flex items-center">
              <BarChart3 className="h-3 w-3 mr-1" />
              Demo Mode
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="business-impact" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="business-impact" className="flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              Business Impact
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center">
              <BarChart3 className="h-4 w-4 mr-2" />
              User Analytics
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="overview" className="flex items-center">
              <BarChart3 className="h-4 w-4 mr-2" />
              System Overview
            </TabsTrigger>
          </TabsList>

          <TabsContent value="business-impact" className="space-y-6">
            <BusinessImpactDashboard />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <PerformanceMonitorComponent />
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* System Health */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    System Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">API Status</span>
                      <Badge variant="success">Healthy</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Database</span>
                      <Badge variant="success">Connected</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Analytics</span>
                      <Badge variant="success">Recording</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Performance Monitor</span>
                      <Badge variant="success">Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Framework Integration */}
              <Card>
                <CardHeader>
                  <CardTitle>Analytics Framework</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Google Analytics 4</span>
                      <Badge variant="outline">Ready</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">PostHog</span>
                      <Badge variant="outline">Ready</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Mixpanel</span>
                      <Badge variant="outline">Ready</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Custom Events</span>
                      <Badge variant="success">Active</Badge>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Demo Mode:</strong> All analytics are being logged to console. 
                      In production, data will be sent to configured analytics services.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Targets */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Targets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">&lt; 200ms</div>
                    <div className="text-sm text-gray-600">API Response Time</div>
                    <div className="mt-2">
                      <Badge variant="success">Meeting Target</Badge>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">&lt; 2s</div>
                    <div className="text-sm text-gray-600">Page Load Time</div>
                    <div className="mt-2">
                      <Badge variant="success">Meeting Target</Badge>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">90+</div>
                    <div className="text-sm text-gray-600">Lighthouse Score</div>
                    <div className="mt-2">
                      <Badge variant="success">Excellent</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
}