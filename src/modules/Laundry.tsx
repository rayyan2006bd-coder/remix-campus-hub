import { useState } from 'react';
import { WashingMachine, Wind, Check } from 'lucide-react';
import { Card, Badge, SectionTitle, Button, Segmented } from '../design/ui';
import { buildMachines } from '../lib/mock-data';
import { useClock } from '../lib/useClock';
import { cn, pad2 } from '../lib/utils';
import type { Machine } from '../types';

type Slot = 'morning' | 'afternoon' | 'evening';
const slotMeta: Record<Slot, string> = { morning: 'Morning · 7–12', afternoon: 'Afternoon · 12–5', evening: 'Evening · 5–10' };
const CYCLE_MIN = 45;

export function Laundry() {
  const now = useClock();
  const [machines, setMachines] = useState<Machine[]>(() => buildMachines());
  const [picked, setPicked] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot>('morning');

  const start = () => {
    if (!picked) return;
    setMachines((ms) => ms.map((m) => (m.id === picked ? { ...m, busyUntil: Date.now() + CYCLE_MIN * 60 * 1000 } : m)));
    setPicked(null);
  };

  const washers = machines.filter((m) => m.kind === 'Washer');
  const dryers = machines.filter((m) => m.kind === 'Dryer');

  return (
    <div className="space-y-6">
      <SectionTitle title="Laundry booker" subtitle="Reserve a machine and track your cycle" />

      <MachineRow title="Washers" icon={WashingMachine} machines={washers} picked={picked} onPick={setPicked} now={now} />
      <MachineRow title="Dryers" icon={Wind} machines={dryers} picked={picked} onPick={setPicked} now={now} />

      <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-soft">Time slot</p>
          <Segmented value={slot} onChange={setSlot} options={(Object.keys(slotMeta) as Slot[]).map((s) => ({ value: s, label: slotMeta[s].split(' · ')[0] }))} />
        </div>
        <Button disabled={!picked} onClick={start} icon={<Check size={16} />}>
          {picked ? `Start ${picked} · ${slotMeta[slot].split(' · ')[0]}` : 'Select a machine'}
        </Button>
      </Card>
    </div>
  );
}

function MachineRow({ title, icon: Icon, machines, picked, onPick, now }: { title: string; icon: typeof WashingMachine; machines: Machine[]; picked: string | null; onPick: (id: string | null) => void; now: Date }) {
  return (
    <div>
      <p className="mb-2.5 text-sm font-medium text-ink">{title}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {machines.map((m) => {
          const busy = m.busyUntil != null && m.busyUntil > now.getTime();
          const remainingMs = busy ? m.busyUntil! - now.getTime() : 0;
          const pct = busy ? 100 - (remainingMs / (CYCLE_MIN * 60 * 1000)) * 100 : 0;
          const mins = Math.floor(remainingMs / 60000);
          const secs = Math.floor((remainingMs % 60000) / 1000);
          const isPicked = picked === m.id;

          return (
            <button
              key={m.id}
              disabled={busy}
              onClick={() => onPick(isPicked ? null : m.id)}
              className={cn(
                'relative flex flex-col items-center gap-2 rounded-lg border p-4 transition-all',
                busy && 'cursor-not-allowed border-line bg-canvas',
                !busy && isPicked && 'border-accent bg-accent-soft',
                !busy && !isPicked && 'border-line bg-surface hover:border-accent/50',
              )}
            >
              {busy ? (
                <>
                  <CycleRing pct={pct} icon={Icon} />
                  <span className="font-mono text-sm font-600 tabular text-ink">{pad2(mins)}:{pad2(secs)}</span>
                  <Badge tone="warn">Running</Badge>
                </>
              ) : (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-canvas text-accent"><Icon size={22} /></div>
                  <span className="font-mono text-sm font-600 tabular text-ink">{m.id}</span>
                  <Badge tone={isPicked ? 'accent' : 'success'}>{isPicked ? 'Selected' : 'Free'}</Badge>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CycleRing({ pct, icon: Icon }: { pct: number; icon: typeof WashingMachine }) {
  const r = 21;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid h-12 w-12 place-items-center">
      <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="rgb(var(--line))" strokeWidth="4" />
        <circle cx="24" cy="24" r={r} fill="none" stroke="rgb(var(--warn))" strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100} />
      </svg>
      <Icon size={18} className="absolute text-warn" />
    </div>
  );
}
