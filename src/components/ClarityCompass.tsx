import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Rocket,
  Target,
} from 'lucide-react';
import { COMPASS_PATHS, type CompassPath } from '../data/aarohanContent';
import { clamp, easeOutCubic, prefersReducedMotion, smoothDamp } from '../motion/oilMotion';

interface ClarityCompassProps {
  onSelectPath: (path: CompassPath) => void;
}

function PathIcon({ name }: { name: CompassPath['iconName'] }) {
  switch (name) {
    case 'compass':
      return <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'help-circle':
      return <HelpCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'target':
      return <Target className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ClarityCompass({ onSelectPath }: ClarityCompassProps) {
  const [activeId, setActiveId] = useState<string>(COMPASS_PATHS[0].id);
  const detailRef = useRef<HTMLDivElement>(null);
  const current = COMPASS_PATHS.find((p) => p.id === activeId) || COMPASS_PATHS[0];

  const gridRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Original Aarohan Ascending Stair-Step Elevation (normal flow, zero sticky pin)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const currentP = [0, 0, 0, 0];
    const targetP = [0, 0, 0, 0];
    const vels = [{ val: 0 }, { val: 0 }, { val: 0 }, { val: 0 }];
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const windowH = window.innerHeight || 900;
      const rect = grid.getBoundingClientRect();
      const baseProgress = clamp(
        (windowH * 0.94 - rect.top) / Math.max(1, windowH * 0.42),
        0,
        1
      );
      tilesRef.current.forEach((_, idx) => {
        const delayStart = idx * 0.12;
        targetP[idx] = clamp((baseProgress - delayStart) / (1 - delayStart), 0, 1);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      tilesRef.current.forEach((tile, idx) => {
        if (!tile) return;
        currentP[idx] = smoothDamp(currentP[idx], targetP[idx], vels[idx], 0.14, 6, dt);
        const eased = easeOutCubic(currentP[idx]);
        const lift = (1 - eased) * (18 + idx * 10);
        const opacity = clamp(0.3 + eased * 0.7, 0.3, 1);
        tile.style.setProperty('--ascent-ty', `${lift.toFixed(1)}px`);
        tile.style.setProperty('--ascent-opacity', opacity.toFixed(3));
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="compass" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Where does your journey begin today?
          </h2>
          <p className="mt-2.5 text-base text-[var(--ink-secondary)]">
            Tap the shift that resonates right now to see what our first session focuses on.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Counselling focus shifts"
        >
          {COMPASS_PATHS.map((item, idx) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tilesRef.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveId(item.id);
                  if (window.innerWidth < 1024) {
                    detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }
                }}
                className={`ascent-tile aarohan-card flex flex-col items-start rounded-2xl border p-4 text-left ${
                  selected
                    ? 'border-[#062357] bg-[#062357] text-white shadow-lg shadow-[#062357]/15'
                    : 'border-[var(--border-hairline)] bg-white text-[var(--ink-primary)] hover:border-[#1669D9]/45 hover:bg-[#EAF3FF]/65'
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    selected
                      ? 'bg-[#FF941A] text-[#062357]'
                      : item.tint === 'ice'
                        ? 'bg-[#EAF3FF] text-[#1669D9]'
                        : 'bg-[#FFF3E4] text-[#C85A00]'
                  }`}
                >
                  <PathIcon name={item.iconName} />
                </div>

                <div className="font-display mt-3.5 flex flex-wrap items-center gap-1.5 text-base font-bold">
                  <span>{item.fromLabel}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${selected ? 'text-[#FF941A]' : 'text-[#FF8E16]'}`}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span className={selected ? 'text-[#8CC4FF]' : 'text-[#1669D9]'}>
                    {item.toLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div
          ref={detailRef}
          role="tabpanel"
          className="mt-5 rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-[#EAF3FF] px-3.5 py-1 text-xs font-semibold text-[#1669D9]">
                Recommended focus: {current.recommendedService}
              </span>
              <h3 className="font-display mt-3.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                {current.summary}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectPath(current)}
                  className="aarohan-btn group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[#FF941A] py-2 pl-5 pr-2 text-sm font-bold text-[#062357] hover:bg-[#FFA33B] active:scale-[0.98] sm:w-auto sm:justify-start"
                >
                  <span>Start with this path</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#062357] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F8FF] p-5 sm:p-6 lg:col-span-5">
              <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                What we work on together
              </h4>
              <ul className="mt-4 space-y-3.5">
                {current.firstSessionFocus.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1669D9]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
