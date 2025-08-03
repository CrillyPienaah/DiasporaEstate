import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '@/hooks/use-analytics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { MessageCircle, Users, Heart, TrendingUp } from 'lucide-react';

const DEMO_PROFILE = {
  name: "Christopher Crilly Pienaah",
  email: "christopher.pienaah@demo.com", 
  whatsapp: "+447700900456",
  country_residence: "United Kingdom",
  budget_min: 400000,
  budget_max: 600000,
  investment_purpose: ['family_legacy', 'wealth_building'],
  family_size: 4,
  timeline_months: 12,
  risk_tolerance: 'moderate',
  cultural_priorities: ['community_development', 'diaspora_connection']
};

interface InvestorProfilerProps {
  demoMode?: boolean;
  onComplete?: (profile: any) => void;
}

export default function InvestorProfiler({ demoMode = false, onComplete }: InvestorProfilerProps) {
  const { trackFormSubmit, trackClick } = useAnalytics();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const [isAutoFilling, setIsAutoFilling] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (demoMode) {
      trackClick('profiler_demo_mode_start');
      setIsAutoFilling(true);
      autoFillDemo();
    }
  }, [demoMode, trackClick]);

  const autoFillDemo = async () => {
    for (const [key, value] of Object.entries(DEMO_PROFILE)) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setFormData(prev => ({ ...prev, [key]: value }));
    }
    setIsAutoFilling(false);
    trackClick('profiler_demo_auto_fill_complete');
  };

  const handleStepComplete = (stepData: any) => {
    trackFormSubmit(`profiler_step_${currentStep}`, stepData);
    setFormData({ ...formData, ...stepData });
    
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      submitProfile({ ...formData, ...stepData });
    }
  };

  const submitProfile = async (profile: any) => {
    setIsLoading(true);
    trackFormSubmit('profiler_complete', profile);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    onComplete?.(profile);
  };

  const steps = [
    { title: 'Basic Info', icon: Users },
    { title: 'Investment Goals', icon: TrendingUp },
    { title: 'Preferences', icon: Heart },
    { title: 'Cultural Factors', icon: MessageCircle }
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center ${
                  currentStep > idx + 1 ? 'text-green-600' : 
                  currentStep === idx + 1 ? 'text-green-500' : 'text-gray-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  currentStep > idx + 1 ? 'bg-green-100' : 
                  currentStep === idx + 1 ? 'bg-green-50' : 'bg-gray-100'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium">{step.title}</span>
              </div>
            );
          })}
        </div>
        
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-green-600"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / 4) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Demo Mode Banner */}
      {demoMode && isAutoFilling && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
        >
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-3"></div>
            <span className="text-yellow-800 font-medium">Demo Mode: Auto-filling Christopher Crilly Pienaah's profile...</span>
          </div>
        </motion.div>
      )}

      {/* Form Steps */}
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <Step1BasicInfo
            key="step1"
            data={formData}
            onChange={setFormData}
            onComplete={handleStepComplete}
            demoMode={demoMode}
            isAutoFilling={isAutoFilling}
          />
        )}
        {currentStep === 2 && (
          <Step2InvestmentGoals
            key="step2"
            data={formData}
            onChange={setFormData}
            onComplete={handleStepComplete}
          />
        )}
        {currentStep === 3 && (
          <Step3Preferences
            key="step3"
            data={formData}
            onChange={setFormData}
            onComplete={handleStepComplete}
          />
        )}
        {currentStep === 4 && (
          <Step4CulturalFactors
            key="step4"
            data={formData}
            onChange={setFormData}
            onComplete={handleStepComplete}
            isLoading={isLoading}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Step 1: Basic Information
function Step1BasicInfo({ data, onChange, onComplete, demoMode, isAutoFilling }: any) {
  const { trackClick } = useAnalytics();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Let's get to know you</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={data.name || ''}
                onChange={(e) => onChange({ ...data, name: e.target.value })}
                placeholder="Your full name"
                required
                className={isAutoFilling ? 'animate-pulse' : ''}
              />
            </div>
            
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={data.email || ''}
                onChange={(e) => onChange({ ...data, email: e.target.value })}
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="whatsapp">WhatsApp Number</Label>
              <Input
                id="whatsapp"
                value={data.whatsapp || ''}
                onChange={(e) => onChange({ ...data, whatsapp: e.target.value })}
                placeholder="+44 7700 900123"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="country">Country of Residence</Label>
              <Select value={data.country_residence || ''} onValueChange={(value) => onChange({ ...data, country_residence: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                  <SelectItem value="United States">United States</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Germany">Germany</SelectItem>
                  <SelectItem value="Netherlands">Netherlands</SelectItem>
                  <SelectItem value="France">France</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button type="submit" className="w-full mt-6">
              Continue to Investment Goals
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 2: Investment Goals
function Step2InvestmentGoals({ data, onChange, onComplete }: any) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(data);
  };

  const purposes = [
    { id: 'wealth_building', label: 'Wealth Building', description: 'Growing your financial portfolio' },
    { id: 'family_legacy', label: 'Family Legacy', description: 'Creating generational wealth' },
    { id: 'retirement_planning', label: 'Retirement Planning', description: 'Securing your future' },
    { id: 'passive_income', label: 'Passive Income', description: 'Regular rental returns' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Your Investment Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-base font-medium">Investment Budget (GBP)</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <Label htmlFor="budget_min" className="text-sm">Minimum</Label>
                  <Input
                    id="budget_min"
                    type="number"
                    value={data.budget_min || ''}
                    onChange={(e) => onChange({ ...data, budget_min: parseInt(e.target.value) })}
                    placeholder="400,000"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="budget_max" className="text-sm">Maximum</Label>
                  <Input
                    id="budget_max"
                    type="number"
                    value={data.budget_max || ''}
                    onChange={(e) => onChange({ ...data, budget_max: parseInt(e.target.value) })}
                    placeholder="600,000"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <Label className="text-base font-medium">Investment Purpose (Select all that apply)</Label>
              <div className="grid grid-cols-1 gap-3 mt-3">
                {purposes.map((purpose) => (
                  <div key={purpose.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id={purpose.id}
                      checked={data.investment_purpose?.includes(purpose.id) || false}
                      onCheckedChange={(checked) => {
                        const purposes = data.investment_purpose || [];
                        if (checked) {
                          onChange({ ...data, investment_purpose: [...purposes, purpose.id] });
                        } else {
                          onChange({ ...data, investment_purpose: purposes.filter((p: string) => p !== purpose.id) });
                        }
                      }}
                    />
                    <div>
                      <Label htmlFor={purpose.id} className="font-medium cursor-pointer">{purpose.label}</Label>
                      <p className="text-sm text-gray-600">{purpose.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full">
              Continue to Preferences
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 3: Preferences
function Step3Preferences({ data, onChange, onComplete }: any) {
  const { trackClick } = useAnalytics();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(data);
  };

  const handleFamilyInvite = () => {
    trackClick('invite_family', { method: 'whatsapp' });
    const message = encodeURIComponent(
      `Hi! I'm exploring real estate investment opportunities with E. Wells Realty. Would you like to review this with me? ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Investment Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="family_size">Family Size</Label>
              <Select value={data.family_size?.toString() || ''} onValueChange={(value) => onChange({ ...data, family_size: parseInt(value) })}>
                <SelectTrigger>
                  <SelectValue placeholder="Number of family members" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Just me</SelectItem>
                  <SelectItem value="2">2 people</SelectItem>
                  <SelectItem value="3">3 people</SelectItem>
                  <SelectItem value="4">4 people</SelectItem>
                  <SelectItem value="5">5+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="timeline">Investment Timeline</Label>
              <Select value={data.timeline_months?.toString() || ''} onValueChange={(value) => onChange({ ...data, timeline_months: parseInt(value) })}>
                <SelectTrigger>
                  <SelectValue placeholder="When do you want to invest?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">Within 3 months</SelectItem>
                  <SelectItem value="6">Within 6 months</SelectItem>
                  <SelectItem value="12">Within 12 months</SelectItem>
                  <SelectItem value="24">In 1-2 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="risk_tolerance">Risk Tolerance</Label>
              <Select value={data.risk_tolerance || ''} onValueChange={(value) => onChange({ ...data, risk_tolerance: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your risk preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative - Stable returns</SelectItem>
                  <SelectItem value="moderate">Moderate - Balanced approach</SelectItem>
                  <SelectItem value="aggressive">Aggressive - Higher potential returns</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Family Decision Makers */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h3 className="font-semibold mb-2 flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Investing with family?
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Many of our investors involve family members in important financial decisions.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={handleFamilyInvite}
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Invite Family Members to Review
              </Button>
            </div>

            <Button type="submit" className="w-full">
              Continue to Cultural Factors
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Step 4: Cultural Factors
function Step4CulturalFactors({ data, onChange, onComplete, isLoading }: any) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(data);
  };

  const culturalPriorities = [
    { id: 'community_development', label: 'Community Development', description: 'Supporting local African communities' },
    { id: 'diaspora_connection', label: 'Diaspora Connection', description: 'Maintaining ties to heritage' },
    { id: 'cultural_preservation', label: 'Cultural Preservation', description: 'Preserving African culture and values' },
    { id: 'economic_empowerment', label: 'Economic Empowerment', description: 'Creating economic opportunities' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Cultural & Community Values</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-base font-medium">What cultural factors are important in your investment decisions?</Label>
              <div className="grid grid-cols-1 gap-3 mt-3">
                {culturalPriorities.map((priority) => (
                  <div key={priority.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                    <Checkbox
                      id={priority.id}
                      checked={data.cultural_priorities?.includes(priority.id) || false}
                      onCheckedChange={(checked) => {
                        const priorities = data.cultural_priorities || [];
                        if (checked) {
                          onChange({ ...data, cultural_priorities: [...priorities, priority.id] });
                        } else {
                          onChange({ ...data, cultural_priorities: priorities.filter((p: string) => p !== priority.id) });
                        }
                      }}
                    />
                    <div>
                      <Label htmlFor={priority.id} className="font-medium cursor-pointer">{priority.label}</Label>
                      <p className="text-sm text-gray-600">{priority.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating Your Investment Profile...
                </div>
              ) : (
                'Complete Profile & See Recommendations'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}