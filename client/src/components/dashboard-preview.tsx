import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Building, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function DashboardPreview() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/portfolio/metrics"],
  });

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Investment Dashboard</h2>
          <p className="text-xl text-gray-600">Track performance, analyze trends, and make informed decisions</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          {isLoading ? (
            <div className="animate-pulse">
              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          ) : !metrics ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Unable to load portfolio preview</p>
            </div>
          ) : (
            <>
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

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Portfolio Performance (12 Months)
                    </span>
                    <Link href="/dashboard">
                      <Button variant="outline" size="sm">View Full Dashboard</Button>
                    </Link>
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}
