import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Plus, Trash2, Beef } from 'lucide-react';
import { Card, SectionTitle, Button, Field, Input, EmptyState } from '../design/ui';
import { meals as seedMeals, proteinGoal, proteinHistory } from '../lib/mock-data';
import { clamp, uid } from '../lib/utils';
import type { MealEntry } from '../types';

export function Protein() {
  const [meals, setMeals] = useState<MealEntry[]>(seedMeals);
  const [name, setName] = useState('');
  const [grams, setGrams] = useState('');

  const total = meals.reduce((s, m) => s + m.protein, 0);
  const pct = clamp(Math.round((total / proteinGoal) * 100), 0, 100);

  const add = () => {
    const g = parseInt(grams, 10);
    if (!name.trim() || !g || g <= 0) return;
    setMeals((m) => [{ id: uid(), name: name.trim(), protein: g, loggedAt: Date.now() }, ...m]);
    setName('');
    setGrams('');
  };

  const chartData = [...proteinHistory.slice(0, 6), { day: 'Today', grams: total }];

  return (
    <div className="space-y-5">
      <SectionTitle title="Nutrition" subtitle="Protein intake vs. your daily goal" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Ring */}
        <Card className="flex flex-col items-center justify-center p-6">
          <ProgressRing pct={pct} />
          <p className="mt-4 font-mono text-2xl font-600 tabular text-ink">{total}<span className="text-base text-ink-muted"> / {proteinGoal}g</span></p>
          <p className="text-sm text-ink-muted">{Math.max(0, proteinGoal - total)}g to go today</p>
        </Card>

        {/* Chart — explicit numeric height so ResponsiveContainer can't collapse to 0 */}
        <Card className="p-5 lg:col-span-2">
          <p className="mb-4 text-sm font-medium text-ink">Last 7 days</p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'rgb(138 146 162)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(138 146 162)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgb(var(--accent) / 0.06)' }}
                  contentStyle={{ borderRadius: 10, border: '1px solid rgb(var(--line))', background: 'rgb(var(--raised))', fontSize: 13 }}
                  labelStyle={{ color: 'rgb(var(--ink))' }}
                />
                <Bar dataKey="grams" radius={[4, 4, 0, 0]} maxBarSize={40}>
                  {chartData.map((d, i) => (
                    <Cell key={i} fill={d.grams >= proteinGoal ? 'rgb(var(--success))' : d.day === 'Today' ? 'rgb(var(--accent))' : 'rgb(var(--accent) / 0.35)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Log form + list */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <h3 className="mb-3 font-display text-base font-600 text-ink">Log a meal</h3>
          <div className="space-y-3">
            <Field label="Meal"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Chicken & rice" /></Field>
            <Field label="Protein (g)"><Input value={grams} onChange={(e) => setGrams(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="0" /></Field>
            <Button className="w-full" icon={<Plus size={16} />} onClick={add} disabled={!name.trim() || !grams}>Add meal</Button>
          </div>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-3 font-display text-base font-600 text-ink">Today's meals</h3>
          {meals.length === 0 ? (
            <EmptyState icon={<Beef size={28} />} title="No meals logged yet" hint="Add your first meal to start tracking today's protein." />
          ) : (
            <ul className="divide-y divide-line">
              {meals.map((m) => (
                <li key={m.id} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-sm font-medium text-ink">{m.name}</p>
                    <p className="text-xs text-ink-muted">{new Date(m.loggedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-600 tabular text-ink">{m.protein}g</span>
                    <button onClick={() => setMeals((ms) => ms.filter((x) => x.id !== m.id))} className="text-ink-soft hover:text-danger" aria-label="Remove"><Trash2 size={15} /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid h-36 w-36 place-items-center">
      <svg viewBox="0 0 128 128" className="h-36 w-36 -rotate-90">
        <circle cx="64" cy="64" r={r} fill="none" stroke="rgb(var(--line))" strokeWidth="10" />
        <circle
          cx="64" cy="64" r={r} fill="none"
          stroke={pct >= 100 ? 'rgb(var(--success))' : 'rgb(var(--accent))'}
          strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * pct) / 100}
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <span className="absolute font-mono text-2xl font-600 tabular text-ink">{pct}%</span>
    </div>
  );
}
