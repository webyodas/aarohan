import { useEffect, useRef } from 'react';
import { MARQUEE_ITEMS } from '../data/aarohanContent';
import { clamp, prefersReducedMotion, smoothDamp } from '../motion/oilMotion';

export function KineticMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    const strip = stripRef.current;
    if (!track || !firstGroup || prefersReducedMotion()) return;

    let currentX = 0;
    const baseCruise = 0.72;
    let scrollBoost = 0;
    const velBoost = { val: 0 };
    let lastScrollY = window.scrollY || 0;
    let isHovered = false;
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = clamp(y - lastScrollY, -100, 100);
      lastScrollY = y;
      scrollBoost = clamp(scrollBoost + delta * 0.16, -14, 18);
    };

    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    strip?.addEventListener('mouseenter', onEnter, { passive: true });
    strip?.addEventListener('mouseleave', onLeave, { passive: true });

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      scrollBoost = smoothDamp(scrollBoost, 0, velBoost, 0.3, 120, dt);
      const cruise = isHovered ? baseCruise * 0.3 : baseCruise;
      currentX -= (cruise + scrollBoost) * (dt * 60);

      const groupWidth = firstGroup.offsetWidth;
      if (groupWidth > 0) {
        if (currentX <= -groupWidth) currentX += groupWidth;
        else if (currentX > 0) currentX -= groupWidth;
      }

      track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      strip?.removeEventListener('mouseenter', onEnter);
      strip?.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={stripRef} className="marquee-strip py-3.5" aria-hidden="true">
      <div ref={trackRef} className="marquee-track">
        {[0, 1, 2].map((groupIdx) => (
          <div
            key={groupIdx}
            ref={groupIdx === 0 ? firstGroupRef : undefined}
            className="marquee-group text-sm font-semibold text-[var(--ink-secondary)]"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${groupIdx}-${item}`} className="inline-flex items-center gap-6">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF941A]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
