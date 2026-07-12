import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Phone, Footprints, HeartPulse, Shield, MapPin, X } from 'lucide-react';
import { Card, Badge, SectionTitle, Button } from '../design/ui';
import { pad2 } from '../lib/utils';

const contacts = [
  { name: 'Campus Escort', desc: 'Walk-with-me service, 6pm–2am', icon: Footprints, number: '555-0142' },
  { name: 'Student Health', desc: '24/7 nurse line', icon: HeartPulse, number: '555-0177' },
  { name: 'Campus Security', desc: 'Non-emergency dispatch', icon: Shield, number: '555-0100' },
];

export function Safety() {
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [dialing, setDialing] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [active]);

  const trigger = () => { setActive(true); setSeconds(0); };
  const cancel = () => { setActive(false); setSeconds(0); };

  return (
    <div className="space-y-5">
      <SectionTitle title="Safety & security" subtitle="Help is one tap away" action={
        <Badge tone="success"><ShieldCheck size={12} /> Campus secure</Badge>
      } />

      {/* SOS */}
      <Card className="overflow-hidden p-0">
        <AnimatePresence mode="wait">
          {!active ? (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-6 text-center">
              <p className="mb-4 text-sm text-ink-muted">Press and hold in an emergency to alert campus security with your live location.</p>
              <button
                onClick={trigger}
                className="group relative mx-auto grid h-40 w-40 place-items-center rounded-full bg-danger text-white transition-transform active:scale-95"
              >
                <span className="absolute inset-0 rounded-full bg-danger/40 animate-ping" style={{ animationDuration: '2.5s' }} />
                <span className="relative flex flex-col items-center">
                  <span className="font-display text-3xl font-700">SOS</span>
                  <span className="text-2xs uppercase tracking-widest opacity-90">Guard alert</span>
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-danger/5 p-6">
              <div className="flex items-center justify-between">
                <Badge tone="danger"><span className="h-1.5 w-1.5 rounded-full bg-danger animate-pulse-soft" /> Incident active</Badge>
                <button onClick={cancel} className="flex items-center gap-1 text-sm text-ink-muted hover:text-ink"><X size={15} /> Stand down</button>
              </div>
              <div className="mt-6 text-center">
                <p className="font-mono text-4xl font-600 tabular text-danger">{pad2(Math.floor(seconds / 60))}:{pad2(seconds % 60)}</p>
                <p className="mt-1 text-sm text-ink-muted">Security notified · Officer en route</p>
              </div>
              <Card className="mt-6 flex items-center gap-3 p-3">
                <MapPin size={18} className="text-danger" />
                <div className="font-mono text-sm tabular text-ink">
                  <span className="text-ink-muted">Broadcasting: </span>40.7128° N, 74.0060° W
                </div>
                <span className="ml-auto h-2 w-2 rounded-full bg-danger animate-pulse-soft" />
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Contacts */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {contacts.map((c) => {
          const Icon = c.icon;
          const isDialing = dialing === c.name;
          return (
            <Card key={c.name} className="flex flex-col p-5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent"><Icon size={20} /></div>
              <h3 className="mt-3 font-display text-base font-600 text-ink">{c.name}</h3>
              <p className="mt-0.5 flex-1 text-sm text-ink-muted">{c.desc}</p>
              <Button
                variant={isDialing ? 'secondary' : 'primary'}
                size="sm"
                className="mt-4"
                icon={<Phone size={15} />}
                onClick={() => { setDialing(c.name); setTimeout(() => setDialing((d) => (d === c.name ? null : d)), 2000); }}
              >
                {isDialing ? `Dialing ${c.number}…` : 'Call'}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
