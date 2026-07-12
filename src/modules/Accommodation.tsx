import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, MapPin, Wifi, Dumbbell, ChefHat, WashingMachine, Car, X, Check } from 'lucide-react';
import { Card, Badge, SectionTitle, Button, Field } from '../design/ui';
import { listings } from '../lib/mock-data';
import { money, cn } from '../lib/utils';
import type { Listing } from '../types';

const amenityMeta = [
  { key: 'wifi', label: 'WiFi', icon: Wifi },
  { key: 'gym', label: 'Gym', icon: Dumbbell },
  { key: 'kitchen', label: 'Kitchen', icon: ChefHat },
  { key: 'laundry', label: 'Laundry', icon: WashingMachine },
  { key: 'parking', label: 'Parking', icon: Car },
] as const;

export function Accommodation() {
  const [maxPrice, setMaxPrice] = useState(27000);
  const [maxDist, setMaxDist] = useState(4);
  const [minRating, setMinRating] = useState(0);
  const [compare, setCompare] = useState<string[]>([]);

  const filtered = useMemo(
    () => listings.filter((l) => l.pricePerMonth <= maxPrice && l.distanceKm <= maxDist && l.rating >= minRating),
    [maxPrice, maxDist, minRating],
  );
  const selected = listings.filter((l) => compare.includes(l.id));

  const toggle = (id: string) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));

  return (
    <div className="space-y-5 pb-24">
      <SectionTitle title="Housing" subtitle={`${filtered.length} of ${listings.length} listings match your filters`} />

      {/* Filters */}
      <Card className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-3">
        <Field label={`Max rent · ${money(maxPrice)}`}>
          <input type="range" min={8000} max={27000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="accent-accent" />
        </Field>
        <Field label={`Distance · ≤ ${maxDist} km`}>
          <input type="range" min={0.5} max={4} step={0.1} value={maxDist} onChange={(e) => setMaxDist(+e.target.value)} className="accent-accent" />
        </Field>
        <Field label={`Rating · ≥ ${minRating.toFixed(1)}★`}>
          <input type="range" min={0} max={5} step={0.1} value={minRating} onChange={(e) => setMinRating(+e.target.value)} className="accent-accent" />
        </Field>
      </Card>

      {/* Listings */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((l) => (
          <ListingCard key={l.id} listing={l} checked={compare.includes(l.id)} onToggle={() => toggle(l.id)} disabled={!compare.includes(l.id) && compare.length >= 3} />
        ))}
      </div>

      {/* Sticky compare panel */}
      <AnimatePresence>
        {selected.length > 0 && <ComparePanel selected={selected} onClear={() => setCompare([])} onRemove={toggle} />}
      </AnimatePresence>
    </div>
  );
}

function ListingCard({ listing, checked, onToggle, disabled }: { listing: Listing; checked: boolean; onToggle: () => void; disabled: boolean }) {
  return (
    <Card className={cn('flex flex-col p-5 transition-colors', checked && 'border-accent ring-1 ring-accent')}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-600 text-ink">{listing.name}</h3>
          </div>
          <Badge tone="neutral" className="mt-1">{listing.kind}</Badge>
        </div>
        <label className={cn('flex cursor-pointer select-none items-center gap-1.5 text-xs font-medium', disabled ? 'cursor-not-allowed text-ink-soft' : 'text-ink-muted')}>
          <span className={cn('grid h-5 w-5 place-items-center rounded border', checked ? 'border-accent bg-accent text-accent-ink' : 'border-line')}>
            {checked && <Check size={13} />}
          </span>
          Compare
          <input type="checkbox" className="sr-only" checked={checked} onChange={onToggle} disabled={disabled} />
        </label>
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-mono text-2xl font-600 tabular text-ink">{money(listing.pricePerMonth)}</span>
        <span className="text-sm text-ink-muted">/ month</span>
      </div>

      <div className="mt-3 flex items-center gap-4 text-sm text-ink-muted">
        <span className="flex items-center gap-1"><Star size={14} className="fill-warn text-warn" /> {listing.rating.toFixed(1)}</span>
        <span className="flex items-center gap-1"><MapPin size={14} /> {listing.distanceKm} km</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {amenityMeta.map((a) => {
          const has = listing.amenities[a.key];
          const Icon = a.icon;
          return (
            <span key={a.key} className={cn('inline-flex items-center gap-1 rounded-sm px-2 py-1 text-2xs', has ? 'bg-accent-soft text-accent' : 'bg-canvas text-ink-soft line-through')}>
              <Icon size={12} /> {a.label}
            </span>
          );
        })}
      </div>
    </Card>
  );
}

function ComparePanel({ selected, onClear, onRemove }: { selected: Listing[]; onClear: () => void; onRemove: (id: string) => void }) {
  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 120, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-raised shadow-pop"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-display text-sm font-600 text-ink">Comparing {selected.length} {selected.length === 1 ? 'place' : 'places'}</p>
          <Button variant="ghost" size="sm" onClick={onClear}>Clear all</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-soft">
                <th className="pb-2 font-medium">Property</th>
                <th className="pb-2 font-medium">Rent</th>
                <th className="pb-2 font-medium">Distance</th>
                <th className="pb-2 font-medium">Rating</th>
                {amenityMeta.map((a) => <th key={a.key} className="pb-2 font-medium">{a.label}</th>)}
                <th />
              </tr>
            </thead>
            <tbody>
              {selected.map((l) => (
                <tr key={l.id} className="border-t border-line">
                  <td className="py-2.5 pr-4 font-medium text-ink">{l.name}</td>
                  <td className="py-2.5 pr-4 font-mono tabular">{money(l.pricePerMonth)}</td>
                  <td className="py-2.5 pr-4 tabular">{l.distanceKm} km</td>
                  <td className="py-2.5 pr-4 tabular">{l.rating.toFixed(1)}★</td>
                  {amenityMeta.map((a) => (
                    <td key={a.key} className="py-2.5 pr-4">
                      {l.amenities[a.key] ? <Check size={15} className="text-success" /> : <X size={15} className="text-ink-soft" />}
                    </td>
                  ))}
                  <td className="py-2.5">
                    <button onClick={() => onRemove(l.id)} className="text-ink-soft hover:text-danger" aria-label="Remove"><X size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
