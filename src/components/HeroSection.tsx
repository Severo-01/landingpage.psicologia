import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { PROFESSIONAL_INFO } from '../data/practiceData';
import { Gsap3DButton } from './Gsap3DButton';
import { Hero3DOverlay } from './Hero3DOverlay';

const HERO_IMAGE_SRC = '/src/assets/images/hero_clinical_atelier_wide_1796575332553.jpg';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaLayer = mediaLayerRef.current;
    if (!hero) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, hero);

    if (!mediaLayer) {
      return () => ctx.revert();
    }

    gsap.set(mediaLayer, {
      transformPerspective: 1200,
      scale: 1.04,
    });

    const rotX = gsap.quickTo(mediaLayer, 'rotationX', {
      duration: 0.7,
      ease: 'power3.out',
    });
    const rotY = gsap.quickTo(mediaLayer, 'rotationY', {
      duration: 0.7,
      ease: 'power3.out',
    });
    const moveX = gsap.quickTo(mediaLayer, 'x', {
      duration: 0.7,
      ease: 'power3.out',
    });
    const moveY = gsap.quickTo(mediaLayer, 'y', {
      duration: 0.7,
      ease: 'power3.out',
    });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width - 0.5;
      const ry = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(rx * 2.4);
      rotX(-ry * 2.4);
      moveX(-rx * 12);
      moveY(-ry * 8);
    };

    const handlePointerLeave = () => {
      rotX(0);
      rotY(0);
      moveX(0);
      moveY(0);
    };

    hero.addEventListener('pointermove', handlePointerMove);
    hero.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      ctx.revert();
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-[#211F1C] aspect-[11/10] min-h-[340px] sm:min-h-[420px] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(90vh,780px)] flex flex-col justify-between"
    >
      {/* Full-bleed 3D-Depth Editorial Studio Photograph (Zero Borders) */}
      <div
        ref={mediaLayerRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {!imageError ? (
          <img
            src={HERO_IMAGE_SRC}
            alt="Consultório de psicologia clínica em luz natural suave, com parede em textura calcária à esquerda e poltrona de madeira clara junto à janela à direita"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-[74%_center] sm:object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full bg-gradient-to-br from-[#2C2925] via-[#211F1C] to-[#171614]"
          />
        )}
      </div>

      {/* Animated 3D Spatial Elements Layered Over the Studio Visual */}
      <Hero3DOverlay />

      {/* Focused Left-Side Scrim Preserving Full Luminosity on the Consultation Room */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-[#161513]/84 via-[#161513]/42 via-45% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#161513]/72 via-transparent to-[#161513]/22"
      />

      {/* Concise Overlaid Hero Content Leaving the Studio Image Prominent */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-between pt-12 pb-3 px-4 sm:pt-20 sm:pb-8 sm:px-6 lg:pt-24 lg:pb-12 lg:px-10">
        <div className="max-w-[265px] sm:max-w-sm lg:max-w-md my-auto">
          <p className="hero-reveal text-[9.5px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#DFC89E] font-medium mb-1.5 sm:mb-4 leading-none">
            Psicologia Clínica · Ética e Escuta
          </p>

          <h1
            id="hero-heading"
            className="hero-reveal font-serif text-[23px] sm:text-4xl lg:text-[clamp(2.5rem,4.3vw,3.9rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F8F6F1] text-balance"
          >
            Um espaço sereno de escuta.
          </h1>

          <p className="hero-reveal mt-2 sm:mt-4 text-[11px] sm:text-[15px] lg:text-[16px] leading-[1.45] sm:leading-[1.65] text-[#EAE5DC]">
            Atendimento psicológico pautado pelo sigilo profissional e pelo respeito
            ao seu tempo.
          </p>

          <div className="hero-reveal mt-3.5 sm:mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
            <Gsap3DButton
              href="#abordagem"
              surface="light-on-dark"
              className="px-4 py-2 sm:px-7 sm:py-3.5 text-[11px] sm:text-sm"
            >
              <span>Conhecer Atendimento</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </Gsap3DButton>

            <a
              href="#duvidas"
              className="text-[11px] sm:text-sm font-medium text-[#F8F6F1] hover:text-[#DFC89E] underline underline-offset-4 decoration-white/45 hover:decoration-[#DFC89E] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Como funciona
            </a>
          </div>
        </div>

        {/* Institutional Identification Anchor Inside the Hero Image */}
        <div className="hero-reveal mt-2 pt-2 sm:pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 text-[9.5px] sm:text-[13px] leading-[1.3] text-[#DED9CF]">
          <span className="font-medium text-[#F8F6F1]">
            {PROFESSIONAL_INFO.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{PROFESSIONAL_INFO.title}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#DFC89E]">
            {PROFESSIONAL_INFO.crp}
          </span>
          <span aria-hidden="true">·</span>
          <span>Presencial e Online</span>
        </div>
      </div>
    </section>
  );
}
