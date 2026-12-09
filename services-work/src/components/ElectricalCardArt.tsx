import type { CSSProperties, ReactNode } from 'react';

export type ElectricalScene = 'emergency-electrician' | 'electrical-repair' | 'panel-upgrade' | 'ev-charger';

export const C = {
  bg: 'rgb(var(--c-background))',   // #F5F2EF
  sand: 'rgb(var(--c-border))',
  white: 'rgb(var(--c-surface))',   // #FFFFFF
  red: 'rgb(var(--c-primary))',     // #8F3328
  dark: 'rgb(var(--c-primary-dark))', // #702820
};

export const W = 3; // one stroke weight for every primary outline
export const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

/** Shared backdrop: warm paper, a soft white disc, a hairline orbit that turns very slowly, and a grounded shadow. */
export function Backdrop() {
  return (
    <>
      <rect width="320" height="200" fill={C.bg} />
      {[[38, 30], [282, 30], [38, 170], [282, 170]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 4} ${y}h8M${x} ${y - 4}v8`} stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" opacity=".22" />
      ))}
      <circle cx="160" cy="100" r="88" fill={C.white} opacity=".6" />
      <circle cx="160" cy="100" r="88" fill="none" stroke={C.red} strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" opacity=".28" className="ea-orbit" />
      <circle cx="160" cy="100" r="72" fill="none" stroke={C.sand} strokeWidth="1.5" />
      <ellipse cx="160" cy="176" rx="58" ry="5" fill={C.dark} opacity=".08" />
    </>
  );
}

const SCENES: Record<ElectricalScene, ReactNode> = {
  // Live bolt in a protective ring, supply line to the left, a dead line to the right, and sparks.
  'emergency-electrician': (
    <g className="ea-subject">
      <path d="M62 100h44" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
      <path d="M214 100h44" stroke={C.dark} strokeWidth={W} strokeLinecap="round" strokeDasharray="1 9" opacity=".5" />
      <circle cx="160" cy="100" r="54" fill="none" stroke={C.red} strokeWidth="2" className="ea-pulse" />
      <circle cx="160" cy="100" r="54" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <circle cx="160" cy="100" r="44" fill="none" stroke={C.dark} strokeWidth="1.5" opacity=".18" />
      <path d="M168 62 138 107h20l-8 32 34-46h-20Z" fill={C.red} stroke={C.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <g stroke={C.red} strokeWidth={W} strokeLinecap="round">
        <path d="M200 64l8-8" className="ea-spark" />
        <path d="M208 80h11" className="ea-spark" style={delay(0.5)} />
        <path d="M118 66l-8-8" className="ea-spark" style={delay(1)} />
      </g>
      <circle cx="62" cy="100" r="4.5" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
    </g>
  ),

  // Duplex outlet with screws, a live feed flowing in and a "restored" check.
  'electrical-repair': (
    <g className="ea-subject">
      <path d="M62 100h56" stroke={C.red} strokeWidth={W} strokeLinecap="round" strokeDasharray="5 9" className="ea-flow" />
      <circle cx="62" cy="100" r="4.5" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="118" y="52" width="84" height="96" rx="16" fill={C.white} stroke={C.dark} strokeWidth={W} />
      {[62, 138].map((y) => (
        <g key={y} className="ea-screw">
          <circle cx="160" cy={y} r="4" fill={C.bg} stroke={C.dark} strokeWidth="2" />
          <path d={`M157.5 ${y}h5`} stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
      {[72, 104].map((y) => (
        <g key={y}>
          <rect x="136" y={y} width="48" height="28" rx="9" fill={C.bg} stroke={C.dark} strokeWidth="2.5" />
          <rect x="146" y={y + 5} width="3.5" height="9" rx="1.75" fill={C.dark} />
          <rect x="170.5" y={y + 4} width="3.5" height="13" rx="1.75" fill={C.dark} />
          <circle cx="160" cy={y + 20} r="2.6" fill={C.dark} />
        </g>
      ))}
      <circle cx="238" cy="76" r="12" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <circle cx="238" cy="76" r="12" fill="none" stroke={C.red} strokeWidth="2" className="ea-pulse" />
      <path d="m232.5 76.5 4 4 7.5-8.5" fill="none" stroke={C.red} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),

  // Breaker panel: six breakers, a main, a feed from the left and an upgrade chevron stack.
  'panel-upgrade': (
    <g className="ea-subject">
      <path d="M62 86h50" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
      <circle cx="62" cy="86" r="4.5" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="112" y="38" width="96" height="128" rx="12" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <rect x="122" y="48" width="76" height="108" rx="6" fill={C.bg} stroke={C.dark} strokeWidth="1.5" opacity=".9" />
      {[130, 164].flatMap((x, c) =>
        [58, 78, 98].map((y, r) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="26" height="14" rx="4" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
            <rect x={x + 3} y={y + 3.5} width="10" height="7" rx="2" fill={C.red} className="ea-seq" style={delay((r * 2 + c) * 0.3)} />
          </g>
        )),
      )}
      <rect x="140" y="122" width="40" height="22" rx="5" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
      <rect x="152" y="129" width="16" height="8" rx="2" fill={C.white} />
      <g fill="none" stroke={C.red} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round">
        <path d="m228 118 10-10 10 10" className="ea-rise" />
        <path d="m228 98 10-10 10 10" className="ea-rise" style={delay(0.45)} />
        <path d="m228 78 10-10 10 10" className="ea-rise" style={delay(0.9)} />
      </g>
    </g>
  ),

  // Wall charger with display, status lights, and a cable running to the connector, current flowing along it.
  'ev-charger': (
    <g className="ea-subject" transform="translate(-10 0)">
      <rect x="98" y="44" width="60" height="104" rx="16" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <rect x="108" y="56" width="40" height="28" rx="7" fill={C.dark} />
      <path d="m131 60-9 13h7l-3 9 11-14h-7Z" fill={C.white} />
      {[113, 128, 143].map((x, i) => (
        <circle key={x} cx={x} cy="98" r="3.5" fill={C.red} className="ea-seq" style={delay(i * 0.4)} />
      ))}
      <rect x="116" y="112" width="24" height="24" rx="8" fill={C.bg} stroke={C.dark} strokeWidth="2.5" />
      <path d="M158 118c32 0 28 36 56 36" fill="none" stroke={C.dark} strokeWidth="6" strokeLinecap="round" />
      <path d="M158 118c32 0 28 36 56 36" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" className="ea-flow" style={{ '--ea-d': '-12px' } as CSSProperties} />
      <rect x="214" y="142" width="32" height="24" rx="8" fill={C.red} stroke={C.dark} strokeWidth={W} />
      <path d="M246 149h10M246 159h10" stroke={C.dark} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M222 148v12" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
    </g>
  ),
};

/**
 * Custom card artwork for the electrical services. One 320x200 canvas (sliced like object-cover, subject kept inside x 70-250),
 * one palette (#8F3328, #702820, white, #F5F2EF), one 3-unit stroke with round caps, and one backdrop, so the four read as a set.
 * Motion is slow and ambient (see `.ea-*` in globals.css) and is switched off for reduced-motion users.
 */
export function ElectricalCardArt({ scene }: { scene: ElectricalScene }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false" className="absolute inset-0 h-full w-full" data-scene={scene}>
      <Backdrop />
      {SCENES[scene]}
    </svg>
  );
}
