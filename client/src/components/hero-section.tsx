import { Button } from "@/components/ui/button";
import { Shield, Lock, PlayCircle } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";
import AfricanPattern from "@/components/african-pattern";
import AnimatedStat from "@/components/animated-stat";

interface HeroSectionProps {
  onDemoStart?: () => void;
}

export default function HeroSection({ onDemoStart }: HeroSectionProps) {
  const { trackClick } = useAnalytics();
  return (
    <section className="bg-gradient-to-br from-primary to-green-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <AfricanPattern />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              E. Wells Realty: Your Gateway to the
              <span className="text-yellow-300 block">$6 Billion Diaspora Opportunity</span>
            </h1>
            
            {/* Animated Statistics */}
            <div className="flex justify-start gap-8 my-8">
              <AnimatedStat label="Years Trusted" value={11} suffix="+" />
              <AnimatedStat label="Properties" value={500} suffix="+" />
              <AnimatedStat label="Countries" value={3} />
            </div>
            <p className="text-xl mb-8 text-green-100">
              Join thousands of African diaspora investors building generational wealth through strategic real estate investments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold px-8 py-3 text-base"
                onClick={() => trackClick('hero_cta_start_investing')}
              >
                Start Investing
              </Button>
              {onDemoStart ? (
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 text-base"
                  onClick={() => {
                    trackClick('hero_cta_demo');
                    onDemoStart();
                  }}
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Try Demo
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 text-base"
                  onClick={() => trackClick('hero_cta_watch_demo')}
                >
                  Watch Demo
                </Button>
              )}
            </div>
            <div className="mt-8 flex items-center space-x-6 text-green-100">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>SEC Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="h-4 w-4" />
                <span>Bank-Grade Security</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern city skyline representing investment opportunities" 
              className="rounded-xl shadow-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
