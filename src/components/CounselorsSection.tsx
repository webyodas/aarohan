import { useEffect, useRef } from 'react';
import { ArrowUpRight, Globe, MapPin, Quote, Video } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';
import { clamp, easeOutCubic, prefersReducedMotion, smoothDamp } from '../motion/oilMotion';
import type { Counselor } from '../types';

interface CounselorsSectionProps {
  counselors: Counselor[];
  selectedCounselorId: number | null;
  onSelectCounselor: (counselor: Counselor) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function CounselorsSection({
  counselors,
  selectedCounselorId,
  onSelectCounselor,
}: CounselorsSectionProps) {
  const isSingle = counselors.length === 1;
  const quoteCardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Clean inline highlight sweep as Quote enters view (zero sticky trap, zero laser lines)
  useEffect(() => {
    const card = quoteCardRef.current;
    const pill = pillRef.current;
    if (!card || !pill || prefersReducedMotion()) return;

    let cur = 0;
    let target = 0;
    const vel = { val: 0 };
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const windowH = window.innerHeight || 900;
      const rect = card.getBoundingClientRect();
      target = clamp((windowH * 0.9 - rect.top) / Math.max(1, windowH * 0.35), 0, 1);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      cur = smoothDamp(cur, target, vel, 0.14, 6, dt);
      const eased = easeOutCubic(cur);
      pill.style.setProperty('--pill-sweep', eased.toFixed(3));
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="counselors" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            {isSingle ? 'Meet your counsellor' : 'Choose your counsellor'}
          </h2>
          <p className="mt-2.5 text-base text-[var(--ink-secondary)]">
            Every session begins with unhurried listening, practical structure, and genuine respect for the individual.
          </p>
        </div>

        {isSingle && counselors[0] ? (
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full rounded-[1.75rem] border border-[var(--border-hairline)] bg-white p-2 shadow-sm">
                <div className="h-full overflow-hidden rounded-[1.35rem] bg-[#E8F2FF]">
                  <img
                    src="/assets/center-space.jpg"
                    alt="Sunlit counselling room at Aarohan Center in Palghar West with welcoming seating and a brass compass"
                    width={960}
                    height={720}
                    loading="lazy"
                    className="block h-full min-h-[250px] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CounselorCard
                counselor={counselors[0]}
                isSelected={selectedCounselorId === counselors[0].id}
                onSelect={() => onSelectCounselor(counselors[0])}
                featured
              />
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {counselors.map((counselor) => (
              <CounselorCard
                key={counselor.id}
                counselor={counselor}
                isSelected={selectedCounselorId === counselor.id}
                onSelect={() => onSelectCounselor(counselor)}
              />
            ))}
          </div>
        )}

        {/* Clean, Grounded Anchor Quote Band (Normal Flow) */}
        <div
          ref={quoteCardRef}
          className="mt-12 rounded-[1.75rem] bg-[#062357] px-6 py-9 text-white shadow-xl shadow-[#062357]/12 sm:px-10 sm:py-11"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF941A] text-[#062357]">
              <Quote className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            </div>
            <blockquote className="font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl lg:text-[1.7rem]">
              “{CENTER_INFO.quotePrefix}
              <span ref={pillRef} className="quote-highlight-pill">
                {CENTER_INFO.quoteHighlight}
              </span>
              ”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

function CounselorCard({
  counselor,
  isSelected,
  onSelect,
  featured = false,
}: {
  counselor: Counselor;
  isSelected: boolean;
  onSelect: () => void;
  featured?: boolean;
}) {
  const statusStyles =
    counselor.availability_status === 'Available'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : counselor.availability_status === 'Busy'
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <article
      className={`aarohan-card flex h-full flex-col justify-between rounded-[1.75rem] border bg-white p-6 shadow-sm sm:p-8 ${
        isSelected
          ? 'border-[#1669D9] ring-2 ring-[#1669D9]/25'
          : 'border-[var(--border-hairline)] hover:border-[#1669D9]/45'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {counselor.avatar_url ? (
              <img
                src={counselor.avatar_url}
                alt={counselor.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              />
            ) : (
              <div
                className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-sm"
                style={{ backgroundColor: counselor.avatar_color || '#062357' }}
                aria-hidden="true"
              >
                {getInitials(counselor.name)}
              </div>
            )}

            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                {counselor.name}
              </h3>
              <p className="text-sm font-medium text-[#1669D9]">{counselor.role}</p>
              {counselor.experience && (
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{counselor.experience}</p>
              )}
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles}`}
          >
            {counselor.availability_status}
          </span>
        </div>

        <p className={`mt-5 leading-relaxed text-[var(--ink-secondary)] ${featured ? 'text-base' : 'text-sm'}`}>
          {counselor.bio}
        </p>

        {counselor.specializations.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {counselor.specializations.slice(0, featured ? 6 : 4).map((spec) => (
              <span
                key={spec}
                className="rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-medium text-[var(--ink-primary)]"
              >
                {spec}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
          {counselor.session_modes.map((mode) => {
            const isOnline = mode.toLowerCase().includes('online') || mode.toLowerCase().includes('video');
            return (
              <div key={mode} className="flex items-center gap-2">
                {isOnline ? (
                  <Video className="h-4 w-4 shrink-0 text-[#1669D9]" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <MapPin className="h-4 w-4 shrink-0 text-[#FF8E16]" strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>{mode}</span>
              </div>
            );
          })}
          {counselor.languages && (
            <div className="flex items-center gap-2 sm:col-span-2">
              <Globe className="h-4 w-4 shrink-0 text-[#1669D9]" strokeWidth={1.8} aria-hidden="true" />
              <span>Languages: {counselor.languages}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onSelect}
          className="aarohan-btn group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[#062357] py-2 pl-5 pr-2 text-sm font-semibold text-white hover:bg-[#0B357E] sm:w-auto sm:justify-start"
        >
          <span>Consult with {counselor.name}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF941A] text-[#062357] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
        </button>
      </div>
    </article>
  );
}
