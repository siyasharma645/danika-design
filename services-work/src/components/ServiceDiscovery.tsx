import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ServiceCard } from '@/components/ServiceCard';
import { PlumbingCardArt } from '@/components/PlumbingCardArt';
import { ElectricalCardArt } from '@/components/ElectricalCardArt';
import { ServiceMore } from '@/components/ServiceMore';
import { ServiceTabs } from '@/components/ServiceTabs';
import { StockImage } from '@/components/StockImage';
import { ServiceIcon } from '@/components/icons/ServiceIcon';
import { Reveal } from '@/components/ui/Reveal';
import { getImage } from '@/lib/images';
import { discoveryCategories, type DiscoveryMedia, type DiscoveryRow } from '@/data/service-discovery';

// The wide source photos are cropped to 4:3 (about 62% of their width stays visible), so request ~1.6x the box width to keep the crop sharp on retina screens.
const SIZES = '(min-width: 1024px) 480px, (min-width: 640px) 80vw, 160vw';

// Icon size in px (the icon family draws on a 48-unit grid), so one grid unit is ICON_SIZE / 48 px. Above 96px the family automatically uses its lighter line weight, giving every card the same stroke.
const ICON_SIZE = 104;
const ICON_PX = ICON_SIZE / 48;
// Grid units [x, y] that move each icon's drawn bounds onto the centre of the 48-unit grid (measured from the artwork).
const ICON_NUDGE: Partial<Record<DiscoveryRow['icon'], [number, number]>> = {
  'emergency-plumbing': [0, 5.5],
  'drain-cleaning': [0.5, 0],
  'water-heater': [0, 0.2],
  'sewer-repair': [0, -2.5],
  'emergency-electrician': [0, 0],
  'electrical-repair': [0.5, 0],
  'panel-upgrade': [-3.3, 1.2],
  'ev-charger': [-2.3, -2.3],
};

function Media({ media, icon }: { media: DiscoveryMedia; icon: DiscoveryRow['icon'] }) {
  if (media.kind === 'danika') {
    const img = getImage(media.key);
    return (
      <>
        <Image src={img.src} alt={img.alt} fill loading="lazy" sizes={SIZES} className="img-zoom object-cover" style={{ objectPosition: media.position ?? 'center' }} />
      </>
    );
  }
  if (media.kind === 'plumbing-art') return <PlumbingCardArt scene={media.scene} />;
  if (media.kind === 'art') return <ElectricalCardArt scene={media.scene} />;
  if (media.kind === 'stock') return <StockImage slot={media.slot} compact zoom sizes={SIZES} position={media.position} />;
  // Service artwork: the bespoke Danika icon, one size and one line weight for every card, on a quiet branded ground.
  // Each icon is nudged by the gap between its drawn bounds and the middle of its 48-unit grid, so all eight sit optically centred.
  const [nx, ny] = ICON_NUDGE[icon] ?? [0, 0];
  return (
    <span className="svc-art absolute inset-0 grid place-items-center" aria-hidden>
      <span className="svc-art-icon block" style={{ '--nx': `${nx * ICON_PX}px`, '--ny': `${ny * ICON_PX}px` } as CSSProperties}>
        <ServiceIcon name={icon} size={ICON_SIZE} className="block" />
      </span>
    </span>
  );
}

/**
 * Unified service discovery: choose Plumbing or Electrical, see that category's four most popular services first, then open "More ... services" for the rest or follow "View all".
 * Server component: it builds every card (both categories are in the HTML, so links are crawlable); <ServiceTabs> only switches which panel shows.
 */
export function ServiceDiscovery() {
  const panels = Object.fromEntries(
    discoveryCategories.map((c) => [
      c.id,
      <div key={c.id}>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {c.rows.map((r, i) => (
            <ServiceCard key={r.title} index={i} title={r.title} text={r.text} href={r.href} media={<Media media={r.media} icon={r.icon} />} />
          ))}
        </ul>
        <ServiceMore label={`More ${c.label.toLowerCase()} services`} items={[]} all={c.all} />
      </div>,
    ]),
  );

  return (
    <section id="services" aria-labelledby="services-title" className="on-red surface surface-dark bg-primary-dark text-white section">
      <div className="container-x">
        <Reveal as="header" className="max-w-3xl">
          <h2 id="services-title" className="h2 !text-white">What Do You Need Help With?</h2>
          <p className="lead !text-white/85">Explore our plumbing and electrical services to find the right solution for your home.</p>
        </Reveal>

        <ServiceTabs
          className="section-body"
          categories={discoveryCategories.map(({ id, label, description }) => ({ id, label, description }))}
          panels={panels as Record<'plumbing' | 'electrical', React.ReactNode>}
        />
      </div>
    </section>
  );
}
