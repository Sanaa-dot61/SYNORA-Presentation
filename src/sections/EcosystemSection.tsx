import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { ROLE_DEFINITIONS, type RoleKey } from '../data/synoraData';
import { SectionHeader, SynoraMark, ViewfinderBrackets } from '../components/SynoraBrand';

interface EcosystemSectionProps {
  theme: 'dark' | 'light';
  onInspectRole: (role: RoleKey) => void;
}

const NODE_POSITIONS: Record<RoleKey, { x: number; y: number; labelSide: string }> = {
  admin: { x: 18, y: 20, labelSide: 'left' },
  doctor: { x: 82, y: 20, labelSide: 'right' },
  ta: { x: 18, y: 80, labelSide: 'left' },
  student: { x: 82, y: 80, labelSide: 'right' },
};

const ROLE_ICONS: Record<RoleKey, React.FC<{ className?: string }>> = {
  admin: ShieldCheck,
  doctor: UserCheck,
  ta: Users,
  student: GraduationCap,
};

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({ theme, onInspectRole }) => {
  const [selected, setSelected] = useState<RoleKey>('admin');
  const activeRole = ROLE_DEFINITIONS.find((r) => r.key === selected)!;

  return (
    <section id="ecosystem" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="03"
          eyebrow="Meet SYNORA"
          title={
            <>
              One intelligent core connecting{' '}
              <span className="synora-text-accent">four distinct roles.</span>
            </>
          }
          subtitle="Every action ripples smoothly across the university ecosystem — from Admin live monitoring to Doctor approvals, TA lab operations, and Student AI study planning."
          align="center"
        />

        <div className="mt-16 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Ecosystem Node Graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="synora-glass-elevated relative aspect-[4/3] w-full overflow-hidden rounded-[28px] p-4 sm:aspect-[16/11] lg:col-span-7"
            data-cursor="hero"
          >
            <ViewfinderBrackets size="md" className="m-3 opacity-45" />

            {/* Subtle concentric telemetry rings */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[34%] w-[34%] rounded-full border border-[var(--synora-teal-500)]/20" />
              <div className="absolute h-[58%] w-[58%] rounded-full border border-dashed border-[var(--border-subtle)]" />
              <div className="absolute h-[84%] w-[84%] rounded-full border border-[var(--border-subtle)]/70" />
            </div>

            {/* Animated SVG Bézier Connections */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                {ROLE_DEFINITIONS.map((role) => (
                  <linearGradient key={role.key} id={`edge-grad-${role.key}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={role.accent} stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.8" />
                  </linearGradient>
                ))}
              </defs>
              {ROLE_DEFINITIONS.map((role) => {
                const pos = NODE_POSITIONS[role.key];
                const isActive = selected === role.key;
                const ctrlX = (pos.x + 50) / 2;
                const ctrlY = pos.y > 50 ? 64 : 36;
                const pathD = `M 50 50 Q ${ctrlX} ${ctrlY} ${pos.x} ${pos.y}`;
                return (
                  <g key={role.key}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isActive ? `url(#edge-grad-${role.key})` : 'var(--border-subtle)'}
                      strokeWidth={isActive ? 0.85 : 0.4}
                      strokeDasharray={isActive ? undefined : '2 2'}
                      className="transition-all duration-300"
                    />
                    {isActive && (
                      <circle r="1.25" fill={role.accent}>
                        <animateMotion dur="2.1s" repeatCount="indefinite" path={pathD} />
                      </circle>
                    )}
                    {isActive && (
                      <circle r="0.95" fill="#2DD4BF" opacity="0.85">
                        <animateMotion
                          dur="2.1s"
                          begin="1.05s"
                          repeatCount="indefinite"
                          keyPoints="1;0"
                          keyTimes="0;1"
                          calcMode="linear"
                          path={pathD}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Center SYNORA Core */}
            <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[var(--synora-teal-500)]/55 bg-[var(--bg-glass-elevated)] shadow-[var(--shadow-teal-glow)] backdrop-blur-xl sm:h-28 sm:w-28">
                <span className="animate-pulse-ring absolute -inset-2 rounded-full border border-[var(--synora-teal-500)]/40" />
                <SynoraMark theme={theme} className="h-10 w-10 sm:h-12 sm:w-12" />
                <span className="font-mono-num mt-1 text-[9px] font-bold tracking-[0.2em] text-[var(--synora-teal-500)] uppercase">
                  CORE
                </span>
              </div>
            </div>

            {/* 4 Interactive Role Nodes */}
            {ROLE_DEFINITIONS.map((role) => {
              const pos = NODE_POSITIONS[role.key];
              const Icon = ROLE_ICONS[role.key];
              const isActive = selected === role.key;
              return (
                <button
                  key={role.key}
                  type="button"
                  onClick={() => setSelected(role.key)}
                  onMouseEnter={() => setSelected(role.key)}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    borderColor: isActive ? role.accent : 'var(--border-glass)',
                    boxShadow: isActive ? `0 0 28px -6px ${role.accent}88` : 'var(--shadow-glass-sm)',
                  }}
                  className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2.5 rounded-2xl border bg-[var(--bg-glass-elevated)] px-3 py-2.5 text-left backdrop-blur-xl transition-all duration-300 sm:px-4 sm:py-3 ${
                    isActive ? 'scale-105' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: role.accentSoft, color: role.accent }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-[var(--text-primary)]">{role.shortTitle}</p>
                    <p className="font-mono-num text-[10px] text-[var(--text-muted)]">
                      {role.routeCount} Views
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Caption */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3.5 py-1 text-[10px] font-medium whitespace-nowrap text-[var(--text-muted)] backdrop-blur-md">
              Select a role node to trace its live ecosystem link
            </div>
          </motion.div>

          {/* Inspector Side Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.key}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="synora-glass rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{ background: activeRole.accentSoft, color: activeRole.accent }}
                  >
                    <Zap className="h-3 w-3" />
                    {activeRole.scopeBadge}
                  </span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    ID: {activeRole.demoId}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {activeRole.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeRole.description}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {activeRole.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] p-2.5"
                    >
                      <p className="text-[10px] font-medium text-[var(--text-muted)]">{m.label}</p>
                      <p className="font-mono-num mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                        {m.value}
                      </p>
                      <p
                        className="mt-0.5 text-[9px] font-semibold"
                        style={{
                          color: m.positive ? 'var(--status-teal-text)' : 'var(--status-warning-text)',
                        }}
                      >
                        {m.delta}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5">
                  {activeRole.permissions.slice(0, 4).map((perm) => (
                    <li key={perm} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: activeRole.accent }}
                      />
                      <span>{perm}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onInspectRole(activeRole.key)}
                  className="synora-btn-primary mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                >
                  Explore {activeRole.shortTitle} Experience
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
