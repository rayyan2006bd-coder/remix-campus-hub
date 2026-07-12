import {
  LayoutDashboard,
  Building2,
  Package,
  ShieldAlert,
  Briefcase,
  Bus,
  Beef,
  Store,
  WashingMachine,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { ModuleId } from '../types';

export interface NavItem {
  id: ModuleId;
  label: string;
  icon: ComponentType<{ size?: number | string; className?: string }>;
  group: 'Home' | 'Campus life' | 'Services';
}

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Home' },
  { id: 'accommodation', label: 'Housing', icon: Building2, group: 'Campus life' },
  { id: 'storage', label: 'Storage', icon: Package, group: 'Campus life' },
  { id: 'laundry', label: 'Laundry', icon: WashingMachine, group: 'Campus life' },
  { id: 'transit', label: 'Transit', icon: Bus, group: 'Campus life' },
  { id: 'career', label: 'Career', icon: Briefcase, group: 'Services' },
  { id: 'marketplace', label: 'Marketplace', icon: Store, group: 'Services' },
  { id: 'protein', label: 'Nutrition', icon: Beef, group: 'Services' },
  { id: 'safety', label: 'Safety', icon: ShieldAlert, group: 'Services' },
];
