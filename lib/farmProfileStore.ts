import { FarmProfile } from './farmProfile';

// Simple in-memory storage for demo purposes
// In production, this would be a database
const profiles = new Map<string, FarmProfile>();

export function saveFarmProfile(profile: FarmProfile): FarmProfile {
  const now = new Date().toISOString();
  const profileWithDates = {
    ...profile,
    updatedAt: now,
    createdAt: profile.createdAt || now,
  };

  profiles.set(profile.id, profileWithDates);
  return profileWithDates;
}

export function getFarmProfile(id: string): FarmProfile | null {
  return profiles.get(id) || null;
}

export function getAllProfiles(): FarmProfile[] {
  return Array.from(profiles.values());
}

export function deleteFarmProfile(id: string): boolean {
  return profiles.delete(id);
}

// Helper to generate farm context summary for AI
export function generateFarmContext(profile: FarmProfile): string {
  const parts = [
    `Farm: ${profile.farmName} in ${profile.location.city}, ${profile.location.state}`,
    `Size: ${profile.acreage} acres`,
    `Type: ${profile.operationType}`,
    `Primary crops: ${profile.primaryCrops.join(', ')}`,
  ];

  if (profile.currentEquipment.tractors?.length) {
    parts.push(`Current tractors: ${profile.currentEquipment.tractors.join(', ')}`);
  }

  if (profile.currentEquipment.combines?.length) {
    parts.push(`Current combines: ${profile.currentEquipment.combines.join(', ')}`);
  }

  if (profile.painPoints.length > 0) {
    parts.push(`Key challenges: ${profile.painPoints.join(', ')}`);
  }

  if (profile.plannedPurchases.length > 0) {
    parts.push(`Planning to purchase: ${profile.plannedPurchases.join(', ')}`);
  }

  if (profile.farmGoals) {
    parts.push(`Goals: ${profile.farmGoals}`);
  }

  if (profile.purchaseBudget) {
    parts.push(`Budget: ${profile.purchaseBudget.replace(/-/g, ' to ')}`);
  }

  return parts.join('\n');
}
