'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/**
 * Full-bleed hero background video: decoration only, no player UI of any kind (no buttons, no controls, not focusable).
 *  - The poster (a still of the video's first frame) is a priority next/image, so it is the LCP element and paints immediately.
 *    The video fades in over it once its first frame is actually presented, and stays visible from then on (it never fades back
 *    to the poster, and the loop restart never shows it), so nothing flashes. The hero has a fixed min-height: nothing shifts.
 *  - Seamless loop: the files in /public/video end with a short dissolve into the opening frames, so the last frame flows straight
 *    into the first one and the native `loop` restart has no visible jump. If you re-encode the footage, keep that property.
 *  - No <source> is rendered on the server: after hydration we pick ONE file (480p on phones, WebM where supported, else MP4),
 *    so phones never download the desktop file. Without JavaScript the poster simply stays.
 *  - Poster only (nothing downloaded): reduced motion, Save-Data, or a 2G connection. Autoplay blocked (e.g. iOS Low Power Mode):
 *    the poster stays, and playback starts on the visitor's first tap or key press anywhere on the page.
 *  - Pauses while scrolled out of view or the tab is hidden, to save battery and data. Muted, playsInline, looping, no audio track.
 * The caller layers the dark gradient and text above this.
 */
export function HeroVideo({ priority = true }: { priority?: boolean } = {}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false); // first frame is on screen: fade the video in over the poster

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lean = nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '');
    if (calm || lean) return; // poster only

    const small = window.matchMedia('(max-width: 700px)').matches;
    const webm = video.canPlayType('video/webm; codecs="vp9"') !== '';
    video.src = small ? '/video/danika-hero-mobile.mp4' : webm ? '/video/danika-hero.webm' : '/video/danika-hero.mp4';
    video.muted = true; // some browsers only honour autoplay when the property (not just the attribute) is set

    let blocked = false;
    const play = () => video.play().then(() => { blocked = false; }).catch(() => { blocked = true; });
    const reveal = () => {
      if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(() => setShown(true));
      else setShown(true);
    };
    video.addEventListener('playing', reveal, { once: true });
    play();

    // Autoplay was refused by the browser: try once more on the first real gesture. Nothing is shown to the visitor.
    const onGesture = () => { if (blocked) play(); };
    const gestures = ['pointerdown', 'touchstart', 'keydown'] as const;
    gestures.forEach((g) => window.addEventListener(g, onGesture, { passive: true, once: true }));

    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else video.pause(); }, { threshold: 0.05 });
    io.observe(video);

    const onVisibility = () => { if (document.hidden) video.pause(); else play(); };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      video.removeEventListener('playing', reveal);
      gestures.forEach((g) => window.removeEventListener(g, onGesture));
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, []);

  return (
    <div aria-hidden className="hero-bg absolute inset-0 -z-10 overflow-hidden bg-primary-dark">
      <Image
        src="/video/danika-hero-poster.webp"
        alt=""
        fill
        priority={priority}
        quality={85}
        sizes="100vw"
        className="object-cover object-[44%_36%] lg:object-[50%_36%]"
      />
      <video
        ref={ref}
        className={`hero-video pointer-events-none absolute inset-0 h-full w-full object-cover object-[44%_36%] transition-opacity duration-[900ms] ease-out lg:object-[50%_36%] ${shown ? 'opacity-100' : 'opacity-0'}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
      />
    </div>
  );
}
