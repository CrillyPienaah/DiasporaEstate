import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAnalytics } from '@/hooks/use-analytics';
import { PerformanceMonitor } from '@shared/performance';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Users, 
  Heart,
  Zap,
  Compare,
  MessageCircle
} from 'lucide-react';

interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  expectedReturn: number;
  matchScore: number;
  culturalRelevance: string[];
  images: string[];
  keyFeatures: string[];
  investmentHighlights: string[];
}

interface RecommendationsProps {
  investorProfile: any;
  demoMode?: boolean;
}

export default function Recommendations({ investorProfile, demoMode = false }: RecommendationsProps) {
  const { trackClick, trackInvestmentInterest, trackPropertyView } = useAnalytics();
  const [matches, setMatches] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [compareProperties, setCompareProperties] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    loadRecommendations();
  }, [investorProfile]);

  const loadRecommendations = async () => {
    const apiCallId = PerformanceMonitor.startAPICall('/api/recommendations');
    setLoading(true);
    
    try {
      // Simulate API call with demo data
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const demoProperties: Property[] = [
        {
          id: '1',
          name: 'Lagos Premium Apartments',
          location: 'Victoria Island, Lagos, Nigeria',
          price: 485000,
          expectedReturn: 12.5,
          matchScore: 94,
          culturalRelevance: ['community_development', 'diaspora_connection'],
          images: ['/api/placeholder/400/300'],
          keyFeatures: ['Luxury finishes', 'Prime location', 'High rental demand'],
          investmentHighlights: ['12.5% expected IRR', '85% funded', 'Completion Q2 2025']
        },
        {
          id: '2', 
          name: 'Accra Heritage Residences',
          location: 'East Legon, Accra, Ghana',
          price: 420000,
          expectedReturn: 11.8,
          matchScore: 89,
          culturalRelevance: ['cultural_preservation', 'economic_empowerment'],
          images: ['/api/placeholder/400/300'],
          keyFeatures: ['Cultural architecture', 'Sustainable design', 'Growing area'],
          investmentHighlights: ['11.8% expected IRR', '72% funded', 'Completion Q1 2025']
        },
        {
          id: '3',
          name: 'Manchester Investment Suites',
          location: 'City Centre, Manchester, UK',
          price: 350000,
          expectedReturn: 8.2,
          matchScore: 78,
          culturalRelevance: ['diaspora_connection'],
          images: ['/api/placeholder/400/300'],
          keyFeatures: ['Student accommodation', 'Guaranteed returns', 'UK location'],
          investmentHighlights: ['8.2% expected IRR', '90% funded', 'Immediate income']
        }
      ];
      
      setMatches(demoProperties);
      PerformanceMonitor.endAPICall(apiCallId, 'success');
      
    } catch (error) {
      PerformanceMonitor.endAPICall(apiCallId, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePropertyInterest = (property: Property) => {
    trackInvestmentInterest(property.id, property.matchScore);
    trackPropertyView(property.id, {
      propertyName: property.name,
      matchScore: property.matchScore,
      expectedReturn: property.expectedReturn,
      location: property.location
    });
    
    // Simulate interest submission
    console.log('Investment interest submitted for:', property.name);
  };

  const toggleCompare = (propertyId: string) => {
    setCompareProperties(prev => {
      if (prev.includes(propertyId)) {
        return prev.filter(id => id !== propertyId);
      } else if (prev.length < 3) {
        return [...prev, propertyId];
      }
      return prev;
    });
    
    trackClick('property_compare_toggle', { propertyId, compareCount: compareProperties.length });
  };

  const handleWhatsAppInquiry = (property: Property) => {
    trackClick('whatsapp_property_inquiry', { propertyId: property.id });
    
    const message = encodeURIComponent(
      `Hi! I'm interested in learning more about ${property.name} (${property.location}). Can you provide more details about this investment opportunity?`
    );
    const phoneNumber = "447700900123";
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Finding Your Perfect Matches</h2>
          <p className="text-gray-600 mt-2">Analyzing 500+ properties based on your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Your Personalized Investment Recommendations
        </h1>
        <p className="text-gray-600">
          Based on your profile, we found {matches.length} properties that match your criteria
        </p>
        
        {demoMode && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              <strong>Demo Mode:</strong> These are sample recommendations for Christopher Crilly Pienaah's profile. 
              In production, these would be personalized matches from our live property database.
            </p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            onClick={() => setViewMode('grid')}
            size="sm"
          >
            Grid View
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
            size="sm"
          >
            List View
          </Button>
        </div>
        
        {compareProperties.length > 0 && (
          <Button
            onClick={() => trackClick('open_comparison_tool')}
            className="flex items-center gap-2"
          >
            <Compare className="h-4 w-4" />
            Compare ({compareProperties.length})
          </Button>
        )}
      </div>

      {/* Property Grid */}
      <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {matches.map((property, index) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PropertyCard
              property={property}
              viewMode={viewMode}
              isComparing={compareProperties.includes(property.id)}
              onToggleCompare={() => toggleCompare(property.id)}
              onShowInterest={() => handlePropertyInterest(property)}
              onWhatsAppInquiry={() => handleWhatsAppInquiry(property)}
            />
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Investment Journey?</h3>
            <p className="text-gray-600 mb-6">
              Our investment specialists are here to help you make informed decisions about your property investments.
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => trackClick('schedule_consultation')}
                className="flex items-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                Schedule Consultation
              </Button>
              <Button 
                variant="outline"
                onClick={() => trackClick('speak_to_advisor')}
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Speak to Advisor
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Property Card Component
interface PropertyCardProps {
  property: Property;
  viewMode: 'grid' | 'list';
  isComparing: boolean;
  onToggleCompare: () => void;
  onShowInterest: () => void;
  onWhatsAppInquiry: () => void;
}

function PropertyCard({ 
  property, 
  viewMode, 
  isComparing, 
  onToggleCompare, 
  onShowInterest,
  onWhatsAppInquiry 
}: PropertyCardProps) {
  return (
    <Card className={`h-full ${viewMode === 'list' ? 'flex' : ''} hover:shadow-lg transition-shadow`}>
      <div className={viewMode === 'list' ? 'w-1/3' : ''}>
        <div className="aspect-video bg-gray-200 rounded-t-lg relative">
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-full h-full object-cover rounded-t-lg"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="success" className="bg-green-600">
              {property.matchScore}% Match
            </Badge>
          </div>
          <div className="absolute top-4 right-4">
            <Button
              variant={isComparing ? "default" : "outline"}
              size="sm"
              onClick={onToggleCompare}
            >
              <Compare className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-2">{property.name}</h3>
          <div className="flex items-center text-gray-600 mb-2">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-green-600">
              £{property.price.toLocaleString()}
            </span>
            <div className="text-right">
              <div className="text-lg font-semibold text-gray-900">
                {property.expectedReturn}% IRR
              </div>
              <div className="text-sm text-gray-600">Expected Return</div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm font-medium mb-2">Cultural Relevance</div>
          <div className="flex flex-wrap gap-1">
            {property.culturalRelevance.map((relevance) => (
              <Badge key={relevance} variant="outline" className="text-xs">
                {relevance.replace('_', ' ')}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm font-medium mb-2">Key Features</div>
          <ul className="text-sm text-gray-600 space-y-1">
            {property.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-center">
                <Zap className="h-3 w-3 mr-2 text-yellow-500" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2">
          <Button onClick={onShowInterest} className="flex-1">
            <Heart className="h-4 w-4 mr-2" />
            Show Interest
          </Button>
          <Button
            variant="outline"
            onClick={onWhatsAppInquiry}
            className="flex items-center"
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}