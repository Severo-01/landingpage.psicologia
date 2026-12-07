import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINICAL_PRINCIPLES } from '../data/practiceData';

gsap.registerPlugin(ScrollTrigger);

const STUDIO_IMAGE_SRC = '/src/assets/images/studio_consultation_space_1796575058904.jpg';

export function ApproachSection() {
  const [imageError, setImageError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.approach-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="atendimento"
      aria-labelledby="atendimento-heading"
      className="py-20 lg:py-28 bg-[#F8F6F1]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6" id="abordagem">
            <p className="approach-reveal text-xs tracking-[0.2em] uppercase text-[#78623D] font-medium mb-3">
              Abordagem e Enquadre Clínico
            </p>
            <h2
              id="atendimento-heading"
              className="approach-reveal font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.15] tracking-tight text-[#1C1B19] text-balance"
            >
              Uma prática clínica sustentada pelo cuidado ético.
            </h2>

            <p className="approach-reveal mt-6 text-[15px] sm:text-base leading-[1.75] text-[#4A4640] max-w-prose">
              Buscar psicoterapia frequentemente nasce de um desconforto que pede
              espaço para ser escutado com seriedade. O acompanhamento clínico oferece
              continuidade, rigor teórico e presença profissional para que questões
              afetivas, relacionais e existenciais possam ser elaboradas no ritmo de
              cada pessoa.
            </p>

            <div className="mt-12 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {CLINICAL_PRINCIPLES.map((principle) => (
                <div key={principle.number} className="approach-reveal py-7">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#78623D] tabular-nums shrink-0">
                      {principle.number}.
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#1C1B19]">
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.7] text-[#4A4640]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="approach-reveal">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#E4DFD5] bg-[#EAE5DC]">
                {!imageError ? (
                  <img
                    src={STUDIO_IMAGE_SRC}
                    alt="Sala de atendimento psicológico com duas poltronas claras, estante em madeira natural e luz diurna pela janela"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#EFECE4]">
                    <p className="font-serif text-xl text-[#1C1B19]">
                      Consultório Presencial e Atendimento Online
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#6B655E]">
                Fig. 01 — Sala de atendimento presencial em São Paulo, reservada para
                sessões individuais.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
