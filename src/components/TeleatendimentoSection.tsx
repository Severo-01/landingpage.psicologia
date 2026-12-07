import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TELEATENDIMENTO_NOTICES } from '../data/practiceData';

gsap.registerPlugin(ScrollTrigger);

export function TeleatendimentoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.tele-header-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.tele-notice-card', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.tele-notices-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="teleatendimento"
      aria-labelledby="teleatendimento-heading"
      className="py-20 lg:py-28 bg-[#F2EFE8] border-y border-[#E4DFD5]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DDD7CA]">
          <div className="max-w-2xl">
            <p className="tele-header-reveal text-xs tracking-[0.2em] uppercase text-[#78623D] font-medium mb-3">
              Comunicados Importantes · Teleatendimento em Psicologia
            </p>
            <h2
              id="teleatendimento-heading"
              className="tele-header-reveal font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.15] tracking-tight text-[#1C1B19] text-balance"
            >
              Diretrizes éticas e cuidados para o atendimento psicológico online.
            </h2>
          </div>

          <p className="tele-header-reveal text-sm text-[#4A4640] max-w-md leading-relaxed">
            Informações essenciais sobre sigilo digital, ambiente recomendado,
            regulamentação do Conselho Federal de Psicologia e limites do
            teleatendimento.
          </p>
        </div>

        {/* Hairline 2x2 Notice Grid */}
        <div className="tele-notices-grid mt-10 grid grid-cols-1 md:grid-cols-2 border border-[#DDD7CA] bg-[#F8F6F1] rounded-sm">
          {TELEATENDIMENTO_NOTICES.map((notice, idx) => {
            const borderClasses = [
              idx < 2 ? 'border-b border-[#DDD7CA]' : '',
              idx % 2 === 0 ? 'md:border-r md:border-[#DDD7CA]' : '',
              idx === 2 ? 'border-b md:border-b-0 border-[#DDD7CA]' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <article
                key={notice.number}
                className={`tele-notice-card p-7 sm:p-9 ${borderClasses}`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="font-mono text-xs text-[#78623D] tabular-nums">
                    Comunicado {notice.number}
                  </span>
                  <span className="text-xs text-[#6B655E]">{notice.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#1C1B19]">
                  {notice.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#4A4640]">
                  {notice.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Quiet Institutional Note */}
        <p className="tele-header-reveal mt-6 text-xs text-[#57534E] leading-relaxed">
          Para atendimento de crianças e adolescentes na modalidade online, exige-se
          consentimento expresso de ao menos um responsável legal e avaliação clínica
          prévia quanto à adequação do formato.
        </p>
      </div>
    </section>
  );
}
