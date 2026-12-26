import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_STACK_ITEMS, type TechItem } from '../data/synoraData';
import { SectionHeader } from '../components/SynoraBrand';

type FilterKey = 'all' | TechItem['category'];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Technologies' },
  { key: 'frontend', label: 'Frontend (Repo)' },
  { key: 'motion', label: 'Motion' },
  { key: 'backend', label: 'Backend (Target)' },
  { key: 'ai', label: 'AI Service (Target)' },
];

export const TechStackSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visible =
    filter === 'all'
      ? TECH_STACK_ITEMS
      : TECH_STACK_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="stack" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="07"
          eyebrow="Technology Stack"
          title={
            <>
              Verified tools powering{' '}
              <span className="synora-text-accent">today and tomorrow.</span>
            </>
          }
          subtitle="Every technology listed here is verified directly from package.json and the official SYNORA architecture documentation — zero invented dependencies."
          align="center"
        />

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`relative cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-transparent text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tech-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ background: 'var(--gradient-primary-bright)' }}
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Animated Tech Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((tech, idx) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.2) }}
                data-cursor="card"
                className="synora-glass group relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-60"
                  style={{ background: tech.color }}
                />

                <div className="flex items-start justify-between gap-2">
                  <span
                    className="font-mono-num flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-extrabold"
                    style={{
                      background: `${tech.color}1C`,
                      borderColor: `${tech.color}44`,
                      color: tech.color,
                    }}
                  >
                    {tech.abbr}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                    style={{
                      background:
                        tech.status === 'Verified'
                          ? 'var(--status-teal-bg)'
                          : 'var(--status-indigo-bg)',
                      color:
                        tech.status === 'Verified'
                          ? 'var(--status-teal-text)'
                          : 'var(--status-indigo-text)',
                    }}
                  >
                    {tech.status}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">{tech.name}</h3>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{tech.role}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
