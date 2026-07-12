import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bus, Ticket, ArrowRight } from 'lucide-react';
import { Card, Badge, SectionTitle, Button, Modal } from '../design/ui';
import { routes } from '../lib/mock-data';
import { uid } from '../lib/utils';
import type { ShuttleRoute } from '../types';

// Deterministic pseudo-QR from a seed string.
function qrCells(seed: string, n = 11): boolean[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < n * n; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    cells.push(((h >> 16) & 1) === 1);
  }
  return cells;
}

export function Transit() {
  const [ticketFor, setTicketFor] = useState<ShuttleRoute | null>(null);
  const [ticketId] = useState(() => uid().toUpperCase());

  return (
    <div className="space-y-5">
      <SectionTitle title="Transit & shuttles" subtitle="Live campus shuttle countdowns" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {routes.map((r) => (
          <Card key={r.id} className="flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ backgroundColor: `rgb(${r.color} / 0.12)`, color: `rgb(${r.color})` }}>
                <Bus size={18} />
              </span>
              <Badge tone="neutral">every {r.headwayMin}m</Badge>
            </div>
            <h3 className="mt-3 font-display text-base font-600 text-ink">{r.name}</h3>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-600 tabular text-ink">{r.nextInMin}</span>
              <span className="text-sm text-ink-muted">min away</span>
            </div>
            <Button variant="secondary" size="sm" className="mt-4" icon={<Ticket size={15} />} onClick={() => setTicketFor(r)}>
              Generate ticket
            </Button>
          </Card>
        ))}
      </div>

      <Modal open={!!ticketFor} onClose={() => setTicketFor(null)} title="Boarding pass">
        {ticketFor && <BoardingPass route={ticketFor} ticketId={ticketId} />}
      </Modal>
    </div>
  );
}

function BoardingPass({ route, ticketId }: { route: ShuttleRoute; ticketId: string }) {
  const cells = useMemo(() => qrCells(ticketId + route.id), [ticketId, route.id]);
  const bars = useMemo(() => Array.from({ length: 42 }, (_, i) => ((i * 7) % 5) + 1), []);

  return (
    <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="overflow-hidden rounded-lg border border-line">
      <div className="flex items-center justify-between px-5 py-4 text-accent-ink" style={{ backgroundColor: `rgb(${route.color})` }}>
        <div>
          <p className="text-2xs uppercase tracking-widest opacity-80">Campus Shuttle</p>
          <p className="font-display text-lg font-700">{route.name}</p>
        </div>
        <Bus size={26} className="opacity-90" />
      </div>

      <div className="grid grid-cols-2 gap-3 border-b border-dashed border-line px-5 py-4 text-sm">
        <div><p className="text-2xs uppercase tracking-wide text-ink-soft">Departs in</p><p className="font-mono text-lg font-600 tabular text-ink">{route.nextInMin} min</p></div>
        <div><p className="text-2xs uppercase tracking-wide text-ink-soft">Seat</p><p className="font-mono text-lg font-600 tabular text-ink">GA</p></div>
        <div><p className="text-2xs uppercase tracking-wide text-ink-soft">Pass ID</p><p className="font-mono text-sm tabular text-ink">{ticketId}</p></div>
        <div><p className="text-2xs uppercase tracking-wide text-ink-soft">Zone</p><p className="font-mono text-sm tabular text-ink">All-campus</p></div>
      </div>

      <div className="flex items-center gap-5 px-5 py-5">
        <div className="grid shrink-0 rounded-md bg-white p-2" style={{ gridTemplateColumns: 'repeat(11, 1fr)', width: 108 }}>
          {cells.map((on, i) => <span key={i} className="aspect-square" style={{ backgroundColor: on ? '#111' : 'transparent' }} />)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex h-12 items-end gap-[2px]">
            {bars.map((h, i) => <span key={i} className="flex-1 bg-ink" style={{ height: `${h * 20}%` }} />)}
          </div>
          <p className="mt-2 font-mono text-2xs tracking-[0.3em] text-ink-muted">{ticketId} · VALID TODAY</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 border-t border-line py-2.5 text-xs text-ink-muted">
        Scan at the door <ArrowRight size={13} />
      </div>
    </motion.div>
  );
}
