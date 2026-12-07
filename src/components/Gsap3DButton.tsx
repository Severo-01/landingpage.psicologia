import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';

type ButtonSurface = 'light-on-dark' | 'dark-on-light';

interface Gsap3DButtonProps {
  children: ReactNode;
  surface?: ButtonSurface;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  ariaPressed?: boolean;
}

export function Gsap3DButton({
  children,
  surface = 'dark-on-light',
  href,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
  ariaPressed,
}: Gsap3DButtonProps) {
  const elRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    const sheen = sheenRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    gsap.set(el, {
      transformPerspective: 720,
      transformStyle: 'preserve-3d',
    });

    const rotX = gsap.quickTo(el, 'rotationX', {
      duration: 0.35,
      ease: 'power3.out',
    });
    const rotY = gsap.quickTo(el, 'rotationY', {
      duration: 0.35,
      ease: 'power3.out',
    });
    const liftY = gsap.quickTo(el, 'y', {
      duration: 0.3,
      ease: 'power3.out',
    });
    const scaleTo = gsap.quickTo(el, 'scale', {
      duration: 0.25,
      ease: 'power2.out',
    });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(relX * 12);
      rotX(-relY * 12);

      if (sheen) {
        gsap.to(sheen, {
          xPercent: relX * 45,
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
        });
      }
    };

    const handlePointerEnter = () => {
      liftY(-2);
      scaleTo(1.012);
      if (sheen) {
        gsap.to(sheen, { opacity: 0.85, duration: 0.3, ease: 'power2.out' });
      }
    };

    const handlePointerLeave = () => {
      rotX(0);
      rotY(0);
      liftY(0);
      scaleTo(1);
      if (sheen) {
        gsap.to(sheen, { xPercent: 0, opacity: 0, duration: 0.4, ease: 'power3.out' });
      }
    };

    const handlePointerDown = () => {
      liftY(1.5);
      scaleTo(0.985);
    };

    const handlePointerUp = () => {
      liftY(-2);
      scaleTo(1.012);
    };

    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointerleave', handlePointerLeave);
    el.addEventListener('pointerdown', handlePointerDown);
    el.addEventListener('pointerup', handlePointerUp);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const surfaceClasses =
    surface === 'light-on-dark'
      ? 'bg-white/[0.11] hover:bg-white/[0.18] text-[#F8F6F1] border border-white/38 hover:border-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),inset_0_-1px_0_rgba(0,0,0,0.22),0_10px_24px_-10px_rgba(0,0,0,0.55)]'
      : 'bg-[#1C1B19]/[0.05] hover:bg-[#1C1B19]/[0.10] text-[#1C1B19] border border-[#1C1B19]/30 hover:border-[#1C1B19]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(28,27,25,0.10),0_10px_22px_-12px_rgba(28,27,25,0.26)]';

  const sheenClasses =
    surface === 'light-on-dark'
      ? 'bg-gradient-to-r from-transparent via-white/25 to-transparent'
      : 'bg-gradient-to-r from-transparent via-white/65 to-transparent';

  const baseClasses = `relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-sm font-medium whitespace-nowrap shrink-0 cursor-pointer will-change-transform transition-colors duration-200 ${surfaceClasses} ${className}`;

  const content = (
    <>
      <span
        ref={sheenRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-0 ${sheenClasses}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
