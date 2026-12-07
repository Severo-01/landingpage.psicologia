import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { PROFESSIONAL_INFO } from '../data/practiceData';
import { Gsap3DButton } from './Gsap3DButton';

gsap.registerPlugin(ScrollTrigger);

const PROFILE_IMAGE_SRC = '/assets/aistudio/1796651359479_4d705d2e.jpg';

export function PortfolioSection() {
  const [profileImageError, setProfileImageError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.portfolio-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.portfolio-halo-float', {
        y: -7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-20 lg:py-28 bg-[#F8F6F1]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="bg-[#F2EFE8] border border-[#E4DFD5] rounded-sm p-8 sm:p-12 lg:p-14">
          {/* Upper Portfolio Showcase Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Professional Presentation */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <p className="portfolio-reveal text-xs tracking-[0.2em] uppercase text-[#78623D] font-medium mb-3">
                Portfólio Profissional
              </p>

              <h2
                id="portfolio-heading"
                className="portfolio-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.08] tracking-tight text-[#1C1B19]"
              >
                Helena{' '}
                <span className="text-[#78623D] italic">Vasconcelos</span>
              </h2>

              <p className="portfolio-reveal mt-2.5 text-sm sm:text-base font-medium text-[#3F3C37]">
                {PROFESSIONAL_INFO.title} ·{' '}
                <span className="font-mono text-xs sm:text-sm text-[#78623D] tabular-nums">
                  {PROFESSIONAL_INFO.crp}
                </span>
              </p>

              <p className="portfolio-reveal mt-5 text-[15px] leading-[1.75] text-[#4A4640] max-w-xl">
                Atuação dedicada à clínica psicológica de jovens adultos e adultos,
                oferecendo um espaço de escuta atenta, rigor teórico e construção
                ética. O acompanhamento busca sustentar a reflexão sobre história de
                vida, vínculos e escolhas, respeitando a singularidade de cada
                processo.
              </p>

              <div className="portfolio-reveal mt-8 flex flex-wrap items-center gap-4">
                <Gsap3DButton
                  href="#contato"
                  surface="dark-on-light"
                  className="px-6 py-3 text-xs sm:text-sm"
                >
                  <span>Conhecer Atendimento</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Gsap3DButton>

                <div className="flex items-center gap-2.5">
                  <a
                    href={`mailto:${PROFESSIONAL_INFO.email}`}
                    aria-label="Enviar e-mail institucional"
                    className="w-10 h-10 rounded-full border border-[#D4CCC0] hover:border-[#8A7046] bg-[#F8F6F1] flex items-center justify-center text-[#1C1B19] hover:text-[#78623D] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contato"
                    aria-label="Endereço e modalidades de atendimento"
                    className="w-10 h-10 rounded-full border border-[#D4CCC0] hover:border-[#8A7046] bg-[#F8F6F1] flex items-center justify-center text-[#1C1B19] hover:text-[#78623D] transition-colors"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#teleatendimento"
                    aria-label="Diretrizes de teleatendimento"
                    className="w-10 h-10 rounded-full border border-[#D4CCC0] hover:border-[#8A7046] bg-[#F8F6F1] flex items-center justify-center text-[#1C1B19] hover:text-[#78623D] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Circular Portrait with Organic Satin-Bronze Halo Frame */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="portfolio-reveal relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
                <svg
                  viewBox="0 0 320 320"
                  aria-hidden="true"
                  className="portfolio-halo-float absolute inset-0 w-full h-full pointer-events-none"
                >
                  <defs>
                    <radialGradient id="bronzeAura" cx="50%" cy="50%" r="50%">
                      <stop offset="55%" stopColor="#8A7046" stopOpacity="0.22" />
                      <stop offset="85%" stopColor="#C9AF82" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#F2EFE8" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M44,162 C36,104 82,42 158,36 C230,30 284,84 282,154 C280,226 234,282 162,282 C92,282 52,224 44,162 Z"
                    fill="url(#bronzeAura)"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="134"
                    fill="none"
                    stroke="#8A7046"
                    strokeOpacity="0.38"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="146"
                    fill="none"
                    stroke="#8A7046"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </svg>

                <div className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-[#8A7046]/65 ring-8 ring-[#F8F6F1] bg-[#EAE5DC] shadow-[0_20px_45px_-18px_rgba(28,27,25,0.35)]">
                  {!profileImageError ? (
                    <img
                      src={PROFILE_IMAGE_SRC}
                      alt={`Retrato profissional de ${PROFESSIONAL_INFO.name}, psicóloga clínica`}
                      referrerPolicy="no-referrer"
                      onError={() => setProfileImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-serif text-3xl text-[#57534E]">
                      HV
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Lower Portfolio Tier: 3 Ethical Credential & Practice Pillars */}
          <div className="mt-14 pt-10 border-t border-[#DDD7CA] grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="portfolio-reveal bg-[#F8F6F1] border border-[#E4DFD5] rounded-sm p-6">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#78623D] font-medium mb-2.5">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Formação e Registro</span>
              </div>
              <p className="font-serif text-xl text-[#1C1B19]">
                {PROFESSIONAL_INFO.crp}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#57534E]">
                Psicóloga clínica com formação contínua, estudo permanente e
                supervisão clínica regular.
              </p>
            </div>

            <div className="portfolio-reveal bg-[#F8F6F1] border border-[#E4DFD5] rounded-sm p-6">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#78623D] font-medium mb-2.5">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Modalidades</span>
              </div>
              <p className="font-serif text-xl text-[#1C1B19]">
                Presencial e Online
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#57534E]">
                Sessões individuais de 50 minutos nos Jardins (São Paulo) ou por
                videochamada via cadastro e-Psi.
              </p>
            </div>

            <div className="portfolio-reveal bg-[#F8F6F1] border border-[#E4DFD5] rounded-sm p-6">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#78623D] font-medium mb-2.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Público e Ética</span>
              </div>
              <p className="font-serif text-xl text-[#1C1B19]">
                Jovens Adultos e Adultos
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#57534E]">
                Atendimento regido pelo Código de Ética Profissional do Psicólogo e
                pelo sigilo absoluto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
