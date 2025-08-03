import { type Property } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAnalytics } from "@/hooks/use-analytics";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { trackClick, trackPropertyView } = useAnalytics();
  const fundingProgress = (parseFloat(property.currentRaised) / parseFloat(property.targetRaise)) * 100;

  const getPropertyTypeColor = (type: string) => {
    switch (type) {
      case "multifamily":
        return "bg-primary text-white";
      case "commercial":
        return "bg-yellow-500 text-gray-900";
      case "development":
        return "bg-green-100 text-primary";
      default:
        return "bg-gray-100 text-gray-900";
    }
  };

  const formatCurrency = (amount: string) => {
    const num = parseFloat(amount);
    if (num >= 1000000) {
      return `$${(num / 1000000).toFixed(1)}M`;
    }
    return `$${num.toLocaleString()}`;
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={property.imageUrl} 
          alt={property.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge className={getPropertyTypeColor(property.propertyType)}>
            {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
          </Badge>
          <span className="text-yellow-500 font-semibold">{property.expectedIrr}% IRR</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.name}</h3>
        <p className="text-gray-600 mb-4">{property.location}</p>
        
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-sm text-gray-600">Minimum Investment</div>
            <div className="text-lg font-bold text-gray-900">
              {formatCurrency(property.minInvestment)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Target Raise</div>
            <div className="text-lg font-bold text-gray-900">
              {formatCurrency(property.targetRaise)}
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Funding Progress</span>
            <span>{fundingProgress.toFixed(0)}%</span>
          </div>
          <Progress value={fundingProgress} className="h-2" />
        </div>
        
        <Button 
          className="w-full bg-primary hover:bg-green-600 text-white font-semibold"
          onClick={() => {
            trackPropertyView(property.id, {
              propertyName: property.name,
              propertyType: property.propertyType,
              expectedIrr: property.expectedIrr,
              fundingProgress
            });
            trackClick('property_view_details', {
              propertyId: property.id,
              propertyName: property.name
            });
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
