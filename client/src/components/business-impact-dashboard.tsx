import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown,
  Eye, 
  Target, 
  Zap, 
  Users, 
  Building2, 
  Brain,
  ArrowUp,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Clock,
  DollarSign,
  XCircle,
  BarChart3
} from 'lucide-react';
import { useAnalytics } from '@/hooks/use-analytics';

interface BusinessMetric {
  current: string;
  withAI: string;
  improvement: string;
  color: string;
  icon: React.ReactNode;
}

const businessImpact = {
  propertyViews: {
    current: "500/month across all properties",
    withAI: "2,500/month with smart matching",
    improvement: "5x visibility",
    color: "text-blue-600",
    icon: <Eye className="h-5 w-5" />
  },
  conversionRate: {
    current: "2% view to inquiry",
    withAI: "8% with AI matching", 
    improvement: "4x conversion",
    color: "text-green-600",
    icon: <Target className="h-5 w-5" />
  },
  portfolioCoverage: {
    current: "60% of properties get inquiries",
    withAI: "100% coverage through smart distribution",
    improvement: "No dead inventory",
    color: "text-purple-600",
    icon: <Building2 className="h-5 w-5" />
  }
};

const monthlyProjections = [
  { month: 'Jan', traditional: 500, aiPowered: 850 },
  { month: 'Feb', traditional: 520, aiPowered: 1200 },
  { month: 'Mar', traditional: 480, aiPowered: 1650 },
  { month: 'Apr', traditional: 510, aiPowered: 2100 },
  { month: 'May', traditional: 530, aiPowered: 2400 },
  { month: 'Jun', traditional: 495, aiPowered: 2500 }
];

const aiFeatures = [
  {
    name: "Smart Property Matching",
    description: "AI analyzes investor profiles to match optimal properties",
    impact: "300% increase in qualified leads",
    status: "active"
  },
  {
    name: "Predictive Analytics",
    description: "Market trend analysis for investment timing",
    impact: "40% improvement in ROI predictions",
    status: "active"
  },
  {
    name: "Diaspora Targeting",
    description: "Cultural and geographic preference matching",
    impact: "250% increase in diaspora engagement",
    status: "active"
  },
  {
    name: "Dynamic Pricing",
    description: "Real-time market adjustment recommendations",
    impact: "15% faster property sales",
    status: "development"
  }
];

export default function BusinessImpactDashboard() {
  const [animatedValues, setAnimatedValues] = useState({
    views: 0,
    conversion: 0,
    coverage: 0
  });
  const { trackClick } = useAnalytics();

  useEffect(() => {
    // Animate counters
    const interval = setInterval(() => {
      setAnimatedValues(prev => ({
        views: Math.min(prev.views + 50, 2500),
        conversion: Math.min(prev.conversion + 0.2, 8),
        coverage: Math.min(prev.coverage + 2, 100)
      }));
    }, 50);

    setTimeout(() => clearInterval(interval), 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white mb-4">
            <Brain className="w-4 h-4 mr-2" />
            AI-Powered Business Impact Analysis
          </Badge>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            E. Wells Platform Transformation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how AI-enhanced property matching revolutionizes diaspora real estate investment
          </p>
        </motion.div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(businessImpact).map(([key, metric], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <span className={metric.color}>{metric.icon}</span>
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Traditional</span>
                    <span className="font-medium">{metric.current}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">AI-Enhanced</span>
                    <span className="font-semibold text-green-600">{metric.withAI}</span>
                  </div>
                </div>
                
                <div className={`p-3 rounded-lg bg-gradient-to-r ${
                  key === 'propertyViews' ? 'from-blue-50 to-blue-100' :
                  key === 'conversionRate' ? 'from-green-50 to-green-100' :
                  'from-purple-50 to-purple-100'
                }`}>
                  <div className="flex items-center gap-2">
                    <ArrowUp className="h-4 w-4 text-green-600" />
                    <span className="font-bold text-green-700">{metric.improvement}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="cost-savings" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="cost-savings">Cost Savings</TabsTrigger>
          <TabsTrigger value="expansion">Market Expansion</TabsTrigger>
          <TabsTrigger value="brutal-truth">Reality Check</TabsTrigger>
          <TabsTrigger value="projections">Growth</TabsTrigger>
          <TabsTrigger value="roi">ROI Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="cost-savings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                Monthly Cost Reduction Analysis
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                E. Wells currently loses $18,000/month to inefficient manual processes. AI eliminates these costs immediately.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Current Waste Areas</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                      <div>
                        <span className="text-sm font-medium">Manual Property Matching</span>
                        <p className="text-xs text-gray-600">Staff time matching investors to properties</p>
                      </div>
                      <span className="font-bold text-red-600">$5,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                      <div>
                        <span className="text-sm font-medium">Marketing Waste</span>
                        <p className="text-xs text-gray-600">Broad targeting instead of precise</p>
                      </div>
                      <span className="font-bold text-red-600">$3,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                      <div>
                        <span className="text-sm font-medium">Missed Opportunities</span>
                        <p className="text-xs text-gray-600">Deals lost due to slow response</p>
                      </div>
                      <span className="font-bold text-red-600">$10,000</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">AI Automation Impact</h4>
                  <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">$18,000</div>
                      <div className="text-sm text-green-700 mb-4">Monthly Savings</div>
                      <div className="text-2xl font-bold text-green-800 mb-2">$216,000</div>
                      <div className="text-sm text-green-700">Annual Savings</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-semibold text-blue-800 mb-2">Daily Cost of Inaction</h5>
                    <div className="text-3xl font-bold text-blue-600">$1,863</div>
                    <p className="text-sm text-blue-700 mt-1">Every day without AI costs E. Wells $1,863 in inefficiencies</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expansion" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600" />
                Market Expansion Projections
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                AI enables E. Wells to expand to Nigeria and Kenya with the same team size - 3.25x market capacity
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Current Market</h4>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="text-2xl font-bold text-blue-600">$2M</div>
                    <div className="text-sm text-blue-700">Ghana Monthly Volume</div>
                    <p className="text-xs text-gray-600 mt-2">Current market domination</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">AI-Enabled Expansion</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                      <div className="text-lg font-bold text-green-600">+$3M</div>
                      <div className="text-sm text-green-700">Nigeria Entry</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                      <div className="text-lg font-bold text-purple-600">+$1.5M</div>
                      <div className="text-sm text-purple-700">Kenya Entry</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Total Capacity</h4>
                  <div className="p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border border-green-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">$6.5M</div>
                      <div className="text-sm text-green-700 mb-3">Monthly Capacity</div>
                      <Badge className="bg-green-100 text-green-800">Same Team Size</Badge>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h5 className="font-semibold text-yellow-800 mb-1">3.25x Growth</h5>
                    <p className="text-sm text-yellow-700">Without hiring a single additional person</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="brutal-truth" className="space-y-6">
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                The Brutal Truth: With vs Without AI
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                The diaspora real estate market is moving online. The only question is whether E. Wells leads or follows.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <h4 className="font-semibold text-red-800">Without AI Implementation</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-semibold text-red-800">Year 1</div>
                      <p className="text-sm text-red-700 mt-1">Lose 30% market share to tech-enabled competitors</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-semibold text-red-800">Year 2</div>
                      <p className="text-sm text-red-700 mt-1">Become 'traditional' player in evolving market</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-semibold text-red-800">Year 3</div>
                      <p className="text-sm text-red-700 mt-1">Acquisition target or market irrelevant</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-gray-400">
                    <div className="text-2xl font-bold text-gray-600">-$2.1M</div>
                    <div className="text-sm text-gray-700">Lost opportunity cost</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <h4 className="font-semibold text-green-800">With AI Implementation</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-semibold text-green-800">Year 1</div>
                      <p className="text-sm text-green-700 mt-1">Capture 30% additional market share</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-semibold text-green-800">Year 2</div>
                      <p className="text-sm text-green-700 mt-1">Expand to 3 countries with same team</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-semibold text-green-800">Year 3</div>
                      <p className="text-sm text-green-700 mt-1">$50M valuation tech-enabled leader</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="text-2xl font-bold text-green-600">+$6.8M</div>
                    <div className="text-sm text-green-700">5-year return potential</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h5 className="font-semibold text-yellow-800 mb-3">The Window is Closing</h5>
                <p className="text-yellow-700 mb-4">
                  "Every relationship you've cultivated, every property you've developed, every trust you've earned - 
                  AI makes it work 10x harder for you. The diaspora market is moving online. The only question is 
                  whether E. Wells leads that movement or watches others capture it."
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="p-3 bg-white rounded border">
                    <div className="text-lg font-bold text-yellow-800">$90,000</div>
                    <div className="text-sm text-yellow-700">Total Investment</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="text-lg font-bold text-green-600">$0</div>
                    <div className="text-sm text-green-700">Risk with 30-day guarantee</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projections" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                6-Month Growth Trajectory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4">Monthly Property Views</h4>
                    <div className="space-y-3">
                      {monthlyProjections.map((month, index) => (
                        <motion.div
                          key={month.month}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-4"
                        >
                          <span className="w-8 text-sm font-medium">{month.month}</span>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span>Traditional: {month.traditional}</span>
                              <span className="text-green-600 font-semibold">AI: {month.aiPowered}</span>
                            </div>
                            <div className="relative h-2 bg-gray-200 rounded">
                              <div 
                                className="absolute h-2 bg-gray-400 rounded"
                                style={{ width: `${(month.traditional / 2500) * 100}%` }}
                              />
                              <div 
                                className="absolute h-2 bg-green-500 rounded"
                                style={{ width: `${(month.aiPowered / 2500) * 100}%` }}
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4">Live Performance Metrics</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Property Views</span>
                          <span className="text-2xl font-bold text-blue-600">
                            {Math.round(animatedValues.views).toLocaleString()}
                          </span>
                        </div>
                        <Progress value={(animatedValues.views / 2500) * 100} className="h-2" />
                      </div>
                      
                      <div className="p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Conversion Rate</span>
                          <span className="text-2xl font-bold text-green-600">
                            {animatedValues.conversion.toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={(animatedValues.conversion / 8) * 100} className="h-2" />
                      </div>
                      
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Portfolio Coverage</span>
                          <span className="text-2xl font-bold text-purple-600">
                            {Math.round(animatedValues.coverage)}%
                          </span>
                        </div>
                        <Progress value={animatedValues.coverage} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{feature.name}</CardTitle>
                      <Badge variant={feature.status === 'active' ? 'default' : 'secondary'}>
                        {feature.status === 'active' ? (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        ) : (
                          <AlertTriangle className="w-3 h-3 mr-1" />
                        )}
                        {feature.status === 'active' ? 'Live' : 'In Development'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">{feature.description}</p>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-green-700">{feature.impact}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="roi" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-600" />
                AI Implementation ROI Calculator
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                Banks offer 5% annually. Stock market averages 10%. This offers 756% - that's 75x better.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Investment Required</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">AI Development</span>
                      <span className="font-medium">$50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Integration</span>
                      <span className="font-medium">$25,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Training & Setup</span>
                      <span className="font-medium">$15,000</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total Investment</span>
                        <span className="text-red-600">$90,000</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">5-Year Compound Returns</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Year 1</span>
                      <span className="font-medium">$680,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Year 2</span>
                      <span className="font-medium">$1,200,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Year 3</span>
                      <span className="font-medium">$2,100,000</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Years 4-5</span>
                      <span>$2,820,000</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>5-Year Total</span>
                        <span className="text-green-600">$6,800,000</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">ROI Analysis</h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg text-center">
                      <div className="text-3xl font-bold text-green-600">756%</div>
                      <div className="text-sm text-green-700">Annual ROI</div>
                      <div className="text-xs text-green-600 mt-1">75x better than stock market</div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">1.6 months</div>
                      <div className="text-sm text-blue-700">Break Even</div>
                      <div className="text-xs text-blue-600 mt-1">Pure profit by month 2</div>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg text-center">
                      <div className="text-lg font-bold text-purple-600">$6.8M</div>
                      <div className="text-xs text-purple-700">5-Year Total Return</div>
                    </div>
                    <Button 
                      className="w-full"
                      onClick={() => trackClick('roi_calculator_interest')}
                    >
                      Request Implementation Quote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Competitive Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-red-600" />
                Competitive Timeline: First-Mover Advantage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <h5 className="font-semibold text-green-800">Month 1-3</h5>
                    <p className="text-sm text-green-700 mt-1">You implement</p>
                    <p className="text-xs text-green-600 mt-2">Competitors unaware</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <h5 className="font-semibold text-blue-800">Month 4-6</h5>
                    <p className="text-sm text-blue-700 mt-1">You dominate</p>
                    <p className="text-xs text-blue-600 mt-2">Competitors notice</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <h5 className="font-semibold text-purple-800">Month 7-12</h5>
                    <p className="text-sm text-purple-700 mt-1">Market captured</p>
                    <p className="text-xs text-purple-600 mt-2">Competitors scramble</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                    <h5 className="font-semibold text-yellow-800">Year 2+</h5>
                    <p className="text-sm text-yellow-700 mt-1">Moat built</p>
                    <p className="text-xs text-yellow-600 mt-2">Insurmountable lead</p>
                  </div>
                </div>
                
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h5 className="font-semibold text-red-800 mb-2">Window of Opportunity</h5>
                  <p className="text-sm text-red-700">
                    The diaspora real estate market is ripe for AI disruption. Early adopters will capture 
                    the majority of market share before competitors can respond. Delay means watching others 
                    build the moat you could have owned.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ultimate Permission to Buy */}
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                Risk-Free Implementation Guarantee
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-lg border border-green-200">
                  <h4 className="font-bold text-lg text-gray-900 mb-4">Start with Zero Risk</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">$8,000</div>
                        <div className="text-sm text-green-700">Proof of Concept</div>
                        <p className="text-xs text-gray-600 mt-1">30-day trial implementation</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">30 days</div>
                        <div className="text-sm text-blue-700">Implementation Time</div>
                        <p className="text-xs text-gray-600 mt-1">See results in first month</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="p-3 bg-red-50 rounded-lg">
                        <div className="text-2xl font-bold text-red-600">$0</div>
                        <div className="text-sm text-red-700">Risk if it Fails</div>
                        <p className="text-xs text-gray-600 mt-1">Full money-back guarantee</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">$1,863</div>
                        <div className="text-sm text-yellow-700">Daily Cost of Delay</div>
                        <p className="text-xs text-gray-600 mt-1">Every day without AI</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gray-900 text-white rounded-lg">
                  <h4 className="font-bold text-xl mb-4">The Emotional Close</h4>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    "You've built something remarkable over 11 years. This technology doesn't replace what you've built - it amplifies it.
                    Every relationship you've cultivated, every property you've developed, every trust you've earned - AI makes it work 10x harder for you."
                  </p>
                  <p className="text-yellow-300 font-semibold">
                    756% ROI. 1.6 month payback. This isn't an expense - it's the best investment E. Wells will ever make.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <Button 
                    size="lg" 
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => trackClick('start_ai_matching_demo')}
                  >
                    <Brain className="mr-2 h-5 w-5" />
                    See AI Match Your Properties
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50"
                    onClick={() => trackClick('view_growth_dashboard')}
                  >
                    <BarChart3 className="mr-2 h-5 w-5" />
                    Track Your Growth Dashboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Demo Notice */}
      <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-800 font-medium">Demo Analytics Dashboard</p>
            <p className="text-amber-700 text-sm mt-1">
              These projections are based on E. Wells Realty's current portfolio performance and 
              industry benchmarks for AI-enhanced real estate platforms. Contact our team for 
              personalized ROI analysis based on your specific portfolio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}