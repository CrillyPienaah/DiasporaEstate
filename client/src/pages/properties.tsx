import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnalytics } from "@/hooks/use-analytics";
import { PerformanceMonitor } from "@shared/performance";

export default function Properties() {
  const { trackClick } = useAnalytics();
  const { data: properties, isLoading } = useQuery({
    queryKey: ["/api/properties"],
  });

  useEffect(() => {
    // Track properties page load
    PerformanceMonitor.trackPageLoad('properties');
    trackClick('properties_page_viewed', {
      propertiesCount: properties?.length || 0
    });
  }, [trackClick, properties]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Investment Properties</h1>
          <p className="text-xl text-gray-600">Explore our curated real estate investment opportunities</p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : !properties || properties.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Properties Available</h2>
            <p className="text-gray-600">Check back soon for new investment opportunities.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
