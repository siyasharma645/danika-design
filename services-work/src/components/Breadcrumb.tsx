import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Crumb = { label: string; href?: string };

/**
 * The one breadcrumb for every interior page.
 *  - `tone="light"` for cream/white backgrounds, `tone="dark"` for brick or deep-brick bands: earlier links stay quiet, the current page is brighter and semibold.
 *  - Chevron separators, one size, one gap, one type scale (text-sm / leading-6) everywhere. The last item is the current page (aria-current, not a link).
 *  - Each chevron leads its crumb, so a crumb never wraps away from its own separator and no line ends on a dangling chevron.
 *  - Desktop and tablet stay on one line. On narrow phones earlier links never shrink or break; if the current page does not fit beside them it moves to its own line and may use two lines before an ellipsis (the full title is the page heading right below and is also set as the tooltip), so nothing overflows.
 * Links, hierarchy and routes are passed in by each page; this component only draws them.
 */
export function Breadcrumb({ items, tone = 'light', className }: { items: Crumb[]; tone?: 'light' | 'dark'; className?: string }) {
  const dark = tone === 'dark';
  return (
    <nav aria-label="Breadcrumb" className={cn('mb-5 w-0 min-w-full text-sm leading-6', className)}>
      <ol className="flex min-w-0 flex-wrap items-start gap-x-1.5 gap-y-0.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className={cn('flex items-start gap-x-1.5', last ? 'min-w-0' : 'shrink-0')}>
              {i > 0 && <ChevronRight className={cn('mt-[5px] h-3.5 w-3.5 shrink-0', dark ? 'text-white/50' : 'text-fg-soft/60')} aria-hidden />}
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined} title={item.label} className={cn('min-w-0 font-semibold [overflow-wrap:anywhere] line-clamp-2', dark ? 'text-white' : 'text-primary-dark')}>{item.label}</span>
              ) : (
                <Link href={item.href} className={cn('whitespace-nowrap rounded-sm underline-offset-4 transition-colors hover:underline', dark ? 'text-white/75 hover:text-white focus-visible:outline-white' : 'text-fg-soft hover:text-primary-dark')}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
