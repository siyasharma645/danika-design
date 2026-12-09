import type { SVGProps } from 'react';
import { DanikaIcon, type DanikaIconName } from '@/components/icons/DanikaIcon';

/**
 * Legacy icon names used by the homepage discovery cards and blog tiles.
 * They now draw the bespoke Danika icon family (see DanikaIcon.tsx), so every place an icon stands in for a photo matches the service cards.
 */
export type ServiceIconName =
  | 'emergency-plumbing'
  | 'drain-cleaning'
  | 'water-heater'
  | 'sewer-repair'
  | 'emergency-electrician'
  | 'electrical-repair'
  | 'panel-upgrade'
  | 'ev-charger';

const SLUG: Record<ServiceIconName, DanikaIconName> = {
  'emergency-plumbing': 'emergency-plumbing',
  'drain-cleaning': 'drain-cleaning',
  'water-heater': 'water-heater-service',
  'sewer-repair': 'sewer-repair',
  'emergency-electrician': 'emergency-electrician',
  'electrical-repair': 'electrical-repair',
  'panel-upgrade': 'electrical-panel-upgrades',
  'ev-charger': 'ev-charger-installation',
};

type Props = Omit<SVGProps<SVGSVGElement>, 'name' | 'children'> & {
  name: ServiceIconName | DanikaIconName;
  size?: number;
  /** Only pass a title when the icon stands alone; beside a text label leave it out and the icon is hidden from screen readers. */
  title?: string;
};

export function ServiceIcon({ name, size = 24, title, className }: Props) {
  const slug = (SLUG as Record<string, DanikaIconName>)[name] ?? name;
  return <DanikaIcon slug={slug} size={size} title={title} className={className} />;
}
