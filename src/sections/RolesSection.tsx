import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Maximize2,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { ROLE_DEFINITIONS, type RoleKey } from '../data/synoraData';
import { SectionHeader } from '../components/SynoraBrand';

interface RolesSectionProps {
  activeRole: RoleKey;
  theme: 'dark' | 'light';
  onSelectRole: (role: RoleKey) => void;
}

const ROLE_ICONS: Record<RoleKey, React.FC<{ className?: string }>> = {
  admin: ShieldCheck,
  doctor: UserCheck,
  ta: Users,
  student: GraduationCap,
};

function getScreenImageSrc(roleKey: RoleKey, slug: string, theme: 'dark' | 'light'): string {
  return `/assets/screens/${roleKey}-${slug}-${theme}.webp`;
}

export const RolesSection: React.FC<RolesSectionProps> = ({
  activeRole,
  theme,
  onSelectRole,
}) => {
  const role = ROLE_DEFINITIONS.find((r) => r.key === activeRole)!;
  const [selectedSlugByRole, setSelectedSlugByRole] = useState<Record<RoleKey, string>>({
    admin: 'dashboard',
    doctor: 'dashboard',
    ta: 'dashboard',
    student: 'dashboard',
  });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeScreenIndex = Math.max(
    0,
    role.screens.findIndex((s) => s.slug === selectedSlugByRole[role.key]),
  );
  const activeScreen = role.screens[activeScreenIndex];
  const activeImageSrc = getScreenImageSrc(role.key, activeScreen.slug, theme);

  const selectScreen = (slug: string) => {
    setSelectedSlugByRole((prev) => ({
      ...prev,
      [role.key]: slug,
    }));
  };

  const stepScreen = (delta: number) => {
    const nextIdx = (activeScreenIndex + delta + role.screens.length) % role.screens.length;
    selectScreen(role.screens[nextIdx].slug);
  };

  // Preload all screen images for the active role and theme so switching is instant
  useEffect(() => {
    role.screens.forEach((sc) => {
      const img = new Image();
      img.src = getScreenImageSrc(role.key, sc.slug, theme);
    });
  }, [role.key, role.screens, theme]);

  // Close lightbox on Escape, navigate screens with Left/Right arrows while open
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowRight') stepScreen(1);
      else if (e.key === 'ArrowLeft') stepScreen(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Close lightbox if role switches
  useEffect(() => {
    setLightboxOpen(false);
  }, [activeRole]);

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
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--bg-glass-card)] text-[var(--text-muted)]'
                  }`}
                >
                  {item.screens.length}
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
              {/* Left Narrative */}
              <div className="lg:col-span-5">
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

                {/* Role KPI Snapshot */}
                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-2.5">
                  {role.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] p-2.5 sm:p-3"
                    >
                      <p className="text-[10px] leading-tight text-[var(--text-muted)]">{m.label}</p>
                      <p className="font-mono-num mt-1 text-xs font-extrabold text-[var(--text-primary)] sm:text-base">
                        {m.value}
                      </p>
                      <p
                        className="mt-0.5 text-[9px] font-semibold sm:text-[10px]"
                        style={{
                          color: m.positive
                            ? 'var(--status-teal-text)'
                            : 'var(--status-warning-text)',
                        }}
                      >
                        {m.delta}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Capabilities Checklist */}
                <div className="mt-6 space-y-2.5">
                  {role.permissions.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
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

              {/* Right Interactive Screen Preview + Implemented Screens List */}
              <div className="flex flex-col gap-5 lg:col-span-7">
                {/* Dynamic Actual Screen Preview */}
                <div
                  className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 shadow-lg"
                  data-cursor="card"
                >
                  {/* Preview Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        Live Screen Preview • {activeScreenIndex + 1} / {role.screens.length}
                      </p>
                      <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                        {activeScreen.name}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-mono-num hidden rounded-full px-2.5 py-1 text-[10px] font-semibold sm:inline-flex"
                        style={{ background: role.accentSoft, color: role.accent }}
                      >
                        {activeScreen.route}
                      </span>

                      <button
                        type="button"
                        onClick={() => stepScreen(-1)}
                        aria-label="Previous screen"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepScreen(1)}
                        aria-label="Next screen"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Expand ${activeScreen.name} preview`}
                        title="Expand full preview"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Subtle Browser Address Bar */}
                  <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)]/70 px-4 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/75" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
                    <span className="font-mono-num ml-2 truncate text-[10px] text-[var(--text-muted)]">
                      synora.fci.mu.edu.eg{activeScreen.route}
                    </span>
                  </div>

                  {/* Actual Screen Image Frame */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[var(--bg-canvas-deep)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--synora-teal-500)]"
                    aria-label={`View full size screenshot of ${role.shortTitle} ${activeScreen.name}`}
                  >
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={`${role.key}-${activeScreen.slug}-${theme}`}
                        src={activeImageSrc}
                        alt={`${role.title} — ${activeScreen.name} (${activeScreen.route})`}
                        initial={{ opacity: 0, scale: 1.01 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                        draggable={false}
                      />
                    </AnimatePresence>

                    {/* Subtle hover affordance */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-black/65 via-black/15 to-transparent px-4 py-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <p className="truncate text-[11px] font-medium text-white/95">
                        {activeScreen.purpose}
                      </p>
                      <span className="ml-3 shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                        Click to expand
                      </span>
                    </div>
                  </button>
                </div>

                {/* Implemented Screens Grid (Interactive Selector) */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Implemented Screens ({role.screens.length})
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)]">
                      Select any screen to preview
                    </p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {role.screens.map((sc, idx) => {
                      const isSelected = sc.slug === activeScreen.slug;
                      return (
                        <button
                          key={`${role.key}-${sc.slug}`}
                          type="button"
                          onClick={() => selectScreen(sc.slug)}
                          aria-pressed={isSelected}
                          style={
                            isSelected
                              ? {
                                  borderColor: role.accent,
                                  backgroundColor: role.accentSoft,
                                  boxShadow: `0 0 0 1px ${role.accent}55, 0 8px 20px -10px ${role.accent}80`,
                                }
                              : undefined
                          }
                          className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                            isSelected
                              ? ''
                              : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-glass-hover)]'
                          }`}
                        >
                          <span
                            className={`font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold transition-colors ${
                              isSelected
                                ? 'text-white'
                                : 'bg-[var(--bg-glass-card)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                            }`}
                            style={isSelected ? { backgroundColor: role.accent } : undefined}
                          >
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p
                                className={`text-xs font-bold leading-snug ${
                                  isSelected
                                    ? 'text-[var(--text-primary)]'
                                    : 'text-[var(--text-primary)]'
                                }`}
                              >
                                {sc.name}
                              </p>
                              {isSelected && (
                                <span
                                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: role.accent }}
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <p className="mt-0.5 truncate text-[10px] text-[var(--text-muted)]">
                              {sc.purpose}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox for Inspecting Actual UI Screens */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${role.title} — ${activeScreen.name} full preview`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="synora-glass-elevated flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl"
            >
              {/* Lightbox Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold"
                    style={{ background: role.accentSoft, color: role.accent }}
                  >
                    {role.shortTitle}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                      {activeScreen.name}
                    </p>
                    <p className="font-mono-num truncate text-[10px] text-[var(--text-muted)]">
                      {activeScreen.route} • {activeScreen.purpose}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    {activeScreenIndex + 1} / {role.screens.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepScreen(-1)}
                    aria-label="Previous screen"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepScreen(1)}
                    aria-label="Next screen"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close full preview"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image */}
              <div className="relative overflow-auto bg-[var(--bg-canvas-deep)] p-2 sm:p-4">
                <img
                  src={activeImageSrc}
                  alt={`${role.title} — ${activeScreen.name}`}
                  className="mx-auto max-h-[75vh] w-auto rounded-xl border border-[var(--border-subtle)] object-contain shadow-2xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
