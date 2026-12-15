export interface IdentificationItem {
  id: string;
  index: string;
  title: string;
  question: string;
}

export interface DeliverableItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName: 'calendar' | 'utensils' | 'dumbbell' | 'home' | 'clock';
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'layers' | 'compass' | 'apple' | 'activity' | 'check' | 'sparkles';
}

export interface BeforeAfterItem {
  id: string;
  index: string;
  imageSrc: string;
  alt: string;
  caption: string;
}

export interface PaymentMethodItem {
  id: string;
  label: string;
  iconName: 'qr' | 'card' | 'split' | 'smartphone';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  paymentMethods?: PaymentMethodItem[];
}

export const PRODUCT_MOCKUP_IMAGE =
  '/assets/aistudio/Mockup_de_E-book_Fitness_em_Dispositivos_b1f500c6.png';

export const HERO_CONTENT = {
  eyebrow: 'Material Digital · Acesso Imediato',
  titleStart: 'Organize sua alimentação e seus treinos em um ',
  titleHighlight: 'plano prático de 30 dias',
  subtitle:
    'Um guia digital objetivo para estruturar suas refeições diárias, incluir exercícios possíveis na rotina e construir hábitos saudáveis no seu ritmo.',
  ctaLabel: 'GARANTIR ACESSO POR R$ 19,90',
  secondaryCtaLabel: 'Ver o que está incluído',
  trustIndicators: ['Entrega digital', 'Checkout seguro', 'Garantia de 30 dias'],
};

export const MARQUEE_BANNER_ITEMS = [
  'Emagreça em 30 Dias',
  'Plano prático de alimentação e exercícios',
  'Opções para fazer em casa ou na academia',
  'Material digital por R$ 19,90',
];

export const IDENTIFICATION_ITEMS: IdentificationItem[] = [
  {
    id: 'consistency',
    index: '01',
    title: 'Dificuldade de manter o ritmo',
    question:
      'Você começa a cuidar da rotina em uma semana, mas sente falta de um roteiro claro para continuar nos dias seguintes.',
  },
  {
    id: 'nutrition',
    index: '02',
    title: 'Dúvidas ao montar as refeições',
    question:
      'Quer organizar sua alimentação de forma equilibrada e prática, sem depender de dietas restritivas ou complicadas.',
  },
  {
    id: 'exercises',
    index: '03',
    title: 'Falta de clareza nos exercícios',
    question:
      'Precisa de sugestões simples para iniciantes, sabendo exatamente como começar em casa ou na academia.',
  },
  {
    id: 'time',
    index: '04',
    title: 'Pouco tempo no dia a dia',
    question:
      'Tem uma rotina corrida e busca orientações objetivas que caibam nos horários que você realmente tem disponíveis.',
  },
  {
    id: 'direction',
    index: '05',
    title: 'Desejo de ter mais constância',
    question:
      'Quer cuidar melhor de si com organização passo a passo, respeitando seu ritmo e sua saúde.',
  },
];

export const IDENTIFICATION_CLOSING =
  'Ter um guia claro tira o peso da improvisação. O plano de 30 dias foi estruturado para ajudar você a organizar alimentação, movimento e rotina com passos possíveis.';

export const DELIVERABLES: DeliverableItem[] = [
  {
    id: 'plan-30-days',
    index: '01',
    title: 'Plano de 30 dias',
    description:
      'Roteiro sequencial pensado para acompanhar dia após dia e construir consistência de forma organizada.',
    iconName: 'calendar',
  },
  {
    id: 'food-guidance',
    index: '02',
    title: 'Orientações alimentares',
    description:
      'Direcionamento prático para planejar refeições diárias equilibradas e adaptáveis à sua realidade.',
    iconName: 'utensils',
  },
  {
    id: 'beginner-workouts',
    index: '03',
    title: 'Exercícios para iniciantes',
    description:
      'Sugestões acessíveis para quem está dando os primeiros passos e precisa de clareza ao se movimentar.',
    iconName: 'dumbbell',
  },
  {
    id: 'home-or-gym',
    index: '04',
    title: 'Opções para casa ou academia',
    description:
      'Alternativas de atividades para escolher o ambiente que melhor se adapta à sua disponibilidade atual.',
    iconName: 'home',
  },
  {
    id: 'routine-organization',
    index: '05',
    title: 'Organização da rotina',
    description:
      'Pontos de apoio para encaixar alimentação e movimento no dia a dia sem excessos nem complicação.',
    iconName: 'clock',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'routine',
    title: 'Mais organização diária',
    description: 'Visualize prioridades e horários para cuidar da sua rotina com mais tranquilidade.',
    iconName: 'layers',
  },
  {
    id: 'guidance',
    title: 'Ponto de partida definido',
    description: 'Saia da dúvida com orientações objetivas para começar no seu próprio tempo.',
    iconName: 'compass',
  },
  {
    id: 'balanced-eating',
    title: 'Escolhas alimentares conscientes',
    description: 'Sugestões acessíveis que valorizam o equilíbrio, sem incentivar restrições extremas.',
    iconName: 'apple',
  },
  {
    id: 'exercise-habit',
    title: 'Estímulo gradual ao movimento',
    description: 'Incentivo prático para incluir atividades físicas respeitando o condicionamento inicial.',
    iconName: 'activity',
  },
  {
    id: 'thirty-day-plan',
    title: 'Roteiro claro para 30 dias',
    description: 'Um guia estruturado para consultar sempre que precisar manter o foco na sua rotina.',
    iconName: 'check',
  },
  {
    id: 'clarity',
    title: 'Visão prática dos próximos passos',
    description: 'Menos improviso no dia a dia e mais clareza sobre como sustentar hábitos saudáveis.',
    iconName: 'sparkles',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'evolution-01',
    index: '01',
    imageSrc: '/assets/aistudio/45670f395f9201d27e38eb95a43afffb_709cec8d.jpg',
    alt: 'Registro comparativo ilustrativo 01 enviado pelo projeto — antes e depois',
    caption: 'Hábitos em prática',
  },
  {
    id: 'evolution-02',
    index: '02',
    imageSrc: '/assets/aistudio/455df4fc042b6d3c66e1118ed87b9cc4_3d6a0001.jpg',
    alt: 'Registro comparativo ilustrativo 02 enviado pelo projeto — antes e depois',
    caption: 'Rotina em movimento',
  },
  {
    id: 'evolution-03',
    index: '03',
    imageSrc: '/assets/aistudio/0e995ad489a3d6d21c76f32e17d9b782_d74c85a4.jpg',
    alt: 'Registro comparativo ilustrativo 03 enviado pelo projeto — antes e depois',
    caption: 'Consistência diária',
  },
  {
    id: 'evolution-04',
    index: '04',
    imageSrc: '/assets/aistudio/6ec2d50511d6f1d58b3c29b5def8b161_ed03e327.jpg',
    alt: 'Registro comparativo ilustrativo 04 enviado pelo projeto — antes e depois',
    caption: 'Organização pessoal',
  },
  {
    id: 'evolution-05',
    index: '05',
    imageSrc: '/assets/aistudio/b6eb379ad57b52d8fc80e8988b4cea2f_168ecad3.jpg',
    alt: 'Registro comparativo ilustrativo 05 enviado pelo projeto — antes e depois',
    caption: 'Novo ritmo de hábitos',
  },
];

export const OFFER_CONTENT = {
  productName: 'Emagreça em 30 Dias',
  eyebrow: 'Oferta oficial · Acesso digital',
  title: 'Adquira o seu plano completo',
  priceLabel: 'Valor único do material completo',
  price: 'R$ 19,90',
  accessNote:
    'Como funciona o acesso: após a confirmação do pagamento, você recebe as orientações diretamente no e-mail cadastrado na compra para acessar o conteúdo digital.',
  paymentRefundNote:
    'Pagamento processado em ambiente seguro (PIX, Cartão de crédito, Cartão + PIX ou Apple Pay). Solicitações de reembolso podem ser feitas dentro do prazo de garantia de 30 dias pelos canais oficiais da plataforma de pagamento.',
  ctaLabel: 'COMPRAR AGORA POR R$ 19,90',
  indicators: ['Entrega digital', 'Pagamento seguro', 'Garantia de 30 dias'],
};

export const GUARANTEE_CONTENT = {
  title: 'Garantia de 30 dias',
  description:
    'Sua compra conta com garantia de 30 dias. Caso decida não utilizar o material dentro desse prazo, você pode solicitar o reembolso conforme os termos informados no checkout.',
};

export const RESPONSIBILITY_CONTENT = {
  title: 'Responsabilidade, saúde e transparência',
  points: [
    'Conteúdo informativo voltado exclusivamente para o público adulto.',
    'O material não incentiva dietas restritivas, práticas extremas nem substitui o acompanhamento de médico, nutricionista ou profissional de educação física, mas funciona como um meio inicial prático para ajudar você a começar a emagrecer.',
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-how-it-works',
    question: 'Como funciona o programa?',
    answer:
      'O Emagreça em 30 Dias é um material digital educativo que reúne um roteiro sequencial de 30 dias com orientações alimentares equilibradas, sugestões de exercícios para iniciantes e dicas de organização para aplicar na rotina no seu ritmo.',
  },
  {
    id: 'faq-included',
    question: 'O que está incluído?',
    answer:
      'O material inclui: plano estruturado de 30 dias, orientações alimentares práticas, sugestões de exercícios para iniciantes, alternativas de atividades para fazer em casa ou na academia e orientações para organizar a rotina.',
  },
  {
    id: 'faq-access',
    question: 'Como recebo o acesso?',
    answer:
      'O acesso é 100% digital. Assim que o pagamento for confirmado, você receberá as instruções de acesso no e-mail informado na finalização da compra, podendo ler pelo celular, tablet ou computador.',
  },
  {
    id: 'faq-payment',
    question: 'Como funciona o pagamento?',
    answer:
      'O valor único é de R$ 19,90 e o pagamento é feito diretamente na página segura de checkout através das seguintes opções:',
    paymentMethods: [
      { id: 'pix', label: 'PIX', iconName: 'qr' },
      { id: 'credit-card', label: 'Cartão de crédito', iconName: 'card' },
      { id: 'card-pix', label: 'Cartão de crédito + PIX', iconName: 'split' },
      { id: 'apple-pay', label: 'Apple Pay', iconName: 'smartphone' },
    ],
  },
  {
    id: 'faq-refund',
    question: 'Quais são as condições de reembolso?',
    answer:
      'A compra possui garantia de 30 dias. Se dentro desse período você decidir solicitar o reembolso, basta pedir diretamente pelo suporte da plataforma onde o pagamento foi processado.',
  },
  {
    id: 'faq-gym',
    question: 'Preciso frequentar uma academia?',
    answer:
      'Não é obrigatório. O material traz alternativas de atividades pensadas tanto para quem prefere treinar em casa quanto para quem já frequenta academia.',
  },
  {
    id: 'faq-audience',
    question: 'Para quem o material é indicado?',
    answer:
      'É voltado para adultos que desejam organizar hábitos de alimentação e exercícios de forma equilibrada. Caso possua condições de saúde específicas, procure orientação profissional antes de iniciar.',
  },
];

export const FOOTER_CONTENT = {
  productName: 'Emagreça em 30 Dias',
  encouragement: 'Organize sua rotina com passos práticos, clareza e respeito ao seu ritmo.',
  copyrightLine: '© 2026 Emagreça em 30 Dias · Todos os direitos reservados · Autora: Juliana Silva',
};
