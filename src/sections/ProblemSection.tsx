import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock3, Layers, ShieldAlert } from 'lucide-react';
import { SectionHeader } from '../components/SynoraBrand';
import { PROBLEM_ITEMS } from '../data/synoraData';

const ICONS = [Clock3, Layers, ShieldAlert, AlertTriangle];

export const ProblemSection: React.FC = () => {
  const [mode, setMode] = useState<'before' | 'after'>('after');

  return (
    <section id="problem" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            number="02"
            eyebrow="The Challenge"
            title={
              <>
                Traditional campus management was{' '}
                <span className="synora-text-accent">never built in sync.</span>
              </>
            }
            subtitle="University workflows fragment attendance tracking, administration, compliance alerts, and student planning into disconnected silos. SYNORA replaces friction with continuous flow."
          />

          {/* Interactive Before vs With SYNORA Switch */}
          <div className="inline-flex w-fit shrink-0 items-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] p-1.5 backdrop-blur-xl">
            {(['before', 'after'] as const).map((item) => {
              const active = mode === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`relative cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="problem-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        background:
                          item === 'before'
                            ? 'linear-gradient(135deg, #b91c1c, #7f1d1d)'
                            : 'var(--gradient-primary-bright)',
                      }}
                    />
                  )}
                  {item === 'before' ? 'Traditional Campus' : 'With SYNORA'}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Editorial Story Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {PROBLEM_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx];
            const isAfter = mode === 'after';
            return (
              <motion.article
                key={item.num}
                data-cursor="card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="synora-glass group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-[var(--border-strong)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: isAfter ? 'rgba(45, 212, 191, 0.22)' : 'rgba(248, 113, 113, 0.18)',
                  }}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] transition-colors duration-300"
                      style={{
                        background: isAfter ? 'var(--status-teal-bg)' : 'var(--status-danger-bg)',
                        color: isAfter ? 'var(--status-teal-text)' : 'var(--status-danger-text)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-mono-num text-[11px] font-semibold text-[var(--text-muted)]">
                        PAIN POINT {item.num}
                      </span>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className="font-mono-num text-xl font-extrabold"
                      style={{ color: isAfter ? 'var(--synora-teal-500)' : 'var(--status-danger-text)' }}
                    >
                      {isAfter ? item.metric : 'Manual'}
                    </p>
                    <p className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                      {isAfter ? item.metricLabel : 'Error-prone'}
                    </p>
                  </div>
                </div>

                {/* Animated Transformation Copy */}
                <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase">
                    {isAfter ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--status-teal-text)]" />
                        <span className="text-[var(--status-teal-text)]">SYNORA Resolution</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5 text-[var(--status-danger-text)]" />
                        <span className="text-[var(--status-danger-text)]">Legacy Friction</span>
                      </>
                    )}
                  </div>
                  <motion.p
                    key={mode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    {isAfter ? item.after : item.before}
                  </motion.p>
                </div>

                {/* Subtle Bottom Flow Bar */}
                <div className="mt-5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span>{isAfter ? 'Spreadsheet silos' : 'High lecture overhead'}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--synora-teal-500)]" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {isAfter ? 'Connected real-time flow' : 'Zero compliance insight'}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
