import { motion } from 'framer-motion';
import { Radio, Timer, Package, Beef, Briefcase, Megaphone } from 'lucide-react';
import { Card, Stat, Badge, SectionTitle } from '../design/ui';
import { useClock } from '../lib/useClock';
import { jobs, proteinGoal, meals } from '../lib/mock-data';
import { pad2 } from '../lib/utils';
import type { ModuleId } from '../types';

const alerts = [
  { text: 'Main Library open 24/7 during finals week', tone: 'accent' as const },
  { text: 'West Dorm Loop shuttle delayed ~6 min (roadwork)', tone: 'warn' as const },
  { text: 'Flu shots available at Student Health — walk-ins welcome', tone: 'success' as const },
];

export function Overview({ onNavigate }: { onNavigate: (id: ModuleId) => void }) {
  const now = useClock();
  const proteinToday = meals.reduce((s, m) => s + m.protein, 0);
  const time = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;

  return (
    <div className="space-y-5">
      <SectionTitle title="Overview" subtitle="Your campus at a glance" />

      {/* Alert ticker */}
      <Card className="flex items-center gap-3 overflow-hidden px-4 py-2.5">
        <Megaphone size={16} className="shrink-0 text-accent" />
        <div className="relative flex-1 overflow-hidden">
          <motion.div
            className="flex gap-10 whitespace-nowrap text-sm text-ink-muted"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
          >
            {[...alerts, ...alerts].map((a, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className={a.tone === 'warn' ? 'text-warn' : a.tone === 'success' ? 'text-success' : 'text-accent'}>●</span>
                {a.text}
              </span>
            ))}
          </motion.div>
        </div>
      </Card>

      {/* Bento grid — density where it earns its place */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="col-span-2 flex flex-col justify-between p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-ink-soft">Campus time · Local</span>
            <Badge tone="success">
              <Radio size={11} className="animate-pulse-soft" /> Live sync
            </Badge>
          </div>
          <div className="mt-4 font-mono text-3xl font-600 tabular text-ink lg:text-3xl">{time}</div>
          <p className="mt-1 text-sm text-ink-muted">
            {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </Card>

        <Card className="p-5"><Stat label="Applications" value={jobs.length} tone="accent" icon={<Briefcase size={13} />} /></Card>
        <Card className="p-5"><Stat label="Laundry ends" value="0:18" tone="warn" icon={<Timer size={13} />} /></Card>
        <Card className="p-5"><Stat label="Locker" value="L-07" unit="cold" tone="success" icon={<Package size={13} />} /></Card>
        <Card className="p-5"><Stat label="Protein" value={proteinToday} unit={`/ ${proteinGoal}g`} tone="accent" icon={<Beef size={13} />} /></Card>
      </div>

      {/* Quick jump */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {[
          { id: 'accommodation' as const, label: 'Compare housing', hint: '6 listings nearby' },
          { id: 'transit' as const, label: 'Catch the shuttle', hint: 'Next in 4 min' },
          { id: 'safety' as const, label: 'Safety & SOS', hint: 'Status: secure' },
        ].map((q) => (
          <button key={q.id} onClick={() => onNavigate(q.id)} className="group text-left">
            <Card className="h-full p-4 transition-colors group-hover:border-accent/40">
              <p className="text-sm font-medium text-ink">{q.label}</p>
              <p className="mt-1 text-xs text-ink-muted">{q.hint}</p>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}
