import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun, Menu, WifiOff, GraduationCap } from 'lucide-react';
import { navItems } from './lib/nav';
import { cn } from './lib/utils';
import type { ModuleId } from './types';
import { Overview } from './modules/Overview';
import { Accommodation } from './modules/Accommodation';
import { Storage } from './modules/Storage';
import { Safety } from './modules/Safety';
import { Career } from './modules/Career';
import { Transit } from './modules/Transit';
import { Protein } from './modules/Protein';
import { Marketplace } from './modules/Marketplace';
import { Laundry } from './modules/Laundry';

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return online;
}

const groups = ['Home', 'Campus life', 'Services'] as const;

export default function App() {
  const [active, setActive] = useState<ModuleId>('overview');
  const [navOpen, setNavOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const online = useOnline();

  const go = (id: ModuleId) => {
    setActive(id);
    setNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar */}
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
            navOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
            <div className="grid h-8 w-8 place-items-center rounded bg-accent text-accent-ink">
              <GraduationCap size={18} />
            </div>
            <div className="leading-tight">
              <p className="font-display text-sm font-700 text-ink">Remix</p>
              <p className="text-2xs uppercase tracking-widest text-ink-soft">Campus Hub</p>
            </div>
          </div>

          <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
            {groups.map((group) => (
              <div key={group}>
                <p className="px-2 pb-1.5 text-2xs font-medium uppercase tracking-widest text-ink-soft">{group}</p>
                <div className="space-y-0.5">
                  {navItems.filter((n) => n.group === group).map((item) => {
                    const Icon = item.icon;
                    const on = active === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => go(item.id)}
                        className={cn(
                          'relative flex w-full items-center gap-3 rounded px-2.5 py-2 text-sm font-medium transition-colors',
                          on ? 'text-accent' : 'text-ink-muted hover:bg-canvas hover:text-ink',
                        )}
                      >
                        {on && <motion.span layoutId="nav-active" className="absolute inset-0 rounded bg-accent-soft" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                        <Icon size={17} className="relative z-10 shrink-0" />
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="border-t border-line p-3">
            <button onClick={toggle} className="flex w-full items-center gap-3 rounded px-2.5 py-2 text-sm font-medium text-ink-muted hover:bg-canvas hover:text-ink">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
              {dark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </aside>

        {navOpen && <div className="fixed inset-0 z-30 bg-ink/40 lg:hidden" onClick={() => setNavOpen(false)} />}

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/80 px-4 backdrop-blur lg:px-8">
            <button onClick={() => setNavOpen(true)} className="grid h-10 w-10 place-items-center rounded text-ink-muted hover:bg-canvas lg:hidden" aria-label="Open menu">
              <Menu size={20} />
            </button>
            <h1 className="font-display text-base font-600 capitalize text-ink">{navItems.find((n) => n.id === active)?.label}</h1>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden items-center gap-1.5 text-xs text-ink-muted sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> All systems normal
              </span>
            </div>
          </header>

          <AnimatePresence>
            {!online && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-warn/10">
                <div className="flex items-center gap-2 px-4 py-2 text-sm text-warn lg:px-8">
                  <WifiOff size={15} /> Offline — showing your last synced data. Changes save locally and re-sync when you reconnect.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 lg:px-8 lg:py-8">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                {active === 'overview' && <Overview onNavigate={go} />}
                {active === 'accommodation' && <Accommodation />}
                {active === 'storage' && <Storage />}
                {active === 'safety' && <Safety />}
                {active === 'career' && <Career />}
                {active === 'transit' && <Transit />}
                {active === 'protein' && <Protein />}
                {active === 'marketplace' && <Marketplace />}
                {active === 'laundry' && <Laundry />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
