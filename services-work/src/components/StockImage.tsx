import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { Zap } from 'lucide-react';
import stock from '@/data/stock.json';
import { cn } from '@/lib/utils';

type Slot = keyof typeof stock;

/**
 * Slot for licensed stock photography used where Danika has no genuine company photo.
 * - If the optimised file exists in /public/images/stock it is shown as a plain image (no on-image label).
 * - If it does not exist yet, a branded placeholder is rendered instead: no broken images, no fake photos.
 */
export function StockImage({ slot, sizes, className, position = 'center', compact = false, zoom = false }: { slot: Slot; sizes: string; className?: string; position?: string; compact?: boolean; zoom?: boolean }) {
  const s = stock[slot];
  const exists = fs.existsSync(path.join(process.cwd(), 'public', 'images', 'stock', s.file));

  return (
    <div className={cn('absolute inset-0 overflow-hidden bg-primary-dark', className)}>
      {exists ? (
        <>
          <Image src={`/images/stock/${s.file}`} alt={s.alt} fill sizes={sizes} loading="lazy" className={cn('object-cover', zoom && 'img-zoom')} style={{ objectPosition: position }} />
          {!compact && <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" aria-hidden />}
        </>
      ) : (
        <div className="blueprint absolute inset-0 grid place-items-center bg-primary-dark" aria-hidden>
          <Zap className="h-24 w-24 text-white/80" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}
