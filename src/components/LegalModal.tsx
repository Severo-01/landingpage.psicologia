import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PROFESSIONAL_INFO } from '../data/practiceData';
import { Gsap3DButton } from './Gsap3DButton';

export type LegalDocumentType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  documentType: LegalDocumentType;
  onClose: () => void;
}

export function LegalModal({ documentType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!documentType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentType, onClose]);

  if (!documentType) return null;

  const isPrivacy = documentType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121418]/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#F8F6F1] text-[#1C1B19] border border-[#D8D1C4] rounded-sm p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DFD5]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#78623D]">
              Documento Institucional
            </p>
            <h2
              id="legal-modal-title"
              className="font-serif text-2xl sm:text-3xl text-[#1C1B19] mt-1"
            >
              {isPrivacy
                ? 'Política de Privacidade e Proteção de Dados (LGPD)'
                : 'Termos de Serviço e Informações Éticas'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar documento"
            className="p-2 text-[#57534E] hover:text-[#1C1B19] hover:bg-[#EAE5DC] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-[1.75] text-[#3F3C37]">
          {isPrivacy ? (
            <>
              <p>
                Esta Política de Privacidade descreve como os dados fornecidos
                voluntariamente neste site são tratados pela psicóloga{' '}
                <strong>{PROFESSIONAL_INFO.name}</strong> ({PROFESSIONAL_INFO.crp}), em
                conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº
                13.709/2018 — LGPD) e com o Código de Ética Profissional do Psicólogo.
              </p>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  1. Coleta e finalidade dos dados
                </h3>
                <p>
                  Ao preencher o formulário de contato inicial, coletamos apenas nome,
                  meio de contato (e-mail ou telefone), modalidade preferida e
                  eventual mensagem breve. Esses dados são utilizados exclusivamente
                  para responder à sua solicitação de informações ou agendamento de
                  entrevista inicial.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  2. Sigilo e confidencialidade
                </h3>
                <p>
                  Nenhuma informação compartilhada no formulário ou durante o
                  atendimento clínico é comercializada, cedida ou compartilhada com
                  terceiros para fins publicitários. Registros clínicos permanecem sob
                  sigilo profissional estrito, conforme regulamentação do Conselho
                  Federal de Psicologia (CFP).
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  3. Direitos do titular e retenção
                </h3>
                <p>
                  Você pode solicitar, a qualquer momento, a confirmação de existência
                  de tratamento, atualização ou eliminação dos seus dados de contato
                  enviados pelo site através do e-mail{' '}
                  <span className="font-medium text-[#1C1B19]">
                    {PROFESSIONAL_INFO.email}
                  </span>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  4. Cookies e rastreamento
                </h3>
                <p>
                  Este site institucional não utiliza cookies de rastreamento
                  comportamental ou perfis publicitários de terceiros.
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                Ao navegar por este site institucional de{' '}
                <strong>{PROFESSIONAL_INFO.name}</strong> ({PROFESSIONAL_INFO.crp}),
                você concorda com as diretrizes de transparência e uso descritas a
                seguir.
              </p>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  1. Caráter informativo do conteúdo
                </h3>
                <p>
                  Todos os textos e comunicados deste site têm finalidade estritamente
                  informativa e educativa sobre o funcionamento do acompanhamento
                  psicológico. O acesso a este site não estabelece vínculo terapêutico
                  nem substitui avaliação clínica individual.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  2. Conformidade com o Conselho de Psicologia
                </h3>
                <p>
                  O atendimento psicológico é realizado exclusivamente pela profissional
                  habilitada ({PROFESSIONAL_INFO.crp}), nas modalidades presencial e
                  online (Resolução CFP nº 11/2018), observando o Código de Ética
                  Profissional do Psicólogo (Resolução CFP nº 010/2005).
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  3. Situações de urgência e emergência
                </h3>
                <p>
                  Este canal não realiza atendimentos de urgência ou plantão de crise.
                  Em caso de sofrimento agudo ou risco imediato, procure o serviço de
                  emergência médica mais próximo (SAMU 192 / UPA / Pronto-Socorro) ou
                  entre em contato gratuito com o Centro de Valorização da Vida (CVV)
                  pelo telefone <strong>188</strong>.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg text-[#1C1B19] mb-1">
                  4. Agendamentos e cancelamentos
                </h3>
                <p>
                  Condições detalhadas sobre honorários, reagendamentos e contrato
                  terapêutico são apresentadas com clareza na entrevista inicial, antes
                  do início formal do acompanhamento.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 pt-5 border-t border-[#E4DFD5] flex justify-end">
          <Gsap3DButton
            type="button"
            onClick={onClose}
            surface="dark-on-light"
            className="px-6 py-2.5 text-xs"
          >
            Fechar
          </Gsap3DButton>
        </div>
      </div>
    </div>
  );
}
