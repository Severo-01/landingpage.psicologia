import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Plus,
  Minus,
  ArrowRight,
  Check,
  Copy,
} from 'lucide-react';
import { FAQ_ITEMS, PROFESSIONAL_INFO } from '../data/practiceData';
import { Gsap3DButton } from './Gsap3DButton';
import { Therapy3DBackdrop } from './Therapy3DBackdrop';

gsap.registerPlugin(ScrollTrigger);

export function FaqAndContactSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const faqSectionRef = useRef<HTMLElement>(null);
  const cardSectionRef = useRef<HTMLElement>(null);
  const interactiveCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (faqSectionRef.current) {
        gsap.from('.faq-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: faqSectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }

      if (cardSectionRef.current) {
        gsap.from('.cta-card-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardSectionRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Interactive 3D subtle tilt on the centered card container
  useEffect(() => {
    const card = interactiveCardRef.current;
    if (!card) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    gsap.set(card, {
      transformPerspective: 1100,
      transformStyle: 'preserve-3d',
    });

    const rotX = gsap.quickTo(card, 'rotationX', {
      duration: 0.45,
      ease: 'power3.out',
    });
    const rotY = gsap.quickTo(card, 'rotationY', {
      duration: 0.45,
      ease: 'power3.out',
    });

    const handleMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width - 0.5;
      const ry = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(rx * 5);
      rotX(-ry * 5);
    };

    const handleLeave = () => {
      rotX(0);
      rotY(0);
    };

    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerleave', handleLeave);

    return () => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFESSIONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* Perguntas Frequentes (FAQ) */}
      <section
        ref={faqSectionRef}
        id="duvidas"
        aria-labelledby="faq-heading"
        className="py-20 lg:py-28 bg-[#F2EFE8] border-t border-[#E4DFD5]"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 faq-reveal">
              <p className="text-xs tracking-[0.2em] uppercase text-[#78623D] font-medium mb-3">
                Esclarecimentos
              </p>
              <h2
                id="faq-heading"
                className="font-serif text-3xl sm:text-4xl font-normal leading-[1.15] text-[#1C1B19] text-balance"
              >
                Perguntas frequentes sobre o processo.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
                Informações objetivas sobre duração das sessões, sigilo e início do
                acompanhamento psicológico.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DDD7CA] border-y border-[#DDD7CA]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="faq-reveal py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleFaq(item.id)}
                      className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-[#1C1B19] group-hover:text-[#78623D] transition-colors">
                        {item.question}
                      </span>
                      <span className="mt-1.5 text-[#57534E] group-hover:text-[#1C1B19] shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="mt-4 pr-8 text-[15px] leading-[1.75] text-[#4A4640] max-w-2xl"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contêiner Interativo com Fundo 3D + Cena em Movimento de Diálogo Terapêutico */}
      <section
        ref={cardSectionRef}
        id="contato"
        aria-labelledby="atendimento-cta-heading"
        className="relative overflow-hidden py-24 sm:py-28 lg:py-36 bg-[#161513] border-t border-[#2B2925]"
      >
        {/* Fundo 3D WebGL + Cena em Movimento do Terapeuta em Conversa com Paciente */}
        <Therapy3DBackdrop />

        {/* Subtle Dark Contrast Scrim (No CSS backdrop-blur over WebGL) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141311]/45 via-[#141311]/35 to-[#141311]/65"
        />

        <div className="relative z-10 max-w-[820px] mx-auto px-6 lg:px-10">
          <div
            ref={interactiveCardRef}
            className="cta-card-reveal relative bg-[#161513]/82 border border-white/20 rounded-sm px-6 py-12 sm:px-12 sm:py-16 text-center will-change-transform shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]"
          >
            <div className="max-w-xl mx-auto">
              <p className="text-xs tracking-[0.2em] uppercase text-[#DFC89E] font-medium mb-3">
                Atendimento Psicológico · Presencial e Online
              </p>

              <h2
                id="atendimento-cta-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.14] text-[#F8F6F1] text-balance"
              >
                Espaço aberto para uma primeira conversa.
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#DED9CF]">
                Conheça os detalhes do acompanhamento clínico, as modalidades de
                atendimento e como agendar sua entrevista inicial com tranquilidade e
                sigilo.
              </p>

              {/* Centered GSAP 3D Transparent Button */}
              <div className="mt-8 flex justify-center">
                <Gsap3DButton
                  type="button"
                  surface="light-on-dark"
                  ariaPressed={detailsOpen}
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  className="px-8 py-3.5 text-sm"
                >
                  <span>Conhecer Atendimento</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Gsap3DButton>
              </div>

              {/* Interactive Expanded Details Inside Card */}
              {detailsOpen && (
                <div className="mt-10 pt-8 border-t border-white/15 text-left space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#DFC89E] mb-1">
                        Atendimento Online
                      </p>
                      <p className="text-[#EAE5DC] leading-relaxed">
                        Sessões de 50 minutos por videochamada criptografada, conforme
                        Resolução CFP nº 11/2018.
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#DFC89E] mb-1">
                        Atendimento Presencial
                      </p>
                      <p className="text-[#EAE5DC] leading-relaxed">
                        {PROFESSIONAL_INFO.address} · {PROFESSIONAL_INFO.city}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-[#C7C2B8]">
                      <span className="block uppercase tracking-wider text-[#DFC89E] mb-0.5">
                        Contato direto para consulta de horários
                      </span>
                      <span className="text-sm font-medium text-[#F8F6F1]">
                        {PROFESSIONAL_INFO.email}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Gsap3DButton
                        type="button"
                        surface="light-on-dark"
                        onClick={handleCopyEmail}
                        className="px-4 py-2 text-xs"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>E-mail copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiar e-mail</span>
                          </>
                        )}
                      </Gsap3DButton>

                      <Gsap3DButton
                        href="#atendimento"
                        surface="light-on-dark"
                        className="px-4 py-2 text-xs"
                      >
                        <span>Ver abordagem</span>
                      </Gsap3DButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
