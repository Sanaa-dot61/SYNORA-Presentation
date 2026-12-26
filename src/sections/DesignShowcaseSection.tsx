import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Laptop, Moon, Smartphone, Sun } from 'lucide-react';
import { DESIGN_SWATCHES, VERIFIED_COURSES } from '../data/synoraData';
import { SectionHeader, SynoraWordmark, ViewfinderBrackets } from '../components/SynoraBrand';

interface DesignShowcaseSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

type GalleryScreen = 'dashboard' | 'monitor' | 'faceid' | 'student';

const GALLERY_SCREENS: { key: GalleryScreen; label: string; route: string }[] = [
  { key: 'dashboard', label: 'Admin Dashboard', route: '/admin/dashboard' },
  { key: 'monitor', label: 'Live Monitor', route: '/admin/live-monitor' },
  { key: 'faceid', label: 'Face ID Guide', route: '/student/face-id' },
  { key: 'student', label: 'Student Portal', route: '/student/dashboard' },
];

export const DesignShowcaseSection: React.FC<DesignShowcaseSectionProps> = ({
  theme,
  onToggleTheme,
}) => {
  const [screen, setScreen] = useState<GalleryScreen>('dashboard');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  const activeInfo = GALLERY_SCREENS.find((g) => g.key === screen)!;

  return (
    <section id="design" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            number="08"
            eyebrow="Design & Experience"
            title={
              <>
                CALM FLOW —{' '}
                <span className="synora-text-accent">academic clarity meets precision.</span>
              </>
            }
            subtitle="Built directly from the official SYNORA Design System: translucent glassmorphism, organic wave contours, viewfinder brackets [ ], Plus Jakarta Sans, and adaptive Dark & Light modes."
          />

          <button
            type="button"
            onClick={onToggleTheme}
            className="synora-btn-secondary inline-flex w-fit shrink-0 cursor-pointer items-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-300" />
                Switch Presentation to Light Mode
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-500" />
                Switch Presentation to Dark Mode
              </>
            )}
          </button>
        </div>

        {/* Interactive Device Gallery Controls */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {GALLERY_SCREENS.map((item) => {
              const active = item.key === screen;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setScreen(item.key)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'border-transparent text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  style={active ? { background: 'var(--gradient-primary-bright)' } : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] p-1">
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                device === 'desktop'
                  ? 'bg-[var(--bg-glass-elevated)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              Web
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                device === 'mobile'
                  ? 'bg-[var(--bg-glass-elevated)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </button>
          </div>
        </div>

        {/* Device Stage */}
        <div className="synora-glass-elevated mt-6 flex min-h-[380px] items-center justify-center overflow-hidden rounded-[28px] p-5 sm:p-10">
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            data-cursor="hero"
            className={`relative overflow-hidden border border-[var(--border-glass)] bg-[var(--bg-canvas)] shadow-2xl ${
              device === 'mobile'
                ? 'w-full max-w-[320px] rounded-[34px] p-3'
                : 'w-full max-w-4xl rounded-[22px] p-3.5'
            }`}
          >
            <ViewfinderBrackets size="sm" className="m-1.5 opacity-40" />

            {/* Device Top Chrome */}
            <div className="mb-3 flex items-center justify-between px-2">
              {device === 'mobile' ? (
                <span className="mx-auto h-1.5 w-16 rounded-full bg-[var(--border-subtle)]" />
              ) : (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
                    synora.fci.mu.edu.eg{activeInfo.route}
                  </span>
                  <SynoraWordmark theme={theme} className="h-3.5" />
                </>
              )}
            </div>

            {/* Dynamic Screen Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${screen}-${device}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)]"
              >
                {screen === 'monitor' && (
                  <div className="relative">
                    <img
                      src="/assets/brand/synora-image-auth.jpg"
                      alt="Live Classroom Monitor View"
                      className={`w-full object-cover ${device === 'mobile' ? 'h-80' : 'h-72 sm:h-80'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/90 via-transparent to-[#050d1a]/40" />
                    <ViewfinderBrackets color="#2DD4BF" size="md" className="m-4 opacity-80" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-[10px] tracking-wider text-teal-300 uppercase">
                        Running Session • Live Telemetry
                      </p>
                      <p className="text-base font-bold">Hall A-101 — Data Structures &amp; Algorithms</p>
                    </div>
                  </div>
                )}

                {screen === 'faceid' && (
                  <img
                    src="/assets/face-id/face-id-guidelines.png"
                    alt="Face ID Registration View"
                    className={`w-full object-cover ${device === 'mobile' ? 'h-72 object-left' : 'h-72 sm:h-80'}`}
                  />
                )}

                {screen === 'dashboard' && (
                  <div className="p-4 sm:p-6">
                    <div className={`grid gap-3 ${device === 'mobile' ? 'grid-cols-2' : 'grid-cols-4'}`}>
                      {[
                        { l: 'Total Students', v: '2,450' },
                        { l: 'Attendance Rate', v: '88.4%' },
                        { l: 'Live Sessions', v: '3' },
                        { l: 'Risk Alerts', v: '5' },
                      ].map((kpi) => (
                        <div
                          key={kpi.l}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3"
                        >
                          <p className="text-[10px] text-[var(--text-muted)]">{kpi.l}</p>
                          <p className="font-mono-num mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                            {kpi.v}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-4">
                      <p className="text-xs font-bold text-[var(--text-primary)]">
                        Course Compliance Breakdown
                      </p>
                      {VERIFIED_COURSES.map((c) => (
                        <div key={c.code} className="flex items-center gap-3 text-xs">
                          <span className="font-mono-num w-9 font-bold text-[var(--text-primary)]">
                            {c.code}
                          </span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${c.rate}%`,
                                background: 'linear-gradient(90deg, #3B6FD8, #2DD4BF)',
                              }}
                            />
                          </div>
                          <span className="font-mono-num w-10 text-right text-[var(--text-secondary)]">
                            {c.rate}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {screen === 'student' && (
                  <div className={`grid gap-4 p-5 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'}`}>
                    <div
                      className={`flex flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-5 ${
                        device === 'mobile' ? '' : 'col-span-5'
                      }`}
                    >
                      <div className="relative flex h-28 w-28 items-center justify-center">
                        <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
                          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-subtle)" strokeWidth="8" />
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="#2DD4BF"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={264}
                            strokeDashoffset={264 * (1 - 0.82)}
                          />
                        </svg>
                        <div className="absolute text-center">
                          <p className="font-mono-num text-xl font-extrabold text-[var(--text-primary)]">
                            82%
                          </p>
                          <p className="text-[9px] text-[var(--text-muted)]">Overall</p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs font-bold text-[var(--text-primary)]">
                        Omar Khaled • #20234
                      </p>
                      <span className="mt-1 rounded-full bg-[var(--status-warning-bg)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--status-warning-text)]">
                        2 Absences Left (DSA)
                      </span>
                    </div>
                    <div
                      className={`space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-4 ${
                        device === 'mobile' ? '' : 'col-span-7'
                      }`}
                    >
                      <p className="text-xs font-bold text-[var(--text-primary)]">
                        Today’s Synchronized Flow
                      </p>
                      {[
                        { t: 'DSA Lecture • Hall A-101', s: 'Done (Attended)', ok: true },
                        { t: 'DBA Lab • Lab B-204', s: 'Upcoming 12:00 PM', ok: false },
                        { t: 'Review Binary Trees (AI Task)', s: 'Due 6:00 PM', ok: false },
                      ].map((row) => (
                        <div
                          key={row.t}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-2 text-[11px]"
                        >
                          <span className="font-semibold text-[var(--text-primary)]">{row.t}</span>
                          <span
                            className="shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold"
                            style={{
                              background: row.ok ? 'var(--status-success-bg)' : 'var(--status-info-bg)',
                              color: row.ok ? 'var(--status-success-text)' : 'var(--status-info-text)',
                            }}
                          >
                            {row.s}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Official Color Swatches (Click to Copy) */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {DESIGN_SWATCHES.map((sw) => {
            const hex = theme === 'dark' ? sw.darkHex : sw.lightHex;
            const copied = copiedHex === hex;
            return (
              <button
                key={sw.token}
                type="button"
                onClick={() => copyHex(hex)}
                className="synora-glass group flex cursor-pointer items-center gap-3.5 rounded-2xl p-3.5 text-left transition-all hover:border-[var(--border-strong)]"
              >
                <span
                  className="h-11 w-11 shrink-0 rounded-xl border border-white/15 shadow-inner"
                  style={{ backgroundColor: hex }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-[var(--text-primary)]">{sw.name}</p>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--synora-teal-500)]" />
                    ) : (
                      <Copy className="h-3 w-3 text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </div>
                  <p className="font-mono-num text-[11px] font-semibold text-[var(--synora-teal-500)]">
                    {copied ? 'Copied!' : hex}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">{sw.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
