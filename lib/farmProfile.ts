export interface FarmProfile {
  id: string;
  createdAt: string;
  updatedAt: string;

  // Basic Info
  farmName: string;
  location: {
    city: string;
    state: string;
    zip?: string;
  };

  // Farm Details
  acreage: number;
  primaryCrops: string[]; // e.g., ["Corn", "Soybeans", "Wheat"]
  operationType: 'crop' | 'livestock' | 'mixed' | 'specialty';

  // Current Equipment
  currentEquipment: {
    tractors?: string[];
    combines?: string[];
    planters?: string[];
    other?: string[];
  };

  // Pain Points & Needs
  painPoints: string[]; // e.g., ["High fuel costs", "Equipment downtime", "Labor shortage"]
  plannedPurchases: string[]; // e.g., ["New combine", "Precision planting system"]

  // Financial Context
  annualRevenue?: 'under-100k' | '100k-500k' | '500k-1m' | '1m-5m' | 'over-5m';
  purchaseBudget?: 'under-50k' | '50k-100k' | '100k-250k' | '250k-500k' | 'over-500k';

  // Preferences
  preferredBrands?: string[];
  serviceRadius?: number; // miles willing to travel for dealer

  // User Context for AI
  farmGoals?: string; // Free-form text about what they want to achieve
}

export const CROP_OPTIONS = [
  'Corn',
  'Soybeans',
  'Wheat',
  'Cotton',
  'Rice',
  'Hay',
  'Alfalfa',
  'Vegetables',
  'Fruits',
  'Other'
];

export const PAIN_POINT_OPTIONS = [
  'High fuel costs',
  'Equipment downtime',
  'Labor shortage',
  'Maintenance costs',
  'Technology adoption',
  'Financing challenges',
  'Dealer service quality',
  'Parts availability',
  'Weather unpredictability',
  'Market volatility'
];

export const EQUIPMENT_CATEGORIES = [
  'Tractors',
  'Combines',
  'Planters',
  'Sprayers',
  'Tillage Equipment',
  'Hay Equipment',
  'Harvesting Equipment',
  'Precision Ag Technology'
];
