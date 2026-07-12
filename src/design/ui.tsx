import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Tone } from '../types';

/* ---------------------------------- Button --------------------------------- */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  icon?: ReactNode;
}
const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:opacity-90 active:opacity-100',
  secondary: 'bg-surface text-ink border border-line hover:bg-canvas',
  ghost: 'text-ink-muted hover:bg-canvas hover:text-ink',
  danger: 'bg-danger text-white hover:opacity-90',
};
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded font-medium transition-colors',
        'disabled:opacity-40 disabled:pointer-events-none select-none',
        size === 'sm' ? 'h-9 px-3 text-sm' : 'h-11 px-4 text-sm min-w-[44px]',
        buttonVariants[variant],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
});

/* ----------------------------------- Card ---------------------------------- */
export function Card({ className, children, ...rest }: { className?: string; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('rounded-lg border border-line bg-surface shadow-card', className)} {...rest}>
      {children}
    </div>
  );
}

/* ---------------------------------- Badge ---------------------------------- */
const toneStyles: Record<Tone, string> = {
  neutral: 'bg-canvas text-ink-muted border-line',
  accent: 'bg-accent-soft text-accent border-transparent',
  success: 'bg-success/10 text-success border-transparent',
  warn: 'bg-warn/10 text-warn border-transparent',
  danger: 'bg-danger/10 text-danger border-transparent',
};
export function Badge({ tone = 'neutral', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-2xs font-medium uppercase tracking-wide', toneStyles[tone], className)}>
      {children}
    </span>
  );
}

/* ------------------------------- Section title ----------------------------- */
export function SectionTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-xl font-600 text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ----------------------------------- Stat ---------------------------------- */
export function Stat({ label, value, unit, tone = 'neutral', icon }: { label: string; value: string | number; unit?: string; tone?: Tone; icon?: ReactNode }) {
  const accent = tone === 'accent' ? 'text-accent' : tone === 'success' ? 'text-success' : tone === 'warn' ? 'text-warn' : tone === 'danger' ? 'text-danger' : 'text-ink';
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-soft">
        {icon}
        {label}
      </div>
      <div className="flex items-baseline gap-1">
        <span className={cn('font-mono text-2xl font-600 tabular', accent)}>{value}</span>
        {unit && <span className="text-sm text-ink-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* -------------------------------- EmptyState ------------------------------- */
export function EmptyState({ icon, title, hint }: { icon: ReactNode; title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-line px-6 py-12 text-center">
      <div className="text-ink-soft">{icon}</div>
      <p className="text-sm font-medium text-ink">{title}</p>
      {hint && <p className="max-w-xs text-sm text-ink-muted">{hint}</p>}
    </div>
  );
}

/* ---------------------------------- Field ---------------------------------- */
export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-ink-soft">{label}</span>
      {children}
      {hint && <span className="text-xs text-ink-muted">{hint}</span>}
    </label>
  );
}
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={cn('h-11 rounded border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-soft', 'focus:border-accent', className)}
      {...rest}
    />
  );
});
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select({ className, children, ...rest }, ref) {
  return (
    <select ref={ref} className={cn('h-11 rounded border border-line bg-surface px-3 text-sm text-ink', className)} {...rest}>
      {children}
    </select>
  );
});

/* -------------------------------- Segmented -------------------------------- */
export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-line bg-canvas p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn('relative h-9 rounded px-3 text-sm font-medium transition-colors', value === opt.value ? 'text-ink' : 'text-ink-muted hover:text-ink')}
        >
          {value === opt.value && <motion.span layoutId="segmented" className="absolute inset-0 rounded bg-surface shadow-card" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          <span className="relative z-10">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------- Modal ---------------------------------- */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-lg rounded-t-xl border border-line bg-raised shadow-pop sm:rounded-xl"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h3 className="font-display text-lg font-600 text-ink">{title}</h3>
              <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded text-ink-muted hover:bg-canvas hover:text-ink" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="px-5 py-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
