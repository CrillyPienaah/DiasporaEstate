import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import PropertyCard from "@/components/property-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAnalytics } from "@/hooks/use-analytics";
import { PerformanceMonitor } from "@shared/performance";
import { Filter, Grid, List } from "lucide-react";

export default function Properties() {
  const { trackClick } = useAnalytics();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('roi');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["/api/properties"],
  });

  useEffect(() => {
    // Track properties page load
    PerformanceMonitor.trackPageLoad('properties');
    trackClick('properties_page_viewed', {
      propertiesCount: properties?.length || 0
    });
  }, [trackClick, properties]);

  // Filter and sort properties
  const filteredProperties = properties.filter(property => {
    if (filter === 'all') return true;
    return property.propertyType === filter;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'roi':
        return parseFloat(b.expectedIrr) - parseFloat(a.expectedIrr);
      case 'price_low':
        return parseFloat(a.targetRaise) - parseFloat(b.targetRaise);
      case 'price_high':
        return parseFloat(b.targetRaise) - parseFloat(a.targetRaise);
      case 'funding':
        const aFunding = (parseFloat(a.currentRaised) / parseFloat(a.targetRaise)) * 100;
        const bFunding = (parseFloat(b.currentRaised) / parseFloat(b.targetRaise)) * 100;
        return bFunding - aFunding;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">E. Wells Investment Properties</h1>
          <p className="text-xl text-gray-600">Explore our complete portfolio of verified investment opportunities across Ghana</p>
          
          {/* Property Categories Overview */}
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <h3 className="font-semibold text-gray-900">Residential</h3>
              <p className="text-sm text-gray-600">Houses & Apartments</p>
              <div className="text-2xl font-bold text-green-600">
                {properties.filter(p => p.propertyType === 'residential').length}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <h3 className="font-semibold text-gray-900">Commercial</h3>
              <p className="text-sm text-gray-600">Office & Retail</p>
              <div className="text-2xl font-bold text-green-600">
                {properties.filter(p => p.propertyType === 'commercial').length}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <h3 className="font-semibold text-gray-900">Land</h3>
              <p className="text-sm text-gray-600">Development Land</p>
              <div className="text-2xl font-bold text-green-600">
                {properties.filter(p => p.propertyType === 'land').length}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <h3 className="font-semibold text-gray-900">Total Portfolio</h3>
              <p className="text-sm text-gray-600">All Properties</p>
              <div className="text-2xl font-bold text-green-600">{properties.length}</div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span className="font-medium">Filter by Type:</span>
                <Select value={filter} onValueChange={(value) => {
                  setFilter(value);
                  trackClick('property_filter_change', { filterType: value });
                }}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Properties</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="font-medium">Sort by:</span>
                <Select value={sortBy} onValueChange={(value) => {
                  setSortBy(value);
                  trackClick('property_sort_change', { sortBy: value });
                }}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roi">Highest ROI</SelectItem>
                    <SelectItem value="price_low">Price: Low to High</SelectItem>
                    <SelectItem value="price_high">Price: High to Low</SelectItem>
                    <SelectItem value="funding">Funding Progress</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            Showing {sortedProperties.length} of {properties.length} properties
          </div>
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
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
            {sortedProperties.map((property: any) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                viewMode={viewMode}
                showFullDetails={true}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
