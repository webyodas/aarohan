import { useEffect, useRef } from 'react';
import {
  BookOpen,
  Check,
  GraduationCap,
  HeartHandshake,
  Plane,
  Smile,
  Users,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/aarohanContent';
import { clamp, easeOutCubic, prefersReducedMotion, smoothDamp } from '../motion/oilMotion';

interface ServicesSectionProps {
  selectedService: string;
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'smile':
      return <Smile className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'plane':
      return <Plane className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    case 'users':
      return <Users className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ServicesSection({ selectedService, onSelectService }: ServicesSectionProps) {
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  // Subtle Depth-Scale Rise per card (distinct from Clarity Compass & Hero)
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const currentP = cardsRef.current.map(() => 0);
    const targetP = cardsRef.current.map(() => 0);
    const velRefs = cardsRef.current.map(() => ({ val: 0 }));
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const windowH = window.innerHeight || 900;
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const startY = windowH * 0.96;
        const endY = windowH * 0.7;
        targetP[i] = clamp((startY - rect.top) / Math.max(1, startY - endY), 0, 1);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        currentP[i] = smoothDamp(currentP[i], targetP[i], velRefs[i], 0.14, 6, dt);
        const eased = easeOutCubic(currentP[i]);
        const ty = (1 - eased) * 18;
        const scale = 0.965 + eased * 0.035;
        const opacity = clamp(0.35 + eased * 0.65, 0.35, 1);

        card.style.setProperty('--depth-ty', `${ty.toFixed(1)}px`);
        card.style.setProperty('--depth-scale', scale.toFixed(3));
        card.style.setProperty('--depth-opacity', opacity.toFixed(3));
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
    <section id="services" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Counselling services built around every stage of growth
          </h2>
          <p className="mt-2.5 text-base text-[var(--ink-secondary)]">
            Tap any area below to select it for your upcoming consultation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((service, idx) => {
            const isSelected = selectedService === service.title;
            const bgTone =
              service.tint === 'peach'
                ? 'bg-[#FFF5E9] border-[#FF941A]/25 hover:border-[#FF941A]/60'
                : 'bg-[#EDF5FF] border-[#1669D9]/20 hover:border-[#1669D9]/55';
            const iconTone =
              service.tint === 'peach'
                ? 'bg-white text-[#C85A00] border border-[#FF941A]/25'
                : 'bg-white text-[#1669D9] border border-[#1669D9]/20';

            return (
              <article
                key={service.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`depth-card aarohan-card flex flex-col justify-between rounded-[1.5rem] border p-6 sm:p-7 ${bgTone} ${service.spanClass} ${
                  isSelected ? 'ring-2 ring-[#062357] ring-offset-2 ring-offset-[#F7FBFF]' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconTone}`}>
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                      {service.audience}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-center gap-2 text-sm font-medium text-[var(--ink-primary)]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#1669D9]" strokeWidth={2.2} aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#062357]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectService(service.title);
                      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`aarohan-btn inline-flex items-center gap-2 text-xs font-bold ${
                      isSelected
                        ? 'text-[#062357]'
                        : 'text-[#1669D9] hover:text-[#062357]'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Selected for appointment ✓' : 'Select this focus area'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
