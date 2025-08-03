import { Shield, Award, Users, Globe } from 'lucide-react';
import { useAnalytics } from '@/hooks/use-analytics';

export default function TrustBadges() {
  const { trackClick } = useAnalytics();

  const badges = [
    {
      icon: Shield,
      title: "FSA Regulated",
      description: "Fully regulated by Financial Services Authority",
      color: "text-blue-600"
    },
    {
      icon: Award,
      title: "11+ Years Trusted",
      description: "Over a decade of successful investments",
      color: "text-green-600"
    },
    {
      icon: Users,
      title: "5,000+ Investors",
      description: "Trusted by diaspora investors worldwide",
      color: "text-purple-600"
    },
    {
      icon: Globe,
      title: "3 Countries",
      description: "Properties across UK, Nigeria, and Ghana",
      color: "text-orange-600"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-center mb-12 text-gray-800">
          Trusted by the African Diaspora Community
        </h3>
        
        <div className="grid md:grid-cols-4 gap-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => trackClick('trust_badge_click', { 
                  badge: badge.title,
                  position: index 
                })}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4 ${badge.color}`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{badge.title}</h4>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 text-sm text-gray-600">
            <Shield className="h-4 w-4" />
            <span>Your investments are protected by UK law and regulatory oversight</span>
          </div>
        </div>
      </div>
    </section>
  );
}