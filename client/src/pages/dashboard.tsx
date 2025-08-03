import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Building, BarChart3 } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";
import { PerformanceMonitor } from "@shared/performance";

export default function Dashboard() {
  const { trackClick } = useAnalytics();
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/portfolio/metrics"],
  });

  useEffect(() => {
    // Track dashboard page load
    PerformanceMonitor.trackPageLoad('dashboard');
    trackClick('dashboard_viewed');
  }, [trackClick]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4 w-1/3"></div>
            <div className="grid lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Portfolio Not Found</h1>
            <p className="text-gray-600">Unable to load your portfolio metrics.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Investment Dashboard</h1>
          <p className="text-xl text-gray-600">Track performance, analyze trends, and make informed decisions</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary to-green-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold">Portfolio Value</CardTitle>
              <TrendingUp className="h-5 w-5 text-yellow-300" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">
                ${parseFloat(metrics.totalValue).toLocaleString()}
              </div>
              <div className="text-green-200 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span>+{metrics.growthPercentage}% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold">Monthly Income</CardTitle>
              <DollarSign className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                ${parseFloat(metrics.monthlyIncome).toLocaleString()}
              </div>
              <div className="text-primary flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span>+{metrics.incomeGrowthPercentage}% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-semibold">Active Properties</CardTitle>
              <Building className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 mb-2">{metrics.propertyCount}</div>
              <div className="text-gray-600">Across 4 markets</div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Portfolio Performance (12 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-50 rounded border flex items-center justify-center">
              <div className="text-center text-gray-500">
                <BarChart3 className="h-12 w-12 mx-auto mb-2 text-primary" />
                <div className="font-semibold">Interactive Performance Chart</div>
                <div className="text-sm">Chart.js / Recharts Integration</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
