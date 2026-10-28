export type City = 'accra' | 'lagos';

export type BackgroundId = 'street_hustler' | 'university_grad' | 'apprentice' | 'nepo_baby';

export interface Background {
  id: BackgroundId;
  title: string;
  subtitle: string;
  description: string;
  startingCash: { accra: number; lagos: number };
  startingHealth: number;
  startingHappiness: number;
  startingCred: number;
  startingSmarts: number;
  traits: string[];
}

export interface Neighborhood {
  id: string;
  city: City;
  name: string;
  tier: 'low' | 'mid' | 'high' | 'elite';
  rentPerMonth: number;
  vibe: string;
  credBonus: number;
}

export type JobCategory = 'street' | 'trade' | 'corporate' | 'tech' | 'creative' | 'elite';

export interface Job {
  id: string;
  city?: City; // if undefined, available in both
  title: string;
  category: JobCategory;
  salary: { accra: number; lagos: number };
  reqSmarts: number;
  reqCred: number;
  energyCost: number;
  description: string;
  promotionTo?: string;
}

export type AssetType = 'tech' | 'power' | 'vehicle' | 'property' | 'business';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  city?: City;
  cost: { accra: number; lagos: number };
  upkeep: { accra: number; lagos: number };
  passiveIncome: { accra: number; lagos: number };
  healthBonus?: number;
  happinessBonus?: number;
  credBonus?: number;
  description: string;
  iconName: string;
}

export interface StatDelta {
  cash?: number;
  bank?: number;
  health?: number;
  energy?: number;
  happiness?: number;
  cred?: number;
  smarts?: number;
}

export interface EventOption {
  text: string;
  outcomeText: string;
  statChanges: StatDelta;
  requires?: {
    cash?: number;
    smarts?: number;
    cred?: number;
    hasItem?: string;
  };
}

export interface LifeEvent {
  id: string;
  title: string;
  city: 'accra' | 'lagos' | 'both';
  category: 'street' | 'career' | 'relationship' | 'cultural' | 'crisis' | 'luck';
  description: string;
  options: EventOption[];
}

export interface LogEntry {
  id: string;
  age: number;
  month: number;
  year: number;
  message: string;
  type: 'event' | 'work' | 'purchase' | 'health' | 'achievement' | 'milestone';
  statSummary?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Character {
  name: string;
  city: City;
  gender: 'male' | 'female' | 'nonbinary';
  background: BackgroundId;
  age: number;
  month: number; // 1 to 12
  year: number;
  neighborhoodId: string;
  
  // Core stats (0-100)
  health: number;
  energy: number;
  happiness: number;
  streetCred: number;
  smarts: number;

  // Financials
  cash: number;
  bankSavings: number;
  debt: number;

  // Career & Status
  currentJobId: string | null;
  experienceMonths: number;
  reputationTitle: string;
  japaProgress: number; // 0 to 100 towards relocation visa

  // Possessions
  ownedAssetIds: string[];
  hasGenerator: boolean;
  hasCar: boolean;
  hasPassport: boolean;

  // Records
  monthsSurvived: number;
  totalEarned: number;
  isGameOver: boolean;
  gameOverReason?: string;
}
