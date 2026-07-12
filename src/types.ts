// Central type definitions, declared early and shared across modules.

export type ModuleId =
  | 'overview'
  | 'accommodation'
  | 'storage'
  | 'safety'
  | 'career'
  | 'transit'
  | 'protein'
  | 'marketplace'
  | 'laundry';

export type Tone = 'neutral' | 'accent' | 'success' | 'warn' | 'danger';

// --- Accommodation ---
export interface Listing {
  id: string;
  name: string;
  kind: 'Dorm' | 'Apartment' | 'Studio' | 'Shared house';
  pricePerMonth: number;
  distanceKm: number;
  rating: number;
  amenities: { wifi: boolean; gym: boolean; kitchen: boolean; laundry: boolean; parking: boolean };
}

// --- Storage lockers ---
export type LockerStatus = 'available' | 'booked' | 'maintenance';
export type LockerType = 'Standard' | 'Cold' | 'XL';
export interface Locker {
  id: string;
  type: LockerType;
  status: LockerStatus;
}

// --- Career ---
export type ApplicationStage = 'saved' | 'applied' | 'interviewing' | 'offer';
export interface JobPosting {
  id: string;
  role: string;
  company: string;
  location: string;
  salaryLow: number;
  salaryHigh: number;
  stage: ApplicationStage;
}

// --- Transit ---
export interface ShuttleRoute {
  id: string;
  name: string;
  color: string;
  headwayMin: number; // minutes between departures
  nextInMin: number;
}

// --- Protein tracker ---
export interface MealEntry {
  id: string;
  name: string;
  protein: number;
  loggedAt: number; // epoch ms
}

// --- Marketplace ---
export type Condition = 'Like new' | 'Good' | 'Fair';
export type Category = 'Textbooks' | 'Electronics' | 'Furniture' | 'Misc';
export interface Listing2 {
  id: string;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  seller: string;
}

// --- Laundry ---
export type MachineKind = 'Washer' | 'Dryer';
export interface Machine {
  id: string;
  kind: MachineKind;
  index: number;
  busyUntil: number | null; // epoch ms, or null if free
}
