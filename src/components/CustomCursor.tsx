import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'card' | 'hero' | 'hidden';

/**
 * SYNORA Custom Cursor — faithfully adapted from `src/design-system/motion/CustomCursor.tsx`.
 * - Small central teal dot tracking exact pointer position.
 * - Trailing circular teal outline with smooth easing lerp.
 * - Responsive hover states for links/buttons, cards, and hero media/mockups.
 * - Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<CursorMode>('hidden');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let rafId = 0;

    const applyModeStyles = (mode: CursorMode) => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;

      if (mode === 'hidden') {
        ring.style.opacity = '0';
        dot.style.opacity = '0';
        return;
      }

      ring.style.opacity = '1';
      dot.style.opacity = '1';

      if (mode === 'hero') {
        ring.style.width = '54px';
        ring.style.height = '54px';
        ring.style.borderColor = 'rgba(45, 212, 191, 0.88)';
        ring.style.backgroundColor = 'rgba(20, 184, 166, 0.12)';
        ring.style.boxShadow = '0 0 28px rgba(20, 184, 166, 0.34)';
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(1.25)`;
      } else if (mode === 'interactive') {
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderColor = 'rgba(45, 212, 191, 0.85)';
        ring.style.backgroundColor = 'rgba(20, 184, 166, 0.1)';
        ring.style.boxShadow = '0 0 18px rgba(20, 184, 166, 0.25)';
      } else if (mode === 'card') {
        ring.style.width = '38px';
        ring.style.height = '38px';
        ring.style.borderColor = 'rgba(45, 212, 191, 0.62)';
        ring.style.backgroundColor = 'rgba(20, 184, 166, 0.06)';
        ring.style.boxShadow = '0 0 12px rgba(20, 184, 166, 0.14)';
      } else {
        ring.style.width = '30px';
        ring.style.height = '30px';
        ring.style.borderColor = 'rgba(20, 184, 166, 0.58)';
        ring.style.backgroundColor = 'transparent';
        ring.style.boxShadow = '0 0 10px rgba(20, 184, 166, 0.12)';
      }
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        return 'hidden';
      }
      if (target.closest('[data-cursor="hero"]')) {
        return 'hero';
      }
      if (target.closest('button, a, [role="button"], summary')) {
        return 'interactive';
      }
      if (target.closest('[data-cursor="card"]')) {
        return 'card';
      }
      return 'default';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      const nextMode = resolveMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        applyModeStyles(nextMode);
      }
    };

    const onPointerDown = () => {
      if (ringRef.current && modeRef.current !== 'hidden') {
        ringRef.current.style.scale = '0.84';
      }
    };

    const onPointerUp = () => {
      if (ringRef.current) {
        ringRef.current.style.scale = '1';
      }
    };

    const onPointerLeave = () => {
      modeRef.current = 'hidden';
      applyModeStyles('hidden');
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border-[1.75px] opacity-0 transition-[width,height,border-color,background-color,box-shadow,opacity,scale] duration-200 ease-out"
        style={{ width: '30px', height: '30px', borderColor: 'rgba(20, 184, 166, 0.58)' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-[6px] w-[6px] rounded-full opacity-0 transition-opacity duration-150"
        style={{
          backgroundColor: '#2DD4BF',
          boxShadow: '0 0 10px rgba(45, 212, 191, 0.9)',
        }}
      />
    </div>
  );
};
