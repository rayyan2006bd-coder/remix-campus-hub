import { useMemo, useState } from 'react';
import { BookOpen, Cpu, Armchair, Package, MessageCircle, Check } from 'lucide-react';
import { Card, Badge, SectionTitle, Button, Modal, Field, Input, Select, Segmented } from '../design/ui';
import { market } from '../lib/mock-data';
import { money } from '../lib/utils';
import type { Category, Condition, Listing2, Tone } from '../types';

const catIcon: Record<Category, typeof Package> = { Textbooks: BookOpen, Electronics: Cpu, Furniture: Armchair, Misc: Package };
const condTone: Record<Condition, Tone> = { 'Like new': 'success', Good: 'accent', Fair: 'warn' };

export function Marketplace() {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [cond, setCond] = useState<Condition | 'all'>('all');
  const [offerFor, setOfferFor] = useState<Listing2 | null>(null);

  const shown = useMemo(
    () => market.filter((m) => (cat === 'all' || m.category === cat) && (cond === 'all' || m.condition === cond)),
    [cat, cond],
  );

  return (
    <div className="space-y-5">
      <SectionTitle title="Peer marketplace" subtitle={`${shown.length} items from students on campus`} />

      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          value={cat}
          onChange={setCat}
          options={[{ value: 'all', label: 'All' }, { value: 'Textbooks', label: 'Books' }, { value: 'Electronics', label: 'Tech' }, { value: 'Furniture', label: 'Furniture' }]}
        />
        <Select value={cond} onChange={(e) => setCond(e.target.value as Condition | 'all')} className="h-9 text-sm">
          <option value="all">Any condition</option>
          <option value="Like new">Like new</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m) => {
          const Icon = catIcon[m.category];
          return (
            <Card key={m.id} className="flex flex-col p-5">
              <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-canvas">
                <Icon size={40} className="text-ink-soft" strokeWidth={1.25} />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium leading-snug text-ink">{m.title}</h3>
                <Badge tone={condTone[m.condition]}>{m.condition}</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-xl font-600 tabular text-ink">{money(m.price)}</span>
                <span className="text-xs text-ink-muted">{m.seller}</span>
              </div>
              <Button variant="secondary" size="sm" className="mt-4" onClick={() => setOfferFor(m)}>Place offer</Button>
            </Card>
          );
        })}
      </div>

      <OfferModal item={offerFor} onClose={() => setOfferFor(null)} />
    </div>
  );
}

function OfferModal({ item, onClose }: { item: Listing2 | null; onClose: () => void }) {
  const [bid, setBid] = useState('');
  const [sent, setSent] = useState(false);

  const value = parseInt(bid, 10) || 0;
  const tooLow = item ? value < item.price * 0.5 : false;
  const valid = item ? value > 0 && !tooLow : false;

  const close = () => { setBid(''); setSent(false); onClose(); };

  return (
    <Modal open={!!item} onClose={close} title={sent ? 'Offer sent' : 'Place an offer'}>
      {item && !sent && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg bg-canvas p-3">
            <span className="text-sm font-medium text-ink">{item.title}</span>
            <span className="font-mono text-sm font-600 tabular text-ink">Asking {money(item.price)}</span>
          </div>
          <Field label="Your offer" hint={tooLow ? 'Offers below 50% of asking are usually declined.' : 'Sellers respond faster to fair offers.'}>
            <Input value={bid} onChange={(e) => setBid(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="0" className={tooLow ? 'border-danger' : ''} />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button disabled={!valid} onClick={() => setSent(true)}>Send offer</Button>
          </div>
        </div>
      )}
      {item && sent && (
        <div className="space-y-4 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success"><Check size={24} /></div>
          <p className="text-sm text-ink">Your offer of <span className="font-mono font-600 tabular">{money(value)}</span> was sent to <span className="font-medium">{item.seller}</span>.</p>
          <div className="flex items-center justify-center gap-2 rounded-lg bg-canvas p-3 text-sm text-ink-muted">
            <MessageCircle size={16} className="text-accent" /> {item.seller} usually replies within an hour.
          </div>
          <Button className="w-full" onClick={close}>Done</Button>
        </div>
      )}
    </Modal>
  );
}
