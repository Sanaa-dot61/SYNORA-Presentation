import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/synoraData';
import { SynoraWordmark } from './SynoraBrand';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

const NAV_LINKS = PRESENTATION_SECTIONS.filter((s) =>
  ['problem', 'ecosystem', 'roles', 'features', 'architecture', 'design'].includes(s.id),
);

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className="relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-2xl border border-[var(--border-glass)] px-4 py-2.5 shadow-[var(--shadow-glass-md)] backdrop-blur-xl sm:px-5"
          style={{ background: 'var(--bg-nav)' }}
        >
          {/* Scroll progress hairline along bottom edge */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[2px] origin-left"
            style={{
              background: 'var(--gradient-accent)',
              transform: `scaleX(${Math.max(0.01, scrollProgress)})`,
            }}
          />

          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="flex cursor-pointer items-center gap-3 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90"
            aria-label="Back to SYNORA hero"
          >
            <SynoraWordmark theme={theme} className="h-5 sm:h-6" />
          </button>

          {/* Desktop nav pills */}
          <nav aria-label="Presentation sections" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                    active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: 'var(--gradient-primary-bright)' }}
                    />
                  )}
                  {item.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-primary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--synora-teal-500)]"
              title={`Preview ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => handleNav('features')}
              className="synora-btn-primary hidden cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex"
            >
              Live Demos
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[65] flex w-[280px] flex-col border-l border-[var(--border-glass)] p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
              style={{ background: 'var(--bg-glass-elevated)' }}
            >
              <div className="mb-6 flex items-center justify-between">
                <SynoraWordmark theme={theme} className="h-5" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
                {PRESENTATION_SECTIONS.map((s) => {
                  const active = activeSection === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleNav(s.id)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'text-white'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)]'
                      }`}
                      style={active ? { background: 'var(--gradient-primary-bright)' } : undefined}
                    >
                      <span className="font-mono-num text-[11px] opacity-80">{s.num}</span>
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </nav>
              <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                Minia University • FCI • 2026 / 2027
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
