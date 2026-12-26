import React from 'react';
import { PRESENTATION_SECTIONS } from '../data/synoraData';

interface SectionRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

/**
 * Minimal right-edge presentation slide indicator for desktop demos.
 */
export const SectionRail: React.FC<SectionRailProps> = ({ activeSection, onNavigate }) => {
  return (
    <aside
      aria-label="Slide progress"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {PRESENTATION_SECTIONS.map((sec) => {
        const active = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => onNavigate(sec.id)}
            aria-label={`Jump to section ${sec.num}: ${sec.label}`}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5"
          >
            <span
              className={`rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-elevated)] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[var(--text-primary)] uppercase shadow-md backdrop-blur-md transition-all duration-200 ${
                active
                  ? 'translate-x-0 opacity-90'
                  : 'pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              <span className="font-mono-num mr-1.5 text-[var(--synora-teal-500)]">{sec.num}</span>
              {sec.shortLabel}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-6 w-2 bg-[var(--synora-teal-500)] shadow-[0_0_12px_rgba(45,212,191,0.75)]'
                  : 'h-2 w-2 bg-[var(--text-muted)]/45 group-hover:scale-125 group-hover:bg-[var(--synora-teal-400)]'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};
