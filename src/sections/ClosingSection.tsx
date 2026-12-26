import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Layers, Sparkles } from 'lucide-react';
import { SynoraMark, SynoraWordmark, ViewfinderBrackets } from '../components/SynoraBrand';

interface ClosingSectionProps {
  theme: 'dark' | 'light';
  onNavigate: (id: string) => void;
}

const FINAL_STATS = [
  { value: '4', label: 'Role-Guarded Portals', sub: 'Admin • Doctor • TA • Student' },
  { value: '25+', label: 'Implemented Views', sub: 'Lazy-loaded React 19 routes' },
  { value: '7', label: 'Typed Service Contracts', sub: 'API & SignalR ready' },
  { value: '2', label: 'Adaptive Themes', sub: 'CALM FLOW Dark & Light' },
];

export const ClosingSection: React.FC<ClosingSectionProps> = ({ theme, onNavigate }) => {
  return (
    <section
      id="closing"
      className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-14 text-center sm:px-8 lg:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="synora-glass-elevated relative mx-auto w-full max-w-5xl overflow-hidden rounded-[36px] px-6 py-14 sm:px-12 sm:py-20"
      >
        <ViewfinderBrackets size="lg" className="m-5 opacity-55" />

        {/* Ambient halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -z-10 h-64 w-96 -translate-x-1/2 rounded-full blur-[90px]"
          style={{ background: 'rgba(45, 212, 191, 0.22)' }}
        />

        {/* Prominent Animated SYNORA Logo */}
        <div className="mx-auto mb-7 flex w-fit flex-col items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--synora-teal-500)]/45 bg-[var(--bg-glass-subtle)] shadow-[var(--shadow-teal-glow)]">
            <span className="animate-pulse-ring absolute -inset-1.5 rounded-3xl border border-[var(--synora-teal-500)]/35" />
            <SynoraMark theme={theme} className="h-12 w-12" />
          </div>
          <SynoraWordmark theme={theme} className="h-8 sm:h-10" />
        </div>

        {/* Closing Headline */}
        <h2 className="mx-auto max-w-3xl text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]">
          One Ecosystem. Smarter Universities.{' '}
          <span className="synora-text-accent">Better Experiences.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Developed as a graduation project at the{' '}
          <strong className="text-[var(--text-primary)]">
            Faculty of Computers and Information, Minia University (Academic Year 2026 / 2027)
          </strong>
          . Clearer Data • Smarter Decisions — Your academic life, in sync.
        </p>

        {/* Verified Summary Metrics */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {FINAL_STATS.map((st, idx) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + idx * 0.08 }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3.5 py-4"
            >
              <p className="font-mono-num synora-text-accent text-3xl font-extrabold">{st.value}</p>
              <p className="mt-1 text-xs font-bold text-[var(--text-primary)]">{st.label}</p>
              <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">{st.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Final Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="synora-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            <ArrowUp className="h-4 w-4" />
            Replay Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate('architecture')}
            className="synora-btn-secondary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            <Layers className="h-4 w-4 text-[var(--synora-teal-500)]" />
            Inspect Architecture
          </button>
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] pt-6 text-[11px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[var(--synora-teal-500)]" />
            Official SYNORA Interactive Product Showcase
          </span>
          <span>•</span>
          <span>CALM FLOW Design System</span>
          <span>•</span>
          <span>Frontend Demo Simulation • Ready for ASP.NET Core &amp; FastAPI</span>
        </footer>
      </motion.div>
    </section>
  );
};
