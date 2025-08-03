import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Shield, MapPin, Bed, Bath, Square, TrendingUp, MessageCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnalytics } from "@/hooks/use-analytics";

export default function FeaturedProperties() {
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["/api/properties/featured"],
  });
  const { trackClick, trackPropertyView } = useAnalytics();

  const handlePropertyClick = (property: any) => {
    trackPropertyView(property.id, {
      propertyName: property.name,
      location: property.location,
      expectedReturn: property.expectedIrr,
      price: property.targetRaise
    });
  };

  const handleWhatsAppInquiry = (property: any) => {
    trackClick('whatsapp_property_inquiry_featured', { propertyId: property.id });
    
    const message = encodeURIComponent(
      `Hi! I'm interested in learning more about ${property.name} (Property ID: ${property.id}). Can you provide more details about this E. Wells investment opportunity?`
    );
    const phoneNumber = "447700900123";
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            E. Wells Realty Premium Developments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exclusive investment opportunities from Ghana's most trusted real estate developer. 
            11+ years of excellence in creating value for diaspora investors.
          </p>
          <div className="flex justify-center items-center gap-4 mt-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              ✓ GAREB Certified
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              ✓ Award-Winning Developer
            </span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              ✓ Verified Properties
            </span>
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : !properties || !Array.isArray(properties) || properties.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Properties Available</h3>
            <p className="text-gray-600">Check back soon for new investment opportunities.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 3).map((property: any) => (
              <div
                key={property.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 cursor-pointer"
                onClick={() => handlePropertyClick(property)}
              >
                {/* E. Wells Badge */}
                <div className="absolute top-4 left-4 z-10 bg-white px-3 py-1 rounded-full shadow-md">
                  <span className="text-green-600 font-bold text-sm">E. WELLS EXCLUSIVE</span>
                </div>
                
                {/* Property ID Badge */}
                <div className="absolute top-4 right-4 z-10 bg-green-600 text-white px-3 py-1 rounded-full shadow-md">
                  <span className="font-bold text-sm">{property.id}</span>
                </div>

                <div className="relative h-64">
                  <img
                    src={property.imageUrl}
                    alt={property.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Verified by E. Wells
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {property.name}
                  </h3>
                  <p className="text-gray-600 mb-4 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {property.location}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Investment Size</p>
                      <p className="text-2xl font-bold text-green-600">
                        ${parseInt(property.targetRaise).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Expected IRR</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {property.expectedIrr}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      {property.units && (
                        <span className="flex items-center gap-1">
                          <Bed className="w-4 h-4" />
                          {property.units} {property.units === 1 ? 'Unit' : 'Units'}
                        </span>
                      )}
                      {property.squareFeet && (
                        <span className="flex items-center gap-1">
                          <Square className="w-4 h-4" />
                          {property.squareFeet} sqm
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-600">
                        {Math.round((parseInt(property.currentRaised) / parseInt(property.targetRaise)) * 100)}% Funded
                      </span>
                    </div>
                    <button
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsAppInquiry(property);
                      }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </button>
                  </div>

                  {/* Investment Highlights */}
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-medium text-gray-700 mb-2">Investment Highlights:</p>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-start gap-1">
                        <ChevronRight className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Premium {property.location.split(',')[0]} location</span>
                      </div>
                      <div className="flex items-start gap-1">
                        <ChevronRight className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{property.expectedIrr}% expected annual return</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View All Properties CTA */}
        <div className="text-center mt-12">
          <Link href="/properties">
            <Button
              onClick={() => trackClick('view_all_properties_featured')}
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
            >
              View All E. Wells Properties
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <p className="text-sm text-gray-600 mt-2">
            Explore our complete portfolio of verified investment opportunities
          </p>
        </div>
      </div>
    </section>
  );
}
