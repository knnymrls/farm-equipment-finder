'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useFarmProfile } from '@/contexts/FarmProfileContext';
import { Tractor, MapPin, Sprout, DollarSign, Settings, Edit } from 'lucide-react';

export default function MyFarmPage() {
  const router = useRouter();
  const { profile, isLoading } = useFarmProfile();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-muted-foreground">Loading farm profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <p className="text-muted-foreground">No farm profile found.</p>
        <Button onClick={() => router.push('/onboarding')}>Create Farm Profile</Button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col h-screen w-full overflow-hidden">
      {/* Header */}
      <div className="border-b p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <div>
            <h1 className="text-lg font-semibold">My Farm</h1>
            <p className="text-xs text-muted-foreground">View and manage your farm profile</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => router.push('/onboarding')}>
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Farm Header */}
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-3xl mb-2">{profile.farmName}</CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{profile.location.city}, {profile.location.state}</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-lg px-4 py-2">
                  {profile.acreage.toLocaleString()} acres
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Farm Details Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Operation Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="h-5 w-5" />
                  Operation Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Operation Type</p>
                  <Badge variant="secondary" className="capitalize">
                    {profile.operationType}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Primary Crops</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.primaryCrops.map((crop) => (
                      <Badge key={crop} variant="outline">{crop}</Badge>
                    ))}
                  </div>
                </div>

                {profile.preferredBrands && profile.preferredBrands.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Preferred Brands</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.preferredBrands.map((brand) => (
                        <Badge key={brand} variant="outline">{brand}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Financial Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Financial Context
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.purchaseBudget && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Purchase Budget</p>
                    <Badge variant="secondary">
                      ${profile.purchaseBudget.replace(/-/g, ' - ').replace('k', 'K').replace('over', 'Over')}
                    </Badge>
                  </div>
                )}

                {profile.serviceRadius && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Service Radius</p>
                    <Badge variant="outline">{profile.serviceRadius} miles</Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Current Equipment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tractor className="h-5 w-5" />
                Current Equipment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {profile.currentEquipment.tractors && profile.currentEquipment.tractors.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Tractors</p>
                    <ul className="space-y-1">
                      {profile.currentEquipment.tractors.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {profile.currentEquipment.combines && profile.currentEquipment.combines.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Combines</p>
                    <ul className="space-y-1">
                      {profile.currentEquipment.combines.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {profile.currentEquipment.other && profile.currentEquipment.other.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Other Equipment</p>
                    <ul className="space-y-1">
                      {profile.currentEquipment.other.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Challenges & Goals */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Key Challenges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.painPoints.map((pain) => (
                    <Badge key={pain} variant="outline">{pain}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Planned Purchases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.plannedPurchases.map((purchase) => (
                    <Badge key={purchase} variant="secondary">{purchase}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Farm Goals */}
          {profile.farmGoals && (
            <Card>
              <CardHeader>
                <CardTitle>Farm Goals & Priorities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{profile.farmGoals}</p>
              </CardContent>
            </Card>
          )}

          {/* Profile Metadata */}
          <div className="text-center text-xs text-muted-foreground pt-4 border-t">
            <p>Profile ID: {profile.id}</p>
            <p>Last updated: {new Date(profile.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
