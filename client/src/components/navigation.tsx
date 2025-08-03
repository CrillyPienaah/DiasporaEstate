import { Link, useLocation } from "wouter";
import { Building, Bell, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAnalytics } from "@/hooks/use-analytics";

interface NavigationProps {
  onDemoStart?: () => void;
}

export default function Navigation({ onDemoStart }: NavigationProps) {
  const [location] = useLocation();
  const { trackClick } = useAnalytics();

  const navItems = [
    { href: "/", label: "Home", active: location === "/" },
    { href: "/dashboard", label: "Dashboard", active: location === "/dashboard" },
    { href: "/properties", label: "Properties", active: location === "/properties" },
    { href: "/analytics", label: "Analytics", active: location === "/analytics" },
    { href: "/community", label: "Community", active: location === "/community" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Building className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold text-gray-900">E. Wells Realty</span>
            </Link>
            <div className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition-colors ${
                    item.active
                      ? "text-gray-900"
                      : "text-gray-500 hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {onDemoStart && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  trackClick('nav_demo_button');
                  onDemoStart();
                }}
                className="text-yellow-600 border-yellow-600 hover:bg-yellow-50"
              >
                <PlayCircle className="h-4 w-4 mr-1" />
                Try Demo
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => trackClick('notifications_bell')}
            >
              <Bell className="h-4 w-4" />
            </Button>
            <div className="flex items-center space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=32&h=32&fit=crop&crop=face" alt="User avatar" />
                <AvatarFallback>CP</AvatarFallback>
              </Avatar>
              <span className="text-gray-900 font-medium hidden sm:block">Christopher Crilly Pienaah</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
