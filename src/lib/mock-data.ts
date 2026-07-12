import type { JobPosting, Listing, Listing2, Locker, Machine, MealEntry, ShuttleRoute } from '../types';
import { uid } from './utils';

export const listings: Listing[] = [
  { id: 'l1', name: 'Maple Court Residence', kind: 'Dorm', pricePerMonth: 9500, distanceKm: 0.3, rating: 4.2, amenities: { wifi: true, gym: true, kitchen: false, laundry: true, parking: false } },
  { id: 'l2', name: 'Birchwood Apartments', kind: 'Apartment', pricePerMonth: 21000, distanceKm: 1.4, rating: 4.6, amenities: { wifi: true, gym: true, kitchen: true, laundry: true, parking: true } },
  { id: 'l3', name: 'The Annex Studios', kind: 'Studio', pricePerMonth: 16500, distanceKm: 2.1, rating: 4.1, amenities: { wifi: true, gym: false, kitchen: true, laundry: false, parking: true } },
  { id: 'l4', name: 'Cedar Hall', kind: 'Dorm', pricePerMonth: 8800, distanceKm: 0.6, rating: 3.8, amenities: { wifi: true, gym: false, kitchen: false, laundry: true, parking: false } },
  { id: 'l5', name: 'Riverside Shared House', kind: 'Shared house', pricePerMonth: 13200, distanceKm: 3.2, rating: 4.4, amenities: { wifi: true, gym: false, kitchen: true, laundry: true, parking: true } },
  { id: 'l6', name: 'Elmgrove Commons', kind: 'Apartment', pricePerMonth: 26500, distanceKm: 0.9, rating: 4.8, amenities: { wifi: true, gym: true, kitchen: true, laundry: true, parking: true } },
];

export function buildLockers(): Locker[] {
  const out: Locker[] = [];
  const types = ['Standard', 'Cold', 'XL'] as const;
  for (let i = 0; i < 24; i++) {
    const type = types[i % 3];
    const roll = (i * 7) % 10;
    const status = roll < 6 ? 'available' : roll < 9 ? 'booked' : 'maintenance';
    out.push({ id: `L-${(i + 1).toString().padStart(2, '0')}`, type, status });
  }
  return out;
}

// salaryLow/High are a monthly stipend range in Taka.
export const jobs: JobPosting[] = [
  { id: 'j1', role: 'Frontend Engineering Intern', company: 'Northwind Labs', location: 'Remote', salaryLow: 18000, salaryHigh: 24000, stage: 'applied' },
  { id: 'j2', role: 'Data Analyst Co-op', company: 'Meridian Health', location: 'On-campus', salaryLow: 15000, salaryHigh: 20000, stage: 'interviewing' },
  { id: 'j3', role: 'Product Design Intern', company: 'Lumen Studio', location: 'Hybrid', salaryLow: 16000, salaryHigh: 22000, stage: 'saved' },
  { id: 'j4', role: 'Research Assistant', company: 'University Physics Dept.', location: 'On-campus', salaryLow: 10000, salaryHigh: 13000, stage: 'offer' },
  { id: 'j5', role: 'Backend Intern', company: 'Cobalt Systems', location: 'Remote', salaryLow: 19000, salaryHigh: 26000, stage: 'applied' },
];

export const routes: ShuttleRoute[] = [
  { id: 'r1', name: 'North Campus Express', color: '30 58 110', headwayMin: 10, nextInMin: 4 },
  { id: 'r2', name: 'West Dorm Loop', color: '21 128 92', headwayMin: 15, nextInMin: 9 },
  { id: 'r3', name: 'Downtown Connector', color: '176 116 12', headwayMin: 20, nextInMin: 14 },
];

export const meals: MealEntry[] = [
  { id: uid(), name: 'Greek yogurt & granola', protein: 18, loggedAt: Date.now() - 1000 * 60 * 60 * 5 },
  { id: uid(), name: 'Grilled chicken bowl', protein: 41, loggedAt: Date.now() - 1000 * 60 * 60 * 2 },
];
export const proteinGoal = 140;

// Trailing 7-day protein history for the chart.
export const proteinHistory = [
  { day: 'Mon', grams: 118 },
  { day: 'Tue', grams: 132 },
  { day: 'Wed', grams: 96 },
  { day: 'Thu', grams: 145 },
  { day: 'Fri', grams: 128 },
  { day: 'Sat', grams: 102 },
  { day: 'Sun', grams: 59 },
];

export const market: Listing2[] = [
  { id: 'm1', title: 'Calculus: Early Transcendentals (8th ed.)', category: 'Textbooks', condition: 'Good', price: 850, seller: 'Priya S.' },
  { id: 'm2', title: 'IKEA desk lamp — matte black', category: 'Furniture', condition: 'Like new', price: 650, seller: 'Marcus L.' },
  { id: 'm3', title: 'Logitech MX Master 3 mouse', category: 'Electronics', condition: 'Good', price: 4200, seller: 'Ana R.' },
  { id: 'm4', title: 'Mini fridge (1.7 cu ft)', category: 'Furniture', condition: 'Fair', price: 6500, seller: 'Devin K.' },
  { id: 'm5', title: 'Organic Chemistry model kit', category: 'Textbooks', condition: 'Like new', price: 1100, seller: 'Sam T.' },
  { id: 'm6', title: 'Noise-cancelling headphones', category: 'Electronics', condition: 'Good', price: 5800, seller: 'Yuki M.' },
];

export function buildMachines(): Machine[] {
  const out: Machine[] = [];
  for (let i = 1; i <= 4; i++) out.push({ id: `W${i}`, kind: 'Washer', index: i, busyUntil: i === 2 ? Date.now() + 1000 * 60 * 18 : null });
  for (let i = 1; i <= 4; i++) out.push({ id: `D${i}`, kind: 'Dryer', index: i, busyUntil: i === 1 ? Date.now() + 1000 * 60 * 32 : null });
  return out;
}
