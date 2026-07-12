import { useMemo, useState } from 'react';
import { Snowflake, Package, Maximize, Thermometer, Droplets, Copy, Check } from 'lucide-react';
import { Card, Badge, SectionTitle, Button, Modal, Segmented } from '../design/ui';
import { buildLockers } from '../lib/mock-data';
import { cn, pad2 } from '../lib/utils';
import type { Locker, LockerType } from '../types';

const typeMeta: Record<LockerType, { icon: typeof Package; label: string }> = {
  Standard: { icon: Package, label: 'Standard' },
  Cold: { icon: Snowflake, label: 'Cold storage' },
  XL: { icon: Maximize, label: 'XL' },
};

function genCode() {
  return Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join('');
}

export function Storage() {
  const [lockers, setLockers] = useState<Locker[]>(() => buildLockers());
  const [typeFilter, setTypeFilter] = useState<LockerType | 'all'>('all');
  const [booking, setBooking] = useState<Locker | null>(null);
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);

  const shown = useMemo(() => (typeFilter === 'all' ? lockers : lockers.filter((l) => l.type === typeFilter)), [lockers, typeFilter]);
  const available = lockers.filter((l) => l.status === 'available').length;

  const openBooking = (l: Locker) => {
    setBooking(l);
    setCode(genCode());
    setCopied(false);
  };
  const confirm = () => {
    if (!booking) return;
    setLockers((ls) => ls.map((l) => (l.id === booking.id ? { ...l, status: 'booked' } : l)));
    setBooking(null);
  };

  // Deterministic-ish mock readings per locker.
  const reading = booking ? { temp: booking.type === 'Cold' ? 3.4 : 20.6, humidity: booking.type === 'Cold' ? 62 : 44 } : null;

  return (
    <div className="space-y-5">
      <SectionTitle title="Storage lockers" subtitle={`${available} available on campus right now`} action={
        <Segmented
          value={typeFilter}
          onChange={setTypeFilter}
          options={[{ value: 'all', label: 'All' }, { value: 'Standard', label: 'Standard' }, { value: 'Cold', label: 'Cold' }, { value: 'XL', label: 'XL' }]}
        />
      } />

      <div className="flex flex-wrap gap-3 text-xs text-ink-muted">
        <LegendDot className="bg-success" label="Available" />
        <LegendDot className="bg-ink-soft" label="Booked" />
        <LegendDot className="bg-warn" label="Maintenance" />
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
        {shown.map((l) => {
          const Icon = typeMeta[l.type].icon;
          const disabled = l.status !== 'available';
          return (
            <button
              key={l.id}
              disabled={disabled}
              onClick={() => openBooking(l)}
              className={cn(
                'flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border transition-all',
                l.status === 'available' && 'border-line bg-surface hover:border-accent hover:shadow-card',
                l.status === 'booked' && 'cursor-not-allowed border-line bg-canvas opacity-60',
                l.status === 'maintenance' && 'cursor-not-allowed border-warn/30 bg-warn/5',
              )}
            >
              <Icon size={18} className={l.status === 'available' ? 'text-accent' : l.status === 'maintenance' ? 'text-warn' : 'text-ink-soft'} />
              <span className="font-mono text-xs font-500 tabular text-ink">{l.id}</span>
              <span className="text-2xs text-ink-soft">{l.type}</span>
            </button>
          );
        })}
      </div>

      <Modal open={!!booking} onClose={() => setBooking(null)} title={`Reserve locker ${booking?.id ?? ''}`}>
        {booking && reading && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <Badge tone="accent">{typeMeta[booking.type].label}</Badge>
              <Badge tone="success">Available</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Card className="flex items-center gap-3 p-4">
                <Thermometer size={20} className="text-accent" />
                <div>
                  <p className="text-2xs uppercase tracking-wide text-ink-soft">Temperature</p>
                  <p className="font-mono text-lg font-600 tabular text-ink">{reading.temp}°C</p>
                </div>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <Droplets size={20} className="text-accent" />
                <div>
                  <p className="text-2xs uppercase tracking-wide text-ink-soft">Humidity</p>
                  <p className="font-mono text-lg font-600 tabular text-ink">{reading.humidity}%</p>
                </div>
              </Card>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-ink-soft">Your access code</p>
              <div className="flex items-center justify-between rounded-lg border border-dashed border-accent/40 bg-accent-soft px-4 py-3">
                <span className="font-mono text-2xl font-600 tracking-[0.3em] text-accent">{code.split('').map((d) => d).join('')}</span>
                <button
                  onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); }}
                  className="flex items-center gap-1.5 text-sm text-accent hover:opacity-80"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-ink-muted">Enter this PIN at the locker keypad. Valid until {pad2(new Date().getHours() + 4)}:00.</p>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setBooking(null)}>Cancel</Button>
              <Button onClick={confirm}>Confirm reservation</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function LegendDot({ className, label }: { className: string; label: string }) {
  return <span className="flex items-center gap-1.5"><span className={cn('h-2.5 w-2.5 rounded-full', className)} />{label}</span>;
}
