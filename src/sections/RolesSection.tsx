import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  GraduationCap,
  Lock,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { ROLE_DEFINITIONS, VERIFIED_COURSES, type RoleKey } from '../data/synoraData';
import { SectionHeader } from '../components/SynoraBrand';

interface RolesSectionProps {
  activeRole: RoleKey;
  onSelectRole: (role: RoleKey) => void;
}

const ROLE_ICONS: Record<RoleKey, React.FC<{ className?: string }>> = {
  admin: ShieldCheck,
  doctor: UserCheck,
  ta: Users,
  student: GraduationCap,
};

export const RolesSection: React.FC<RolesSectionProps> = ({ activeRole, onSelectRole }) => {
  const role = ROLE_DEFINITIONS.find((r) => r.key === activeRole)!;

  return (
    <section id="roles" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="04"
          eyebrow="Four User Experiences"
          title={
            <>
              Tailored workspaces built for{' '}
              <span className="synora-text-accent">every campus role.</span>
            </>
          }
          subtitle="Permission boundaries are enforced across navigation, UI actions, and service interfaces — delivering clarity without exposing unauthorized controls (DEC-004)."
        />

        {/* Role Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {ROLE_DEFINITIONS.map((item) => {
            const Icon = ROLE_ICONS[item.key];
            const isActive = item.key === activeRole;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectRole(item.key)}
                className={`relative flex cursor-pointer items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? 'border-transparent text-white shadow-lg'
                    : 'border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="role-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${item.accent}dd, #163a6b)`,
                    }}
                  />
                )}
                <Icon className="h-4 w-4" />
                <span>{item.shortTitle}</span>
                <span
                  className={`font-mono-num rounded-full px-2 py-0.5 text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[var(--bg-glass-card)] text-[var(--text-muted)]'
                  }`}
                >
                  {item.routeCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Role Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={role.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="synora-glass-elevated mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left Narrative + Route Inventory */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold"
                    style={{ background: role.accentSoft, color: role.accent }}
                  >
                    {role.scopeBadge}
                  </span>
                  <span className="font-mono-num text-xs text-[var(--text-muted)]">
                    Demo: {role.demoName} ({role.demoId})
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {role.title} Experience
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {role.tagline}
                </p>

                {/* Capabilities Checklist */}
                <div className="mt-6 space-y-2.5">
                  {role.permissions.map((cap) => (
                    <div key={cap} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: role.accent }}
                      />
                      <span className="text-[var(--text-secondary)]">{cap}</span>
                    </div>
                  ))}
                </div>

                {role.restricted && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-[var(--status-warning-bg)] p-3.5 text-xs text-[var(--status-warning-text)]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{role.restricted}</span>
                  </div>
                )}
              </div>

              {/* Right Interactive Workspace Preview + Routes */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                {/* Mini Role UI Preview */}
                <div
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 p-4 sm:p-5"
                  data-cursor="card"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Active Workspace Preview
                      </p>
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {role.screens[0].name}
                      </p>
                    </div>
                    <span
                      className="font-mono-num rounded-full px-2.5 py-1 text-[10px] font-semibold"
                      style={{ background: role.accentSoft, color: role.accent }}
                    >
                      {role.screens[0].route}
                    </span>
                  </div>

                  {/* KPI Row */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {role.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3"
                      >
                        <p className="text-[10px] text-[var(--text-muted)]">{m.label}</p>
                        <p className="font-mono-num mt-1 text-base font-extrabold text-[var(--text-primary)]">
                          {m.value}
                        </p>
                        <p
                          className="mt-0.5 text-[10px] font-semibold"
                          style={{
                            color: m.positive ? 'var(--status-teal-text)' : 'var(--status-warning-text)',
                          }}
                        >
                          {m.delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Role-Specific Visual Strip */}
                  {role.key === 'student' ? (
                    <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--status-teal-bg)] text-[var(--status-teal-text)]">
                          <Lock className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-[var(--text-primary)]">
                            Face ID Profile Verified
                          </p>
                          <p className="text-[11px] text-[var(--text-muted)]">
                            Locked against edits after Admin approval (FR-03.7)
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[var(--status-success-bg)] px-2.5 py-1 text-[10px] font-semibold text-[var(--status-success-text)]">
                        Accepted
                      </span>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3.5">
                      <p className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Verified Courses & Rooms
                      </p>
                      {VERIFIED_COURSES.slice(0, role.key === 'admin' ? 4 : 2).map((c) => (
                        <div key={c.code} className="flex items-center gap-3 text-xs">
                          <span className="font-mono-num w-10 font-bold text-[var(--text-primary)]">
                            {c.code}
                          </span>
                          <span className="hidden truncate text-[var(--text-muted)] sm:inline">
                            {c.room}
                          </span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${c.rate}%`, background: role.accent }}
                            />
                          </div>
                          <span className="font-mono-num w-9 text-right font-semibold text-[var(--text-primary)]">
                            {c.rate}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Implemented Routes Grid */}
                <div>
                  <p className="mb-2.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Implemented Screens ({role.screens.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {role.screens.map((sc) => (
                      <div
                        key={sc.route}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                            {sc.name}
                          </p>
                        </div>
                        <p className="mt-0.5 truncate text-[10px] text-[var(--text-muted)]">
                          {sc.purpose}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
