import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CENTER_INFO } from '../data/aarohanContent';

interface MobileStickyBarProps {
  onScheduleClick: () => void;
}

export function MobileStickyBar({ onScheduleClick }: MobileStickyBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-lg md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={CENTER_INFO.phoneHref}
          className="aarohan-btn flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[#F7FBFF] py-3 text-xs font-bold text-[var(--ink-primary)]"
        >
          <Phone className="h-4 w-4 text-[#1669D9]" strokeWidth={2} aria-hidden="true" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={onScheduleClick}
          className="aarohan-btn flex flex-[1.45] items-center justify-center gap-1.5 rounded-xl bg-[#062357] py-3 text-xs font-bold text-white shadow-md shadow-[#062357]/15"
        >
          <Calendar className="h-4 w-4 text-[#FF941A]" strokeWidth={2} aria-hidden="true" />
          <span>Schedule</span>
        </button>

        <a
          href={`${CENTER_INFO.whatsappHref}?text=${encodeURIComponent(
            'Namaste Aarohan Center, I would like to inquire about a counselling session.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="aarohan-btn flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
