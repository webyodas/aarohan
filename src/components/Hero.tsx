import { useEffect, useRef } from 'react';
import { ArrowUpRight, Compass, UserCheck } from 'lucide-react';
import { clamp, prefersReducedMotion, smoothDamp } from '../motion/oilMotion';
import type { Counselor } from '../types';

interface HeroProps {
  counselors: Counselor[];
  onScheduleClick: () => void;
  onExploreCompass: () => void;
}

export function Hero({ counselors, onScheduleClick, onExploreCompass }: HeroProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const leadNames =
    counselors.length <= 1
      ? counselors[0]?.name || 'Prahlad Rawal'
      : `${counselors[0]?.name || 'Prahlad Rawal'} + ${counselors.length - 1} more`;

  // Subtle vertical parallax depth as user scrolls away from hero
  useEffect(() => {
    const visual = visualRef.current;
    const img = imgRef.current;
    if (!visual || !img || prefersReducedMotion()) return;

    let curY = 0;
    let targetY = 0;
    const velY = { val: 0 };
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      if (window.innerWidth <= 1024) {
        targetY = 0;
        return;
      }
      const s = clamp(window.scrollY || 0, 0, 520);
      targetY = s * 0.055;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      curY = smoothDamp(curY, targetY, velY, 0.16, 200, dt);
      visual.style.transform = `translate3d(0, ${curY.toFixed(1)}px, 0)`;
      img.style.transform = `translate3d(0, ${(-curY * 0.45).toFixed(1)}px, 0) scale(1.03)`;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-x-clip pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-gradient-to-b from-[#E3F0FF]/85 via-[#F2F8FF]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h1 className="font-display text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.45rem]">
              Distraction is not your enemy,{' '}
              <span className="mt-1 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="inline-block rounded-full bg-[#FF941A] px-4 py-0.5 text-[#062357] shadow-xs">
                  Direction
                </span>
                <span className="text-[#1669D9]">is your solution.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Aarohan is a counselling and guidance center in Palghar West that helps children, students, and families turn potential into calm, lasting purpose.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onScheduleClick}
                className="aarohan-btn group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[#062357] py-2 pl-6 pr-2 text-base font-semibold text-white shadow-lg shadow-[#062357]/15 hover:bg-[#0B357E] active:scale-[0.98] sm:w-auto sm:justify-start"
              >
                <span>Schedule a Session</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF941A] text-[#062357] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.1} aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreCompass}
                className="aarohan-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#062357]/15 bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#1669D9]/45 hover:bg-[#EAF3FF] sm:w-auto"
              >
                <Compass className="h-4.5 w-4.5 text-[#1669D9]" strokeWidth={1.8} aria-hidden="true" />
                <span>Explore Focus Areas</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1669D9]">
                <UserCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  Palghar West &amp; Online Guidance
                </p>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  Personal sessions with {leadNames}
                </p>
              </div>
            </div>
          </div>

          <div ref={visualRef} className="lg:col-span-6">
            <div className="rounded-[2rem] border border-[#062357]/10 bg-white/85 p-2 shadow-xl shadow-[#062357]/10 sm:p-2.5">
              <div className="overflow-hidden rounded-[1.55rem] bg-[#E8F2FF]">
                <img
                  ref={imgRef}
                  src="/assets/hero-ascent.jpg"
                  alt="A young student looking toward sunlit blue mountain peaks and an ascending golden path"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  className="block aspect-[16/10] w-full object-cover object-center sm:aspect-[16/11]"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 pb-1.5 pt-1 text-xs text-[var(--ink-secondary)] sm:text-sm">
                <span className="font-semibold text-[var(--ink-primary)]">
                  Support for children, students &amp; parents
                </span>
                <span className="rounded-full bg-[#FFF3E4] px-3 py-1 text-xs font-semibold text-[#B94E00]">
                  Private 1-on-1 &amp; School Workshops
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
