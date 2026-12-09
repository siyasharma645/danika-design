import type { CSSProperties, ReactNode } from 'react';
import { Backdrop, C, W, delay } from '@/components/ElectricalCardArt';

export type PlumbingScene = 'emergency-plumbing' | 'drain-cleaning' | 'water-heater' | 'sewer-repair';

const DROP = 'M0 0c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15Z';

const SCENES: Record<PlumbingScene, ReactNode> = {
  // A pipe run on hangers with a leaking joint: drops fall into a rippling puddle.
  'emergency-plumbing': (
    <g className="ea-subject">
      <path d="M92 70V52M228 70V52M80 52h24M216 52h24" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
      <rect x="62" y="70" width="196" height="26" rx="6" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <rect x="144" y="64" width="32" height="38" rx="6" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
      <path d="M152 70v26M168 70v26" stroke={C.white} strokeWidth="2" opacity=".7" />
      <path d="M160 102v3" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
      {[[156, 0], [164, 0.9]].map(([x, d]) => (
        <path key={x} d={DROP} transform={`translate(${x} 108) scale(.62)`} fill={C.red} stroke={C.dark} strokeWidth="2.5" strokeLinejoin="round" className="ea-drop" style={delay(d)} />
      ))}
      <ellipse cx="160" cy="148" rx="40" ry="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <ellipse cx="160" cy="148" rx="40" ry="6" fill="none" stroke={C.red} strokeWidth="2" className="ea-pulse" />
    </g>
  ),

  // Floor drain seen from above, grate turning slowly, an auger cable feeding in with a red tip.
  'drain-cleaning': (
    <g className="ea-subject">
      <circle cx="160" cy="100" r="52" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <circle cx="160" cy="100" r="41" fill={C.bg} stroke={C.dark} strokeWidth="1.5" opacity=".95" />
      <g className="ea-swirl">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <rect key={a} x="156" y="65" width="8" height="17" rx="4" fill={C.white} stroke={C.dark} strokeWidth="2" transform={`rotate(${a} 160 100)`} />
        ))}
      </g>
      <circle cx="160" cy="100" r="11" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
      <path d="M58 150c28 0 44-18 58-40" fill="none" stroke={C.dark} strokeWidth="6" strokeLinecap="round" />
      <path d="M58 150c28 0 44-18 58-40" fill="none" stroke={C.white} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 5" className="ea-flow" style={{ '--ea-d': '-14px' } as CSSProperties} />
      <circle cx="116" cy="110" r="6" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
    </g>
  ),

  // Storage tank: thermostat dial, cold (dark) and hot (brick) supply stubs, heat rising inside.
  'water-heater': (
    <g className="ea-subject">
      <path d="M144 38V24h-10M176 38V24h10" fill="none" stroke={C.dark} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 38V24h10" fill="none" stroke={C.red} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="124" y="38" width="72" height="122" rx="20" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <path d="M134 62h52" stroke={C.dark} strokeWidth="1.5" opacity=".25" />
      <circle cx="160" cy="80" r="9" fill={C.bg} stroke={C.dark} strokeWidth="2.5" />
      <path d="m160 80 5-5" stroke={C.red} strokeWidth="2.5" strokeLinecap="round" />
      {[142, 160, 178].map((x, i) => (
        <path key={x} d="M0 40c-6-6 6-10 0-16s6-10 0-16" transform={`translate(${x} 100)`} fill="none" stroke={C.red} strokeWidth="2.5" strokeLinecap="round" className="ea-heat" style={delay(i * 0.6)} />
      ))}
      <path d="M140 160v8M180 160v8" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
    </g>
  ),

  // Buried main line, a cleanout riser to grade, a repair sleeve, and an inspection camera lighting the pipe.
  'sewer-repair': (
    <g className="ea-subject">
      <path d="M58 64h86M176 64h86" stroke={C.dark} strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" opacity=".45" />
      <rect x="150" y="62" width="20" height="50" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <rect x="143" y="50" width="34" height="12" rx="4" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
      <rect x="58" y="106" width="204" height="30" rx="8" fill={C.white} stroke={C.dark} strokeWidth={W} />
      <path d="M150 108h20" stroke={C.white} strokeWidth="5" />
      <path d="M112 121 146 106v30Z" fill={C.red} opacity=".2" className="ea-seq" />
      <path d="M58 121h30" stroke={C.dark} strokeWidth={W} strokeLinecap="round" />
      <rect x="88" y="113" width="24" height="16" rx="5" fill={C.dark} />
      <circle cx="108" cy="121" r="4" fill={C.white} />
      <rect x="198" y="100" width="24" height="42" rx="6" fill={C.red} stroke={C.dark} strokeWidth="2.5" />
      <path d="M205 100v42M215 100v42" stroke={C.white} strokeWidth="2" opacity=".7" />
      <path d="M92 156h10M148 160h14M212 156h10" stroke={C.dark} strokeWidth="2" strokeLinecap="round" opacity=".25" />
    </g>
  ),
};

/** Custom card artwork for the plumbing services. Same canvas, palette, stroke and backdrop as ElectricalCardArt, so both categories read as one set. */
export function PlumbingCardArt({ scene }: { scene: PlumbingScene }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false" className="absolute inset-0 h-full w-full" data-scene={scene}>
      <Backdrop />
      {SCENES[scene]}
    </svg>
  );
}
