import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Danika service icon family: 26 bespoke icons, one for every plumbing and electrical service.
 *
 * Construction (shared by every icon so they read as one commissioned set):
 *  - 48 × 48 grid, artwork kept inside a 4-unit safe margin, round caps and joins.
 *  - Three voices, all from the brand palette: white linework, a soft white tint for depth (`.f`),
 *    and ONE cream (#F5F2EF) focal detail per icon (`.a` / `.as`). Deep brick (#702820) appears only as a small cut-out inside cream shapes (`.k` / `.d`).
 *  - Line weight comes from `--dk-sw` (2.4 at tile size, lighter when the icon is drawn large); fine detail (`.t`) is 75% of it.
 *  - Hover motion is one small, purposeful move per icon (`.m-*` groups, defined in globals.css); it only runs for hover-capable devices that have not asked for reduced motion.
 *
 * Class legend (styled in globals.css):  f = soft tint · t = fine line · a = cream fill · as = cream line · k = deep brick fill · d = deep brick line · g = gravel dot · w = heavy line
 */
export type DanikaIconName =
  | 'emergency-plumbing' | 'drain-cleaning' | 'water-heater-service' | 'sewer-repair' | 'leak-detection' | 'pipe-repair'
  | 'repiping' | 'water-line-repair' | 'gas-line-plumbing' | 'toilet-repair' | 'faucet-repair' | 'garbage-disposal'
  | 'sump-pump' | 'hydro-jetting' | 'french-drains' | 'plumbing-remodeling' | 'commercial-plumbing' | 'frozen-pipe-repair'
  | 'emergency-electrician' | 'electrical-repair' | 'electrical-panel-upgrades' | 'ev-charger-installation'
  | 'generator-installation' | 'lighting-installation' | 'whole-home-rewiring' | 'electrical-safety-inspections';

const DROP = 'M24 14c-4 5-6.5 8.2-6.5 11.7a6.5 6.5 0 0 0 13 0C30.5 22.2 28 19 24 14Z';

const ART: Record<DanikaIconName, ReactNode> = {
  // A pipe run that has let go: open flanges, a falling drop, spray ticks above.
  'emergency-plumbing': (
    <>
      <path className="f" d="M5 19h9v10H5ZM34 19h9v10h-9Z" />
      <path d="M5 19h9M5 29h9M34 19h9M34 29h9M14 14v20M34 14v20" />
      <g className="m m-drip">
        <path className="a" d={DROP} />
        <path className="d" d="M20.9 27.6a3.6 3.6 0 0 0 2.6 2.6" />
      </g>
      <path className="t" d="M18 8l-2-3M30 8l2-3M24 7V3" />
    </>
  ),
  // Top-down drain: a grate in the centre, three flow arcs circling it.
  'drain-cleaning': (
    <>
      <circle className="f" cx="24" cy="24" r="10.5" />
      <circle cx="24" cy="24" r="10.5" />
      <path className="t" d="M17 19h14M17 29h14" />
      <path className="as" d="M16 24h16" />
      <g className="m m-spin">
        <path d="M21.05 7.26a17 17 0 0 1 18.92 10.93M39.97 29.81a17 17 0 0 1-13.02 10.93M10.98 34.93a17 17 0 0 1 0-21.86" />
      </g>
    </>
  ),
  // Tank with a thermostat dial and a flame low in the body.
  'water-heater-service': (
    <>
      <rect className="f" x="13" y="7" width="22" height="33" rx="6" />
      <rect x="13" y="7" width="22" height="33" rx="6" />
      <path d="M19 7V3.5M29 7V3.5M18 40v4M30 40v4" />
      <path className="t" d="M13 15h22" />
      <circle className="t" cx="24" cy="11" r="1.6" />
      <g className="m m-pulse">
        <path className="a" d="M24.5 37c-4.2 0-7-2.7-7-6.4 0-2.8 1.5-4.4 2.7-6.3 1-1.6 1.5-2.9 1.5-4.8 1.9 1.1 3.2 2.7 3.8 4.6 1.3-.9 2-2.1 2.2-3.6 2 2.3 3.2 5.1 3.2 8.3 0 4-2.7 8.2-6.4 8.2Z" />
        <path className="k" d="M24.7 35.2c-1.9 0-3-1.2-3-2.9 0-1.3.8-2.1 1.5-3.2.4.7.8 1.1 1.2 1.6.6-.4.9-1 1-1.7 1 .9 1.6 2 1.6 3.3 0 1.6-1 2.9-2.3 2.9Z" />
      </g>
    </>
  ),
  // Cutaway of a buried main: cleanout riser to grade, a repair collar and an inspection camera in the line.
  'sewer-repair': (
    <>
      <path className="f" d="M4 29h40v12H4Z" />
      <path d="M4 29h14M30 29h14M4 41h40M18 9v20M30 9v20M14 9h20" />
      <path className="t" d="M4 16h10M34 16h10" />
      <circle className="t" cx="11" cy="35" r="3.6" />
      <circle className="a" cx="11" cy="35" r="1.3" />
      <g className="m m-flow"><rect className="a" x="35" y="26" width="6" height="18" rx="2" /></g>
    </>
  ),
  // Lens over a drop.
  'leak-detection': (
    <>
      <circle className="f" cx="21" cy="21" r="13" />
      <g className="m m-scan">
        <circle cx="21" cy="21" r="13" />
        <path className="w" d="M31 31l11 11" />
        <path className="a" d="M21 12c-3.4 4-5.2 6.4-5.2 8.8a5.2 5.2 0 0 0 10.4 0c0-2.4-1.8-4.8-5.2-8.8Z" />
      </g>
    </>
  ),
  // Elbow with a hairline crack and a bolted repair clamp.
  'pipe-repair': (
    <>
      <path className="f" d="M6 12h15a10 10 0 0 1 10 10v20H19V28a4 4 0 0 0-4-4H6Z" />
      <path d="M6 12h15a10 10 0 0 1 10 10v20M6 24h9a4 4 0 0 1 4 4v14M6 9v18M16 42h18" />
      <path className="t" d="M12 12l2.4 3.6-3.2 2.8 2.6 5.6" />
      <g className="m m-drip">
        <rect className="a" x="15" y="31" width="20" height="8" rx="2.5" />
        <circle className="k" cx="19.5" cy="35" r="1.3" />
        <circle className="k" cx="30.5" cy="35" r="1.3" />
      </g>
    </>
  ),
  // A house with a fresh branching supply line.
  'repiping': (
    <>
      <path className="f" d="M9 21 24 9l15 12v21H9Z" />
      <path d="M5 23 24 7l19 16M9 19v23h30V19" />
      <path className="as" d="M24 42v-9M24 33h-9v-6M24 33h9v-6" />
      <g className="m m-pulse">
        <circle className="a" cx="15" cy="26" r="2.6" />
        <circle className="a" cx="33" cy="26" r="2.6" />
      </g>
    </>
  ),
  // Water meter on the service line with soil beneath.
  'water-line-repair': (
    <>
      <circle className="f" cx="24" cy="23" r="11" />
      <circle cx="24" cy="23" r="11" />
      <path d="M4 18h9M4 28h9M35 18h9M35 28h9" />
      <path className="t" d="M17 23h2M29 23h2M24 16v2" />
      <g className="m m-needle"><path className="as" d="M24 23l5-6" /></g>
      <circle className="a" cx="24" cy="23" r="1.9" />
      <path className="t" d="M4 41c3-2 7-2 10 0s7 2 10 0 7-2 10 0 7 2 10 0" />
    </>
  ),
  // In-line shut-off valve with its lever, a flame inside the body.
  'gas-line-plumbing': (
    <>
      <path className="f" d="M4 27h12v10H4ZM32 27h12v10H32Z" />
      <path d="M4 27h12M4 37h12M32 27h12M32 37h12M24 24v-8" />
      <rect className="f" x="16" y="24" width="16" height="16" rx="5" />
      <rect x="16" y="24" width="16" height="16" rx="5" />
      <g className="m m-turn"><path className="as w" d="M13 13h22" /></g>
      <path className="a" d="M24 38.5c-2.6 0-4-1.7-4-3.7 0-1.8 1.1-2.6 1.8-4.2.3-.6.5-1.2.5-1.9 1.9 1.2 3.7 3.2 3.7 5.7 0 2-1.1 4.1-2 4.1Z" />
    </>
  ),
  // Tank and bowl with the flush button picked out.
  'toilet-repair': (
    <>
      <rect className="f" x="13" y="5" width="22" height="15" rx="3.5" />
      <rect x="13" y="5" width="22" height="15" rx="3.5" />
      <circle className="a m m-press" cx="24" cy="11.5" r="2.4" />
      <path d="M16 20v4M32 20v4" />
      <path className="f" d="M8 24h32c0 8.5-5 13-10.5 14l1 4.5h-13l1-4.5C13 37 8 32.5 8 24Z" />
      <path d="M8 24h32c0 8.5-5 13-10.5 14l1 4.5h-13l1-4.5C13 37 8 32.5 8 24Z" />
      <path className="t" d="M15 29c3 2.6 6 3.5 9 3.5s6-.9 9-3.5" />
    </>
  ),
  // Gooseneck spout, cross handle, one drop about to fall.
  'faucet-repair': (
    <>
      <path className="f" d="M14 40V22a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v8h-8v-6H22v16Z" />
      <path d="M14 40V22a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v8h-8v-6H22v16ZM21 9h12M27 9v7M10 40h16" />
      <g className="m m-drip"><path className="a" d="M36 34c-2 2.4-3 3.8-3 5.2a3 3 0 0 0 6 0c0-1.4-1-2.8-3-5.2Z" /></g>
    </>
  ),
  // Sink flange over the grinding chamber, shredder teeth in cream, discharge elbow.
  'garbage-disposal': (
    <>
      <path className="f" d="M13 17h22l-2.5 19a4 4 0 0 1-4 3.5h-9a4 4 0 0 1-4-3.5Z" />
      <path d="M13 17h22l-2.5 19a4 4 0 0 1-4 3.5h-9a4 4 0 0 1-4-3.5ZM10 11h28M16 11v6M32 11v6M34 24h6a2 2 0 0 1 2 2v10" />
      <g className="m m-flow"><path className="as" d="M17 28l3.5-4 3.5 4 3.5-4 3.5 4" /></g>
      <path className="t" d="M20 36h8" />
    </>
  ),
  // Open pit with a submerged pump, rising discharge and a float.
  'sump-pump': (
    <>
      <path className="f" d="M10 24v14a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V24Z" />
      <path d="M10 24v14a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V24M6 24h6M36 24h6M24 29V11h12M36 7v8" />
      <rect x="19" y="29" width="10" height="10" rx="3" />
      <path className="as t" d="M11 31c1.3-1.4 2.7-1.4 4 0s2.7 1.4 4 0M29 31c1.3-1.4 2.7-1.4 4 0s2.7 1.4 4 0" />
      <path className="t" d="M29 36h3" />
      <g className="m m-rise"><circle className="a" cx="34.5" cy="36" r="2.3" /></g>
    </>
  ),
  // Nozzle inside a pipe with a fan of high-pressure jets.
  'hydro-jetting': (
    <>
      <path className="f" d="M16 10h28v28H16Z" />
      <path d="M16 10h28M16 38h28M4 24h7" />
      <path className="a" d="M11 20h9l4 4-4 4h-9Z" />
      <g className="m m-jet"><path className="as t" d="M28 24h13M28 24l11.8-5.5M28 24l11.8 5.5M28 24l8.4-10M28 24l8.4 10" /></g>
    </>
  ),
  // Trench in section: perforated pipe in gravel, surface water dropping in.
  'french-drains': (
    <>
      <path className="f" d="M9 18v20a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V18Z" />
      <path d="M9 18v20a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V18" />
      <path className="t" d="M4 18h5M39 18h5" />
      <circle cx="24" cy="31" r="7" />
      <circle className="a" cx="20.5" cy="34.5" r="1.1" /><circle className="a" cx="24" cy="36.5" r="1.1" /><circle className="a" cx="27.5" cy="34.5" r="1.1" />
      <circle className="g" cx="13" cy="24" r="1" /><circle className="g" cx="35" cy="24" r="1" /><circle className="g" cx="14.5" cy="36" r="1" />
      <circle className="g" cx="33.5" cy="37" r="1" /><circle className="g" cx="19" cy="22" r="1" /><circle className="g" cx="29" cy="22" r="1" />
      <g className="m m-drip">
        <path className="a" d="M17 5c-1.6 1.9-2.4 3-2.4 4.1a2.4 2.4 0 0 0 4.8 0c0-1.1-.8-2.2-2.4-4.1Z" />
        <path className="a" d="M31 5c-1.6 1.9-2.4 3-2.4 4.1a2.4 2.4 0 0 0 4.8 0c0-1.1-.8-2.2-2.4-4.1Z" />
      </g>
    </>
  ),
  // Wall-mounted shower arm and head, escutcheon plate in cream.
  'plumbing-remodeling': (
    <>
      <path className="f" d="M22 22a10 11 0 0 1 20 0Z" />
      <path d="M8 42V16a8 8 0 0 1 8-8h16v3M22 22a10 11 0 0 1 20 0Z" />
      <rect className="a" x="4.5" y="34" width="7" height="4" rx="1.5" />
      <g className="m m-drip"><path className="as" d="M25 27v4M32 27v7M39 27v4" /></g>
    </>
  ),
  // Storefront building and its wing, a drop above the roofline.
  'commercial-plumbing': (
    <>
      <path className="f" d="M10 42V12a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v30Z" />
      <path d="M10 42V12a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v30M28 22h8a2 2 0 0 1 2 2v18M6 42h38" />
      <path className="t" d="M15 17h3M21 17h3M15 24h3M21 24h3M15 31h3M21 31h3M33 29h2M33 35h2M16 42v-3.5a3 3 0 0 1 6 0V42" />
      <g className="m m-drip"><path className="a" d="M33 10c-2 2.4-3 3.8-3 5.2a3 3 0 0 0 6 0c0-1.4-1-2.8-3-5.2Z" /></g>
    </>
  ),
  // Pipe with a crystal inside and icicles hanging from it.
  'frozen-pipe-repair': (
    <>
      <path className="f" d="M4 14h40v20H4Z" />
      <path d="M4 14h40M4 34h40" />
      <g className="m m-spin">
        <path className="as" d="M16 24h16M20 17.1l8 13.8M28 17.1l-8 13.8" />
        <circle className="a" cx="32" cy="24" r="1.4" /><circle className="a" cx="16" cy="24" r="1.4" />
        <circle className="a" cx="28" cy="30.9" r="1.4" /><circle className="a" cx="20" cy="30.9" r="1.4" />
        <circle className="a" cx="20" cy="17.1" r="1.4" /><circle className="a" cx="28" cy="17.1" r="1.4" />
      </g>
      <path className="a" d="M9 34h5l-2.5 8ZM31 34h6l-3 7Z" />
    </>
  ),

  // ———— Electrical ————
  // Warning triangle with a solid cream bolt.
  'emergency-electrician': (
    <>
      <path className="f" d="M24 6 43 39a2 2 0 0 1-1.7 3H6.7A2 2 0 0 1 5 39Z" />
      <path d="M24 6 43 39a2 2 0 0 1-1.7 3H6.7A2 2 0 0 1 5 39Z" />
      <path className="a m m-pulse" d="M27.5 18 18 31h5.5l-1.5 8 9.5-13h-5.5l2-8Z" />
    </>
  ),
  // A plug and a socket that need reconnecting, sparks in the gap.
  'electrical-repair': (
    <>
      <path className="f" d="M6 16h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3Z" />
      <g className="m m-plug">
        <path d="M6 16h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3ZM17 21h8M17 27h8" />
      </g>
      <path className="f" d="M33 10h6a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" />
      <path d="M33 10h6a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" />
      <path className="as" d="M33 21h6M33 27h6" />
      <path className="as t" d="M26.5 14V9M22.5 15l-2-3M30.5 15l2-3M26.5 34v5M22.5 33l-2 3M30.5 33l2 3" />
    </>
  ),
  // Breaker panel with a capacity badge on its corner.
  'electrical-panel-upgrades': (
    <>
      <rect className="f" x="9" y="5" width="30" height="38" rx="4" />
      <rect x="9" y="5" width="30" height="38" rx="4" />
      <path className="t" d="M14 14h8v5h-8ZM26 14h8v5h-8ZM14 23h8v5h-8ZM26 23h8v5h-8Z" />
      <path className="a" d="M16 15.5h4v1.8h-4ZM28 15.5h4v1.8h-4ZM16 24.5h4v1.8h-4ZM28 24.5h4v1.8h-4Z" />
      <rect className="a" x="15" y="33" width="18" height="6" rx="2" />
      <g className="m m-rise">
        <circle className="a" cx="39" cy="9" r="6.5" />
        <path className="d" d="M39 12.5v-7M35.8 8.6 39 5.4l3.2 3.2" />
      </g>
    </>
  ),
  // Wall charger, cable and connector.
  'ev-charger-installation': (
    <>
      <rect className="f" x="8" y="6" width="24" height="34" rx="6" />
      <rect x="8" y="6" width="24" height="34" rx="6" />
      <path className="t" d="M15 11h10" />
      <path className="a m m-pulse" d="M22 15l-6 10h5l-2 8 8-11h-5l2-7Z" />
      <path d="M32 30h4a4 4 0 0 1 4 4v3" />
      <circle className="f" cx="40" cy="42" r="4.5" />
      <circle cx="40" cy="42" r="4.5" />
      <circle className="a" cx="38.6" cy="41" r=".9" /><circle className="a" cx="41.4" cy="41" r=".9" /><circle className="a" cx="40" cy="43.6" r=".9" />
    </>
  ),
  // Standby generator: exhaust stack, louvres, a power dial.
  'generator-installation': (
    <>
      <rect className="f" x="6" y="16" width="36" height="22" rx="5" />
      <rect x="6" y="16" width="36" height="22" rx="5" />
      <path d="M12 16v-6h8v6M10 38v4M38 38v4" />
      <path className="t" d="M12 23h12M12 28h12M12 33h12" />
      <circle className="a" cx="34" cy="27" r="5.5" />
      <path className="k m m-pulse" d="M35 23.2 31.2 28h2.6l-.8 3.8 3.8-4.8h-2.6Z" />
    </>
  ),
  // Pendant with a dome shade and a bulb throwing light.
  'lighting-installation': (
    <>
      <path className="f" d="M10 30c0-8.8 6.3-16 14-16s14 7.2 14 16Z" />
      <path d="M19 4h10M24 4v10M10 30c0-8.8 6.3-16 14-16s14 7.2 14 16Z" />
      <path className="t" d="M16 27c.3-4 2.8-7 6-8" />
      <g className="m m-pulse"><path className="a" d="M20 30a4 4 0 0 0 8 0Z" /></g>
      <path className="as t" d="M13 38l-2.4 3M24 40v4M35 38l2.4 3" />
    </>
  ),
  // House with a new circuit run through its walls.
  'whole-home-rewiring': (
    <>
      <path className="f" d="M9 21 24 9l15 12v21H9Z" />
      <path d="M5 23 24 7l19 16M9 19v23h30V19" />
      <path className="as" d="M14 37v-6h9v-8h11v14" />
      <g className="m m-pulse">
        <circle className="a" cx="14" cy="37" r="2.4" />
        <circle className="a" cx="34" cy="37" r="2.4" />
      </g>
    </>
  ),
  // Clipboard: two items checked, the third marked with a bolt.
  'electrical-safety-inspections': (
    <>
      <rect className="f" x="10" y="8" width="28" height="36" rx="5" />
      <rect x="10" y="8" width="28" height="36" rx="5" />
      <rect className="a" x="18" y="4" width="12" height="7" rx="2.5" />
      <path className="as" d="M16 21l2.4 2.4L22.8 18.6M27 21h6M16 29l2.4 2.4L22.8 26.6M27 29h6" />
      <g className="m m-pulse"><path className="a" d="M20.5 33 16 38.6h3.3l-.8 3.4 4.5-5.8h-3.3Z" /></g>
      <path className="t" d="M27 38h6" />
    </>
  ),
};

type IconProps = {
  slug: DanikaIconName | (string & {});
  size?: number;
  /** Only pass a title when the icon stands alone; beside a text label leave it out and the icon is hidden from screen readers. */
  title?: string;
  className?: string;
};

/** The bare artwork. Colours are fixed brand values, so it is meant to sit on a brick or deep-brick surface. */
export function DanikaIcon({ slug, size = 32, title, className }: IconProps) {
  const art = ART[slug as DanikaIconName];
  if (!art) return null;
  // Large renderings (hero panels) get a lighter line so the weight stays refined.
  const style = { '--dk-sw': size >= 96 ? 1.5 : 2.4 } as CSSProperties;
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('dk', className)}
      style={style}
      data-icon={slug}
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      {title ? <title>{title}</title> : null}
      {art}
    </svg>
  );
}

/** The service-card tile: same 48px footprint as before, with a quiet gradient, inner hairline and soft base shadow behind the icon. */
export function ServiceGlyph({ slug, className, title }: { slug: IconProps['slug']; className?: string; title?: string }) {
  return (
    <span className={cn('dk-tile grid h-12 w-12 shrink-0 place-items-center rounded-ui bg-primary text-white', className)} {...(title ? {} : { 'aria-hidden': true })}>
      <DanikaIcon slug={slug} size={32} title={title} />
    </span>
  );
}
