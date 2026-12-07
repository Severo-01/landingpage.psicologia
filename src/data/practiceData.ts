export interface TeleatendimentoNotice {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const TELEATENDIMENTO_NOTICES: TeleatendimentoNotice[] = [
  {
    number: '01',
    title: 'Regulamentação e Cadastro e-Psi',
    subtitle: 'Resolução CFP nº 11/2018',
    description:
      'O teleatendimento psicológico é regulamentado pelo Conselho Federal de Psicologia e realizado exclusivamente por profissional com registro ativo no CRP e habilitação regular no cadastro e-Psi, observando os mesmos deveres éticos da modalidade presencial.',
  },
  {
    number: '02',
    title: 'Privacidade e Sigilo em Ambiente Digital',
    subtitle: 'Confidencialidade compartilhada',
    description:
      'As sessões ocorrem em plataforma com criptografia de ponta a ponta. Recomenda-se que o(a) paciente participe em espaço reservado e silencioso, utilizando fones de ouvido. É expressamente vedada a gravação de áudio ou vídeo por qualquer das partes.',
  },
  {
    number: '03',
    title: 'Condições Técnicas e Continuidade',
    subtitle: 'Estabilidade durante o encontro',
    description:
      'Para preservar a fluidez da escuta clínica, orienta-se o uso de conexão estável à internet, câmera e microfone funcionais. Em caso de interrupção momentânea da chamada, o contato é retomado prontamente pelo canal combinado.',
  },
  {
    number: '04',
    title: 'Limites em Situações de Urgência ou Crise',
    subtitle: 'Indicação de suporte presencial',
    description:
      'O atendimento online não substitui pronto-atendimento médico, psiquiátrico ou intervenção presencial em crises agudas ou risco imediato. Em situações de urgência emocional, procure a UPA/pronto-socorro mais próximo, acione o SAMU (192) ou ligue para o CVV (188).',
  },
];

export interface ClinicalPrinciple {
  number: string;
  title: string;
  description: string;
}

export const CLINICAL_PRINCIPLES: ClinicalPrinciple[] = [
  {
    number: '01',
    title: 'Escuta qualificada e singularidade',
    description:
      'Cada percurso é único. O trabalho clínico parte da história, do contexto e das questões próprias de quem procura atendimento, recusando protocolos rígidos ou soluções padronizadas.',
  },
  {
    number: '02',
    title: 'Sigilo e rigor ético (CRP)',
    description:
      'Todo o acompanhamento segue integralmente o Código de Ética Profissional do Psicólogo (Resolução CFP nº 010/2005), garantindo confidencialidade absoluta sobre o que é compartilhado em sessão.',
  },
  {
    number: '03',
    title: 'Atendimento presencial e online',
    description:
      'Sessões realizadas no consultório em ambiente reservado ou por videochamada criptografada, em conformidade com a Resolução CFP nº 11/2018 e cadastro ativo no e-Psi.',
  },
];

export interface ClinicalDetailItem {
  label: string;
  value: string;
}

export const CLINICAL_DETAILS: ClinicalDetailItem[] = [
  { label: 'Profissional', value: 'Helena Vasconcelos' },
  { label: 'Registro no Conselho', value: 'CRP **/***.***' },
  { label: 'Público atendido', value: 'Jovens adultos e adultos (atendimento individual)' },
  { label: 'Duração das sessões', value: '50 minutos' },
  { label: 'Modalidades', value: 'Presencial (São Paulo · Jardins) e Online' },
  { label: 'Frequência habitual', value: 'Semanal, avaliada caso a caso na entrevista inicial' },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'primeira-conversa',
    question: 'Como funciona o primeiro encontro?',
    answer:
      'A primeira sessão é um espaço de escuta e conhecimento mútuo. Nela, você pode compartilhar o que o motivou a buscar psicoterapia, tirar dúvidas sobre o funcionamento do acompanhamento e avaliar, junto à psicóloga, se faz sentido dar continuidade ao processo.',
  },
  {
    id: 'duracao-frequencia',
    question: 'Qual é a duração e a frequência das sessões?',
    answer:
      'As sessões têm duração de 50 minutos e ocorrem, em regra, uma vez por semana, em horário fixo combinado previamente. Ajustes de frequência podem ser conversados conforme a necessidade clínica de cada momento.',
  },
  {
    id: 'sigilo-online',
    question: 'Como é garantido o sigilo no atendimento presencial e online?',
    answer:
      'O sigilo profissional é um dever ético inegociável da Psicologia. No consultório presencial, o ambiente conta com isolamento acústico e privacidade de acesso. No atendimento online, utilizam-se plataformas com criptografia de ponta a ponta, recomendando-se que o paciente também esteja em local reservado e com fones de ouvido.',
  },
  {
    id: 'prazos-resultados',
    question: 'Existe prazo definido ou garantia de resultados na psicoterapia?',
    answer:
      'Não. Em conformidade com a ética do Conselho Regional de Psicologia, a psicoterapia não promete cura nem estipula prazos fixos para mudanças psíquicas. Trata-se de um processo contínuo de reflexão, elaboração e cuidado, cujo ritmo respeita a história e as possibilidades de cada pessoa.',
  },
  {
    id: 'valores-agendamento',
    question: 'Como obter informações sobre horários disponíveis e honorários?',
    answer:
      'Para preservar a sobriedade ética e adequar informações ao formato escolhido (presencial ou online), detalhes sobre horários disponíveis e honorários são informados diretamente após o contato inicial pelo formulário abaixo.',
  },
];

export const PROFESSIONAL_INFO = {
  name: 'Helena Vasconcelos',
  title: 'Psicóloga Clínica',
  crp: 'CRP **/***.***',
  city: 'São Paulo — SP',
  address: 'Rua Haddock Lobo, conj. 42 · Jardins, São Paulo',
  email: 'contato@helenavasconcelos.psi.br',
};
