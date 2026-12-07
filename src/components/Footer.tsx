import { PROFESSIONAL_INFO } from '../data/practiceData';
import { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocumentType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#18191B] text-[#D6D2C9] border-t border-[#2B2D32]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-6">
            <p className="font-serif text-2xl text-[#F8F6F1]">
              {PROFESSIONAL_INFO.name}
            </p>
            <p className="mt-2 text-sm text-[#B4B0A8]">
              {PROFESSIONAL_INFO.title} ·{' '}
              <span className="font-mono text-xs text-[#C9AF82] tabular-nums">
                {PROFESSIONAL_INFO.crp}
              </span>
            </p>
            <p className="mt-3 text-xs text-[#9A968E] max-w-md leading-relaxed">
              {PROFESSIONAL_INFO.address} · {PROFESSIONAL_INFO.city}
            </p>
          </div>

          <div className="md:col-span-6 md:text-right flex flex-col md:items-end justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#D6D2C9]">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Política de Privacidade (LGPD)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Termos de Serviço
              </button>
            </div>

            <p className="text-xs text-[#9A968E] max-w-md leading-relaxed">
              Este site não oferece atendimento de urgência. Em situações de crise
              aguda, procure um pronto-socorro ou ligue gratuitamente para o CVV (188).
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8E8A82]">
          <p>
            © {year} {PROFESSIONAL_INFO.name}. Atendimento pautado pelo Código de Ética
            Profissional do Psicólogo.
          </p>
          <p className="font-mono tabular-nums">{PROFESSIONAL_INFO.crp}</p>
        </div>
      </div>
    </footer>
  );
}
