import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceGlyph } from '@/components/icons/DanikaIcon';

/**
 * One service card for the Plumbing Services and Electrical Services index pages, so both pages share exactly the same card:
 * icon tile top left, then title, summary, and "View service" pinned to the bottom edge so it lines up across a row.
 * Surface, radius, shadow, border and hover (2px lift) come from the shared card system (`card-interactive`, globals.css).
 */
export function ServiceIndexCard({ slug, title, summary }: { slug: string; title: string; summary: string }) {
  return (
    <Link href={`/${slug}`} className="group card-interactive flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
      <ServiceGlyph slug={slug} />
      <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-primary-dark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-soft">{summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-primary">View service <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden /></span>
    </Link>
  );
}
