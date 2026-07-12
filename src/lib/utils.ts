// Tiny class-name joiner — no dependency needed.
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function money(n: number): string {
  // Taka symbol with Latin-digit grouping (৳1,200) — more legible than locale-formatted BDT.
  return `৳${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}
