import React from 'react';

interface SynoraWordmarkProps {
  theme: 'dark' | 'light';
  className?: string;
}

export const SynoraWordmark: React.FC<SynoraWordmarkProps> = ({ theme, className = 'h-7' }) => {
  const src =
    theme === 'dark'
      ? '/assets/brand/synora-logo-light.png'
      : '/assets/brand/synora-logo-dark.png';

  return (
    <img
      src={src}
      alt="SYNORA"
      className={`${className} w-auto object-contain select-none transition-opacity duration-300`}
      draggable={false}
    />
  );
};

interface SynoraMarkProps {
  theme: 'dark' | 'light';
  className?: string;
}

export const SynoraMark: React.FC<SynoraMarkProps> = ({ theme, className = 'h-10 w-10' }) => {
  const src =
    theme === 'dark'
      ? '/assets/brand/synora-icon-dark-surface.png'
      : '/assets/brand/synora-icon-transparent.png';

  return (
    <img
      src={src}
      alt="SYNORA Emblem"
      className={`${className} object-contain select-none`}
      draggable={false}
    />
  );
};

interface ViewfinderBracketsProps {
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  thickness?: number;
  className?: string;
}

export const ViewfinderBrackets: React.FC<ViewfinderBracketsProps> = ({
  color = 'var(--synora-teal-500)',
  size = 'md',
  thickness = 2.5,
  className = '',
}) => {
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : size === 'lg' ? 'h-8 w-8' : 'h-5 w-5';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span
        className={`absolute top-0 left-0 rounded-tl-md ${dim}`}
        style={{ borderTop: `${thickness}px solid ${color}`, borderLeft: `${thickness}px solid ${color}` }}
      />
      <span
        className={`absolute top-0 right-0 rounded-tr-md ${dim}`}
        style={{ borderTop: `${thickness}px solid ${color}`, borderRight: `${thickness}px solid ${color}` }}
      />
      <span
        className={`absolute bottom-0 left-0 rounded-bl-md ${dim}`}
        style={{ borderBottom: `${thickness}px solid ${color}`, borderLeft: `${thickness}px solid ${color}` }}
      />
      <span
        className={`absolute bottom-0 right-0 rounded-br-md ${dim}`}
        style={{ borderBottom: `${thickness}px solid ${color}`, borderRight: `${thickness}px solid ${color}` }}
      />
    </div>
  );
};

export const SectionHeader: React.FC<{
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
}> = ({ number, eyebrow, title, subtitle, align = 'left' }) => {
  const isCenter = align === 'center';
  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-subtle)] px-3.5 py-1.5 backdrop-blur-md ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="font-mono-num text-[11px] font-semibold tracking-wider text-[var(--synora-teal-500)]">
          {number}
        </span>
        <span className="h-3 w-px bg-[var(--border-subtle)]" />
        <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-secondary)] uppercase">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};
