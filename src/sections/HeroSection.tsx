import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SynoraMark, SynoraWordmark, ViewfinderBrackets } from '../components/SynoraBrand';
import { VERIFIED_COURSES } from '../data/synoraData';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onNavigate: (id: string) => void;
}

const HEADLINE_WORDS = ['Redefining', 'the', 'University', 'Experience.'];

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onNavigate }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * -8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Story Column */}
        <div className="relative z-10 lg:col-span-6">
          {/* Animated Logo Introduction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3.5 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] px-4 py-2.5 shadow-[var(--shadow-glass-sm)] backdrop-blur-xl"
          >
            <div className="relative flex h-9 w-9 items-center justify-center">
              <span className="animate-pulse-ring absolute inset-0 rounded-full border border-[var(--synora-teal-500)]/50" />
              <SynoraMark theme={theme} className="h-7 w-7" />
            </div>
            <div className="flex flex-col">
              <SynoraWordmark theme={theme} className="h-4 w-fit" />
              <span className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[var(--synora-teal-500)] uppercase">
                Minia University • FCI • 2026 / 2027
              </span>
            </div>
          </motion.div>

          {/* Masked Kinetic Headline */}
          <h1 className="text-[2.65rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.15rem]">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word} className="mr-3 inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.18 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    idx >= 2 ? 'synora-text-accent' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            An intelligent university ecosystem connecting academic management, smart attendance,
            and AI-powered productivity into one seamless experience.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigate('problem')}
              className="synora-btn-primary inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Explore Experience
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ecosystem')}
              className="synora-btn-secondary inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <Network className="h-4 w-4 text-[var(--synora-teal-500)]" />
              Explore the System
            </button>
          </motion.div>

          {/* Trust Facts Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.88 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)]"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--synora-teal-500)]" />
              <span>4 Role-Guarded Portals</span>
            </div>
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-[var(--synora-cobalt-500)]" />
              <span>Continuous Presence Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--synora-indigo-500)]" />
              <span>AI Task & Planner Sync</span>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive Product Composition */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          data-cursor="hero"
        >
          <div
            className="relative mx-auto max-w-[600px] transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            {/* Ambient halo behind device */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[36px] blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 40% 35%, rgba(47,102,208,0.28), transparent 60%), radial-gradient(circle at 75% 75%, rgba(20,184,166,0.26), transparent 55%)',
              }}
            />

            {/* Main Laptop Glass Frame */}
            <div className="synora-glass-elevated relative overflow-hidden rounded-[26px] p-3 sm:p-4">
              <ViewfinderBrackets size="md" className="m-2 opacity-60" />

              {/* Top mac-like bar */}
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono-num rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-0.5 text-[10px] text-[var(--text-muted)]">
                  synora.fci.mu.edu.eg/admin/dashboard
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  LIVE
                </span>
              </div>

              {/* Inner Screen Content */}
              <div className="grid gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 p-3.5 sm:grid-cols-12">
                {/* Classroom Feed Mini Card */}
                <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] sm:col-span-7">
                  <img
                    src="/assets/brand/synora-image-auth.jpg"
                    alt="Lecture Hall A-101 Live Monitor"
                    className="h-44 w-full object-cover sm:h-52"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/90 via-[#050d1a]/20 to-transparent" />
                  {/* Animated detection reticle */}
                  <div className="absolute top-1/2 left-[42%] h-16 w-16 -translate-x-1/2 -translate-y-1/2">
                    <ViewfinderBrackets color="#2DD4BF" size="sm" thickness={2} />
                    <div
                      className="animate-scanline absolute right-1 left-1 h-[1.5px]"
                      style={{
                        background: 'linear-gradient(90deg, transparent, #2DD4BF, transparent)',
                        boxShadow: '0 0 8px #2DD4BF',
                      }}
                    />
                  </div>
                  <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Hall A-101 • DSA
                  </div>
                  <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[10px] text-slate-300">Simulated CV Preview</p>
                      <p className="font-mono-num text-xs font-semibold">42 / 46 Verified</p>
                    </div>
                    <span className="rounded-full bg-teal-500/25 px-2 py-0.5 text-[10px] font-semibold text-teal-300 ring-1 ring-teal-400/40">
                      Liveness OK
                    </span>
                  </div>
                </div>

                {/* Right Mini Metrics Stack */}
                <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3">
                    <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Campus Attendance
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="font-mono-num text-2xl font-bold text-[var(--text-primary)]">
                        88.4%
                      </span>
                      <span className="rounded-full bg-[var(--status-success-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--status-success-text)]">
                        +4.2%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '88.4%' }}
                        transition={{ duration: 1.2, delay: 0.7 }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #3B6FD8, #2DD4BF)' }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] p-3">
                    <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Course Snapshot
                    </span>
                    {VERIFIED_COURSES.slice(0, 3).map((c) => (
                      <div key={c.code} className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[var(--text-primary)]">{c.code}</span>
                        <div className="mx-2 h-1 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
                          <div
                            className="h-full rounded-full bg-[var(--synora-teal-500)]"
                            style={{ width: `${c.rate}%` }}
                          />
                        </div>
                        <span className="font-mono-num text-[var(--text-secondary)]">{c.rate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Student Phone Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="synora-glass-elevated mt-4 ml-auto w-[230px] rounded-2xl p-3.5 sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:w-[228px]"
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90">
                    <circle cx="22" cy="22" r="18" fill="none" stroke="var(--border-subtle)" strokeWidth="4" />
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      fill="none"
                      stroke="#2DD4BF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={113.1}
                      strokeDashoffset={113.1 * (1 - 0.82)}
                    />
                  </svg>
                  <span className="font-mono-num absolute text-[11px] font-bold text-[var(--text-primary)]">
                    82%
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[var(--text-primary)]">Omar Khaled</p>
                  <p className="font-mono-num text-[10px] text-[var(--text-muted)]">#20234 • IS Yr 3</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[var(--status-teal-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--status-teal-text)]">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    Planner Synced
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating Face ID Status Chip */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="synora-glass hidden rounded-2xl px-3.5 py-2.5 sm:absolute sm:-top-5 sm:-right-4 sm:flex sm:items-center sm:gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--status-teal-bg)] text-[var(--status-teal-text)]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-[var(--text-primary)]">Face ID Approved</p>
                <p className="font-mono-num text-[10px] text-[var(--text-muted)]">5 Angles • Locked</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => onNavigate('problem')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15 }}
        className="mx-auto mt-14 flex cursor-pointer flex-col items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--synora-teal-500)] lg:mt-16"
      >
        <span>Scroll to Explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
};
