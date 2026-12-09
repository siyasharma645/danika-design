'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Motion driver for the "Trust Pulse" strip (markup lives in TrustBar.tsx, keyframes in globals.css under "Trust Pulse").
 * - One IntersectionObserver, disconnected on first intersection, so the sequence plays exactly once.
 * - It adds `is-live` to the strip; every reveal, the line draw, the spark and the credential stagger are CSS animations keyed to that class.
 * - It also runs the count-up for each [data-count] element (final value is already in the server HTML; it is only rewritten after the strip is live).
 * - Reduced motion or no IntersectionObserver: `is-live` is added straight away and nothing counts or moves.
 */
function runCounts(root: HTMLElement, timers: number[], frames: number[], duration = 1000) {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const text = el.dataset.count ?? '';
    const m = /^(\d+(?:\.(\d+))?)(\D*)$/.exec(text.trim());
    if (!m) return;
    const end = parseFloat(m[1]);
    const decimals = m[2]?.length ?? 0;
    const suffix = m[3];
    const fmt = (v: number) => v.toFixed(decimals) + suffix;
    const delay = Number(el.dataset.delay ?? 0);

    el.textContent = fmt(0); // still invisible at this point (its fade-in hasn't started)
    timers.push(window.setTimeout(() => {
      let t0 = 0;
      const step = (t: number) => {
        if (!t0) t0 = t;
        const p = Math.min(1, (t - t0) / duration);
        if (p < 1) { el.textContent = fmt(end * (1 - Math.pow(1 - p, 3))); frames.push(requestAnimationFrame(step)); }
        else el.textContent = text; // exact final string, never a rounding artefact
      };
      frames.push(requestAnimationFrame(step));
    }, delay));
  });
}

export function TrustPulse({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    (window as unknown as { __revealReady?: boolean }).__revealReady = true; // keeps the `js` fail-safe in layout.tsx from un-hiding early
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { el.classList.add('is-live'); return; }

    const timers: number[] = [];
    const frames: number[] = [];
    const io = new IntersectionObserver(([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0; // reloaded below the strip: just show it
      if (!entry.isIntersecting && !passed) return;
      io.disconnect();
      el.classList.add('is-live');
      if (!passed) runCounts(el, timers, frames);
    }, { threshold: 0.6 });
    io.observe(el);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      frames.forEach(cancelAnimationFrame);
      el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => { n.textContent = n.dataset.count ?? ''; });
    };
  }, []);

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
