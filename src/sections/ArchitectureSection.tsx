import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Cpu,
  Database,
  Layers,
  Radio,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { ARCHITECTURE_NODES, type ArchNode } from '../data/synoraData';
import { SectionHeader } from '../components/SynoraBrand';

const NODE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'react-ui': Layers,
  'service-contracts': ShieldCheck,
  'mock-db': Database,
  'aspnet-api': Server,
  signalr: Radio,
  'fastapi-ai': Cpu,
};

const SYNC_STEPS = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Attendance Marked',
    detail: 'Admin Live Monitor or Doctor marks Present / Late / Absent',
    color: '#4F86F7',
  },
  {
    num: '02',
    icon: Database,
    title: 'Compliance Recalculated',
    detail: 'Course attendance % & remaining allowed absences update instantly',
    color: '#2DD4BF',
  },
  {
    num: '03',
    icon: CalendarCheck2,
    title: 'Study Planner Auto-Sync',
    detail: 'Corresponding LectureSession item automatically marks Done',
    color: '#818CF8',
  },
  {
    num: '04',
    icon: BellRing,
    title: 'Deduplicated Notification',
    detail: 'Student receives real-time toast & inbox compliance update',
    color: '#34D399',
  },
];

export const ArchitectureSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('service-contracts');
  const [viewMode, setViewMode] = useState<'architecture' | 'sync'>('architecture');

  const activeNode: ArchNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[0];

  const isHighlighted = (nodeId: string) =>
    nodeId === selectedId ||
    activeNode.connectsTo.includes(nodeId) ||
    ARCHITECTURE_NODES.find((n) => n.id === nodeId)?.connectsTo.includes(selectedId);

  return (
    <section id="architecture" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            number="06"
            eyebrow="How SYNORA Works"
            title={
              <>
                Clean service boundaries,{' '}
                <span className="synora-text-accent">ready for enterprise scale.</span>
              </>
            }
            subtitle="Explore the exact architecture separating what runs today in the React frontend from the documented ASP.NET Core and Python FastAPI target ecosystem."
          />

          <div className="inline-flex w-fit shrink-0 items-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] p-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setViewMode('architecture')}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'architecture' ? 'text-white' : 'text-[var(--text-secondary)]'
              }`}
            >
              {viewMode === 'architecture' && (
                <motion.span
                  layoutId="arch-mode-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: 'var(--gradient-primary-bright)' }}
                />
              )}
              System Diagram
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sync')}
              className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'sync' ? 'text-white' : 'text-[var(--text-secondary)]'
              }`}
            >
              {viewMode === 'sync' && (
                <motion.span
                  layoutId="arch-mode-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: 'var(--gradient-primary-bright)' }}
                />
              )}
              <Workflow className="h-3.5 w-3.5" />
              Cross-Module Sync
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'architecture' ? (
            <motion.div
              key="arch-grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-12 grid gap-8 lg:grid-cols-12"
            >
              {/* Layered Diagram */}
              <div className="space-y-4 lg:col-span-7">
                {/* Layer Legend */}
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    Implemented in Repository
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                    Documented Target Backend / AI Integration
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {ARCHITECTURE_NODES.map((node) => {
                    const Icon = NODE_ICONS[node.id] ?? Layers;
                    const active = node.id === selectedId;
                    const linked = isHighlighted(node.id);
                    const isImpl = node.status === 'Implemented';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        data-cursor="card"
                        className={`group relative cursor-pointer rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-300 ${
                          node.id === 'react-ui' || node.id === 'service-contracts'
                            ? 'sm:col-span-2'
                            : ''
                        } ${
                          active
                            ? 'border-[var(--synora-teal-500)] bg-[var(--bg-glass-elevated)] shadow-[var(--shadow-teal-glow)]'
                            : linked
                              ? 'border-[var(--border-glass)] bg-[var(--bg-glass-card)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                              style={{
                                background: isImpl
                                  ? 'rgba(45, 212, 191, 0.14)'
                                  : 'rgba(129, 140, 248, 0.16)',
                                color: isImpl ? '#2DD4BF' : '#818CF8',
                              }}
                            >
                              <Icon className="h-5 w-5" />
                            </span>
                            <div>
                              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                                {node.title}
                              </h3>
                              <p className="font-mono-num text-[10px] text-[var(--text-muted)]">
                                {node.subtitle}
                              </p>
                            </div>
                          </div>
                          <span
                            className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                            style={{
                              background: isImpl
                                ? 'var(--status-success-bg)'
                                : 'var(--status-indigo-bg)',
                              color: isImpl ? 'var(--status-success-text)' : 'var(--status-indigo-text)',
                            }}
                          >
                            {node.status}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Inspector */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.28 }}
                    className="synora-glass-elevated flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-[11px] font-semibold"
                          style={{
                            background:
                              activeNode.status === 'Implemented'
                                ? 'var(--status-success-bg)'
                                : 'var(--status-indigo-bg)',
                            color:
                              activeNode.status === 'Implemented'
                                ? 'var(--status-success-text)'
                                : 'var(--status-indigo-text)',
                          }}
                        >
                          {activeNode.status === 'Implemented'
                            ? 'Active in Repository'
                            : 'Documented Target Architecture'}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold text-[var(--text-primary)]">
                        {activeNode.title}
                      </h3>
                      <p className="font-mono-num mt-1 text-xs text-[var(--synora-teal-500)]">
                        {activeNode.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeNode.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                        {activeNode.details.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]"
                          >
                            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--synora-teal-500)]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-4 py-3 text-[11px] text-[var(--text-muted)]">
                      Switch mode via <code className="text-[var(--synora-teal-500)]">VITE_USE_MOCKS</code>{' '}
                      inside <code className="text-[var(--text-primary)]">src/services/serviceRegistry.ts</code>{' '}
                      — zero UI rewrites required.
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sync-flow"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="synora-glass-elevated mt-12 rounded-[28px] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-6 md:grid-cols-4">
                {SYNC_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-5"
                    >
                      <span
                        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{ background: `${step.color}22`, color: step.color }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-num text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
                        STEP {step.num}
                      </span>
                      <h4 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {step.detail}
                      </p>
                      {idx < SYNC_STEPS.length - 1 && (
                        <ArrowRight className="absolute top-1/2 -right-4 hidden h-5 w-5 -translate-y-1/2 text-[var(--synora-teal-500)] md:block" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
              <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
                Guarantees cross-role data integrity (<span className="font-mono-num">NFR-09</span>) and
                Study Planner synchronization (<span className="font-mono-num">FR-10.7–10.8</span>) without page reloads.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
