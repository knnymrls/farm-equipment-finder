'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FarmProfile, CROP_OPTIONS, PAIN_POINT_OPTIONS, EQUIPMENT_CATEGORIES } from '@/lib/farmProfile';
import { ChevronRight, ChevronLeft, Check, Sprout } from 'lucide-react';
import { useFarmProfile } from '@/contexts/FarmProfileContext';

const STEPS = [
  { id: 1, title: 'Farm Basics', description: 'Tell us about your operation' },
  { id: 2, title: 'Current Equipment', description: 'What do you currently use?' },
  { id: 3, title: 'Challenges & Goals', description: 'What are your priorities?' },
  { id: 4, title: 'Preferences', description: 'Help us personalize your experience' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, setProfile } = useFarmProfile();
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<Partial<FarmProfile>>({
    farmName: '',
    location: { city: '', state: '' },
    acreage: 0,
    primaryCrops: [],
    operationType: 'crop',
    currentEquipment: {},
    painPoints: [],
    plannedPurchases: [],
    farmGoals: '',
  });

  // Keep raw input strings for equipment fields
  const [equipmentInputs, setEquipmentInputs] = useState({
    tractors: '',
    combines: '',
    other: '',
    brands: '',
  });

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Make sure all equipment inputs are synced to formData
    const finalFormData = {
      ...formData,
      currentEquipment: {
        ...formData.currentEquipment,
        tractors: equipmentInputs.tractors.split(',').map(s => s.trim()).filter(Boolean),
        combines: equipmentInputs.combines.split(',').map(s => s.trim()).filter(Boolean),
        other: equipmentInputs.other.split(',').map(s => s.trim()).filter(Boolean),
      },
      preferredBrands: equipmentInputs.brands.split(',').map(s => s.trim()).filter(Boolean),
    };

    try {
      const response = await fetch('/api/farm-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalFormData),
      });

      const data = await response.json();

      if (data.success) {
        // Save to global context (which also saves to localStorage)
        setProfile(data.profile);

        // Redirect to main chat with a welcome message
        router.push('/?welcome=true');
      } else {
        alert('Failed to save profile. Please try again.');
      }
    } catch (error) {
      console.error('Onboarding error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleSelection = <T extends string>(arr: T[] = [], item: T): T[] => {
    if (arr.includes(item)) {
      return arr.filter(i => i !== item);
    }
    return [...arr, item];
  };

  const isStepComplete = () => {
    switch (currentStep) {
      case 1:
        return formData.farmName && formData.location?.city && formData.location?.state && formData.acreage;
      case 2:
        return true; // Optional
      case 3:
        return formData.painPoints && formData.painPoints.length > 0;
      case 4:
        return true; // Optional
      default:
        return false;
    }
  };

  // Check if returning user (editing profile) and load existing data
  useEffect(() => {
    if (profile) {
      setShowWelcome(false);
      // Pre-fill form with existing profile data
      setFormData(profile);

      // Pre-fill raw input strings
      setEquipmentInputs({
        tractors: profile.currentEquipment?.tractors?.join(', ') || '',
        combines: profile.currentEquipment?.combines?.join(', ') || '',
        other: profile.currentEquipment?.other?.join(', ') || '',
        brands: profile.preferredBrands?.join(', ') || '',
      });
    }
  }, [profile]);

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-blue-500 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
              <Sprout className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-3xl mb-2">Welcome to FarmAssist AI</CardTitle>
            <CardDescription className="text-base">
              Your personalized farm advisor powered by AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-center text-muted-foreground">
              FarmAssist helps you make smarter decisions about equipment purchases, operations, and farm management.
            </p>

            <div className="grid gap-4">
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-green-500/10 h-fit">
                  <Check className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Personalized Equipment Recommendations</p>
                  <p className="text-sm text-muted-foreground">Get suggestions tailored to your farm's size, crops, and budget</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-green-500/10 h-fit">
                  <Check className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Total Cost of Ownership Analysis</p>
                  <p className="text-sm text-muted-foreground">See the complete picture: purchase, financing, fuel, and maintenance</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-green-500/10 h-fit">
                  <Check className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Industry Insights & Trends</p>
                  <p className="text-sm text-muted-foreground">Discover what farms like yours are doing and stay ahead</p>
                </div>
              </div>
            </div>

            <Button onClick={() => setShowWelcome(false)} className="w-full" size="lg">
              Get Started
              <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-blue-50 dark:from-gray-900 dark:via-background dark:to-gray-900">
      <div className="container max-w-3xl mx-auto py-12 px-4">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {STEPS.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep > step.id
                        ? 'bg-green-500 text-white'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                  </div>
                  <p className="text-xs mt-2 text-center font-medium hidden sm:block">{step.title}</p>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded transition-colors ${
                      currentStep > step.id ? 'bg-green-500' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{STEPS[currentStep - 1].title}</CardTitle>
            <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Farm Basics */}
            {currentStep === 1 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block">Farm Name *</label>
                  <Input
                    placeholder="e.g., Johnson Family Farms"
                    value={formData.farmName}
                    onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">City *</label>
                    <Input
                      placeholder="e.g., Des Moines"
                      value={formData.location?.city || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          location: { ...(formData.location || { city: '', state: '' }), city: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">State *</label>
                    <Input
                      placeholder="e.g., Iowa"
                      value={formData.location?.state || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          location: { ...(formData.location || { city: '', state: '' }), state: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Total Acreage *</label>
                  <Input
                    type="number"
                    placeholder="e.g., 2000"
                    value={formData.acreage || ''}
                    onChange={(e) => setFormData({ ...formData, acreage: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Primary Crops (select all that apply)</label>
                  <div className="flex flex-wrap gap-2">
                    {CROP_OPTIONS.map((crop) => (
                      <Badge
                        key={crop}
                        variant={formData.primaryCrops?.includes(crop) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            primaryCrops: toggleSelection(formData.primaryCrops, crop),
                          })
                        }
                      >
                        {crop}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Operation Type</label>
                  <div className="flex flex-wrap gap-2">
                    {(['crop', 'livestock', 'mixed', 'specialty'] as const).map((type) => (
                      <Badge
                        key={type}
                        variant={formData.operationType === type ? 'default' : 'outline'}
                        className="cursor-pointer capitalize"
                        onClick={() => setFormData({ ...formData, operationType: type })}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Step 2: Current Equipment */}
            {currentStep === 2 && (
              <>
                <p className="text-sm text-muted-foreground">
                  This helps us understand your current setup and make better recommendations.
                </p>

                <div>
                  <label className="text-sm font-medium mb-2 block">Tractors</label>
                  <Input
                    placeholder="e.g., John Deere 8R 370, Case IH Magnum 340"
                    value={equipmentInputs.tractors}
                    onChange={(e) => setEquipmentInputs({ ...equipmentInputs, tractors: e.target.value })}
                    onBlur={(e) =>
                      setFormData({
                        ...formData,
                        currentEquipment: {
                          ...formData.currentEquipment,
                          tractors: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                        },
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Combines</label>
                  <Input
                    placeholder="e.g., John Deere S780"
                    value={equipmentInputs.combines}
                    onChange={(e) => setEquipmentInputs({ ...equipmentInputs, combines: e.target.value })}
                    onBlur={(e) =>
                      setFormData({
                        ...formData,
                        currentEquipment: {
                          ...formData.currentEquipment,
                          combines: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                        },
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Planters & Other Equipment</label>
                  <Input
                    placeholder="e.g., 24-row planter, sprayer, etc."
                    value={equipmentInputs.other}
                    onChange={(e) => setEquipmentInputs({ ...equipmentInputs, other: e.target.value })}
                    onBlur={(e) =>
                      setFormData({
                        ...formData,
                        currentEquipment: {
                          ...formData.currentEquipment,
                          other: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                        },
                      })
                    }
                  />
                </div>
              </>
            )}

            {/* Step 3: Challenges & Goals */}
            {currentStep === 3 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block">Key Challenges (select all that apply) *</label>
                  <div className="flex flex-wrap gap-2">
                    {PAIN_POINT_OPTIONS.map((pain) => (
                      <Badge
                        key={pain}
                        variant={formData.painPoints?.includes(pain) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            painPoints: toggleSelection(formData.painPoints, pain),
                          })
                        }
                      >
                        {pain}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Planning to Purchase</label>
                  <div className="flex flex-wrap gap-2">
                    {EQUIPMENT_CATEGORIES.map((cat) => (
                      <Badge
                        key={cat}
                        variant={formData.plannedPurchases?.includes(cat) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            plannedPurchases: toggleSelection(formData.plannedPurchases, cat),
                          })
                        }
                      >
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Farm Goals & Priorities</label>
                  <textarea
                    className="w-full min-h-[100px] p-3 border rounded-md text-sm"
                    placeholder="Tell us about your goals... (e.g., reduce fuel costs, increase efficiency, adopt precision agriculture)"
                    value={formData.farmGoals}
                    onChange={(e) => setFormData({ ...formData, farmGoals: e.target.value })}
                  />
                </div>
              </>
            )}

            {/* Step 4: Preferences */}
            {currentStep === 4 && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block">Purchase Budget (if known)</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'under-50k',
                      '50k-100k',
                      '100k-250k',
                      '250k-500k',
                      'over-500k',
                    ].map((budget) => (
                      <Badge
                        key={budget}
                        variant={formData.purchaseBudget === budget ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => setFormData({ ...formData, purchaseBudget: budget as any })}
                      >
                        ${budget.replace(/-/g, ' - ').replace('k', 'K').replace('over', 'Over')}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Preferred Brands (optional)</label>
                  <Input
                    placeholder="e.g., John Deere, Case IH, New Holland"
                    value={equipmentInputs.brands}
                    onChange={(e) => setEquipmentInputs({ ...equipmentInputs, brands: e.target.value })}
                    onBlur={(e) =>
                      setFormData({
                        ...formData,
                        preferredBrands: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Service Radius (miles)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 50"
                    value={formData.serviceRadius || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, serviceRadius: parseInt(e.target.value) || undefined })
                    }
                  />
                </div>
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>

              {currentStep < STEPS.length ? (
                <Button onClick={handleNext} disabled={!isStepComplete()}>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isSubmitting || !isStepComplete()}>
                  {isSubmitting ? 'Saving...' : 'Complete Setup'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
