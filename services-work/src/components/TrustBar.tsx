import type { CSSProperties } from 'react';
import { BadgeCheck, ExternalLink, FileCheck2, ShieldCheck, Star } from 'lucide-react';
import { SITE } from '@/data/site';
import { TrustPulse } from '@/components/TrustPulse';

/**
 * "The Trust Pulse": a compact two-row credibility strip (about 85px on desktop).
 *  Row 1: three statistics, counted up once. A thin brick-red line then draws across the strip with one small spark riding its tip.
 *  Row 2: the credentials, which fade in with a light stagger once the line has passed.
 * Motion is driven by TrustPulse.tsx (one observer, plays once) and the "Trust Pulse" block in globals.css (CSS only, reduced-motion safe).
 *
 * Every figure comes from data already in the project, nothing is typed in by hand:
 *  - years in business: current year minus SITE.founded (2009)
 *  - Google rating and review count: SITE.rating (4.7, "690+ Google reviews")
 *  - licence number and verification link: SITE.license / SITE.licenseUrl
 * "Licensed & insured" and the one-year warranty are the business's own stated assurances (same wording as the hero and footer).
 * This is now the ONLY trust display on the homepage (the six hero trust cards were removed). This file is a server component; the only client code is TrustPulse.tsx.
 */
const reviewCount = SITE.rating.label.match(/^\d+\+?/)?.[0] ?? '';
const years = new Date().getFullYear() - SITE.founded;

const trustStats = [
  { value: String(years), label: 'Years in business', note: `Since ${SITE.founded}` },
  { value: SITE.rating.value, label: 'Google rating', star: true },
  { value: reviewCount, label: 'Google reviews' },
];

const idx = (i: number) => ({ '--i': i }) as CSSProperties;
const sep = 'sm:border-l sm:border-white/25 sm:first:border-l-0';

export function TrustBar() {
  return (
    <TrustPulse labelledBy="trust-title" className="tp on-red relative isolate overflow-hidden bg-primary-dark py-2 text-white">
      <div className="container-x">
        <h2 id="trust-title" className="sr-only">Why homeowners trust Danika Plumbing &amp; Electric</h2>

        {/* Statistics: three equal columns on every screen; number above label on phones, number beside label from 640px. */}
        <ul className="mx-auto grid max-w-3xl grid-cols-3 sm:h-7">
          {trustStats.map(({ value, label, note, star }, i) => (
            <li
              key={label}
              style={idx(i)}
              data-delay={260 + i * 170}
              className={`tp-stat flex min-w-0 flex-col items-center justify-center px-1 text-center sm:flex-row sm:items-baseline sm:justify-center sm:gap-2 sm:px-4 ${i > 0 ? 'border-l border-white/25' : ''}`}
            >
              <p className="flex items-center font-heading text-[1.25rem] font-bold leading-none text-white tabular-nums sm:text-[1.375rem]">
                <span className="inline-grid tabular-nums">
                  <span className="sr-only">{value}</span>
                  <span aria-hidden className="invisible col-start-1 row-start-1">{value}</span>
                  <span aria-hidden data-count={value} className="col-start-1 row-start-1">{value}</span>
                </span>
                {star && <Star className="ml-1 h-[0.6em] w-[0.6em] fill-white text-white" strokeWidth={1.5} role="img" aria-label="out of 5 stars" />}
              </p>
              <p className="mt-1 text-[0.6875rem] font-medium leading-tight text-white/85 sm:mt-0 sm:text-[0.8125rem]">
                {label}
                {note && <span className="sr-only"> {note}</span>}
                {note && <span aria-hidden className="hidden lg:inline"> since {SITE.founded}</span>}
              </p>
            </li>
          ))}
        </ul>

        {/* The line: draws left to right once, with the spark riding its tip. Decorative only. */}
        <div aria-hidden className="relative my-1.5 h-[7px]">
          <span className="tp-rule absolute inset-x-0 top-1/2 h-px origin-left bg-white/70" />
          <span className="tp-spark-run pointer-events-none absolute inset-0">
            <span className="tp-spark absolute right-0 top-1/2">
              <svg viewBox="0 0 10 10" width="10" height="10" className="block">
                <path d="M5 0 6.1 3.9 10 5 6.1 6.1 5 10 3.9 6.1 0 5 3.9 3.9Z" className="fill-white stroke-[#220c09]" strokeWidth=".6" paintOrder="stroke" />
              </svg>
            </span>
          </span>
        </div>

        {/* Credentials: wrap and centre on phones; one row with hairline separators from 640px. */}
        <ul className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[0.75rem] font-medium leading-5 text-white sm:gap-x-0 sm:text-[0.8125rem]">
          <li style={idx(0)} className={`tp-cred inline-flex items-center gap-1.5 sm:px-6 ${sep}`}>
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-white/90" strokeWidth={1.8} aria-hidden />
            Licensed &amp; Insured
          </li>
          <li style={idx(1)} className={`tp-cred inline-flex flex-wrap items-center justify-center gap-x-1.5 sm:px-6 ${sep}`}>
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-white/90" strokeWidth={1.8} aria-hidden />
            <span>License Verification:</span>
            <a
              href={SITE.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-1 whitespace-nowrap font-semibold tracking-tight underline decoration-white/50 underline-offset-[3px] transition-colors hover:decoration-white"
            >
              <span className="sr-only">Verify license </span>{SITE.license}<span className="sr-only"> with WA L&amp;I (opens in a new tab)</span>
              <ExternalLink className="h-3 w-3 shrink-0 text-white/90" aria-hidden />
            </a>
          </li>
          <li style={idx(2)} className={`tp-cred inline-flex items-center gap-1.5 sm:px-6 ${sep}`}>
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-white/90" strokeWidth={1.8} aria-hidden />
            1-Year Warranty
          </li>
        </ul>
      </div>
    </TrustPulse>
  );
}
