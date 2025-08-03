import { useState, useEffect } from 'react';
import { X, ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAnalytics } from '@/hooks/use-analytics';

interface DemoGuideProps {
  currentStep: string;
  onClose: () => void;
}

const DEMO_STEPS = {
  landing: {
    title: "Welcome to the E. Wells Realty Demo",
    content: "This demo shows how African diaspora investors can find and invest in real estate opportunities. All data shown is for demonstration purposes.",
    nextAction: "Start by exploring our platform statistics and featured properties below."
  },
  properties: {
    title: "Investment Properties",
    content: "Browse curated real estate opportunities with detailed financial projections and risk assessments.",
    nextAction: "Click on any property to see detailed investment information."
  },
  dashboard: {
    title: "Investment Dashboard",
    content: "Track your portfolio performance, monthly income, and investment growth across multiple properties.",
    nextAction: "This shows real-time metrics for demo user Marcus Johnson's portfolio."
  }
};

export default function DemoGuide({ currentStep, onClose }: DemoGuideProps) {
  const { trackClick } = useAnalytics();
  const [isVisible, setIsVisible] = useState(true);
  const step = DEMO_STEPS[currentStep as keyof typeof DEMO_STEPS];

  useEffect(() => {
    trackClick('demo_guide_shown', { step: currentStep });
  }, [currentStep, trackClick]);

  const handleClose = () => {
    trackClick('demo_guide_closed', { step: currentStep });
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!step || !isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-lg">
      <Card className="mx-4 my-2 border-yellow-600">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <PlayCircle className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{step.content}</p>
                <p className="text-gray-600 text-xs font-medium">{step.nextAction}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-600 hover:text-gray-900"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-yellow-200">
            <div className="text-xs text-gray-600">
              Demo Mode Active • All data is simulated
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                trackClick('demo_guide_continue', { step: currentStep });
                handleClose();
              }}
              className="text-yellow-700 border-yellow-600 hover:bg-yellow-50"
            >
              Continue Tour
              <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}