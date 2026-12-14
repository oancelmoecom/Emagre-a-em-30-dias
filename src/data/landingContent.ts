export interface IdentificationItem {
  id: string;
  index: string;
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
  variant: 'crimson-split' | 'obsidian-frame' | 'editorial-bar' | 'contrast-edge' | 'athletic-tag';
}

export interface TestimonialItem {
  id: string;
  name: string;
  profession: string;
  avatarSrc: string;
  quote: string;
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

export const HERO_CONTENT = {
  subtitle:
    'Organize sua alimentação, inclua exercícios na rotina e crie hábitos saudáveis com um plano direto de 30 dias.',
  ctaLabel: 'QUERO COMEÇAR MEU PLANO AGORA',
  trustIndicators: ['Acesso digital', 'Compra segura', 'Garantia de 30 dias'],
};

export const MARQUEE_BANNER_ITEMS = [
  'Emagreça em 30 Dias',
  'Não perca a oportunidade de transformar sua rotina até o fim do ano',
  'Plano completo de alimentação e exercícios',
  'Comece hoje com garantia de 30 dias',
];

export const IDENTIFICATION_ITEMS: IdentificationItem[] = [
  {
    id: 'consistency',
    index: '01',
    question: 'Você começa uma rotina, mas tem dificuldade para manter a consistência?',
  },
  {
    id: 'nutrition',
    index: '02',
    question: 'Sente dificuldade para organizar sua alimentação?',
  },
  {
    id: 'exercises',
    index: '03',
    question: 'Não sabe quais exercícios fazer ou por onde começar?',
  },
  {
    id: 'time',
    index: '04',
    question: 'Tem pouco tempo disponível durante o dia?',
  },
  {
    id: 'direction',
    index: '05',
    question: 'Quer cuidar melhor de si, mas não consegue encontrar um caminho organizado?',
  },
];

export const IDENTIFICATION_CLOSING =
  'Talvez você não precise de mais uma tentativa sem direção. Precisa de um plano para começar e organizar seus próximos 30 dias.';

export const DELIVERABLES: DeliverableItem[] = [
  {
    id: 'plan-30-days',
    index: '01',
    title: 'Plano de 30 dias',
    description:
      'Estrutura sequencial para acompanhar dia após dia e construir constância sem improviso.',
    iconName: 'calendar',
  },
  {
    id: 'food-guidance',
    index: '02',
    title: 'Orientações alimentares',
    description:
      'Direcionamento prático para organizar suas refeições diárias de forma equilibrada e viável.',
    iconName: 'utensils',
  },
  {
    id: 'beginner-workouts',
    index: '03',
    title: 'Exercícios para iniciantes',
    description:
      'Sugestões pensadas para quem está dando os primeiros passos e precisa de clareza na execução.',
    iconName: 'dumbbell',
  },
  {
    id: 'home-or-gym',
    index: '04',
    title: 'Alternativas de atividades para fazer em casa ou na academia',
    description:
      'Flexibilidade para escolher o ambiente que melhor se adapta à sua disponibilidade atual.',
    iconName: 'home',
  },
  {
    id: 'routine-organization',
    index: '05',
    title: 'Orientações para organizar a rotina',
    description:
      'Pontos de apoio para encaixar alimentação e movimento no seu dia a dia com menos atrito.',
    iconName: 'clock',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'routine',
    title: 'Mais organização na rotina',
    description: 'Visualize seus horários e prioridades diárias com mais tranquilidade.',
    iconName: 'layers',
  },
  {
    id: 'guidance',
    title: 'Orientação para começar',
    description: 'Um ponto de partida claro para sair da dúvida e entrar em ação.',
    iconName: 'compass',
  },
  {
    id: 'balanced-eating',
    title: 'Alimentação mais equilibrada',
    description: 'Orientações acessíveis para fazer escolhas mais conscientes ao longo do dia.',
    iconName: 'apple',
  },
  {
    id: 'exercise-habit',
    title: 'Incentivo à prática de exercícios',
    description: 'Estímulo prático para incluir o movimento de forma gradual na sua semana.',
    iconName: 'activity',
  },
  {
    id: 'thirty-day-plan',
    title: 'Um plano para acompanhar durante 30 dias',
    description: 'Acompanhe sua evolução diária com um roteiro objetivo para um mês inteiro.',
    iconName: 'check',
  },
  {
    id: 'clarity',
    title: 'Mais clareza sobre os próximos passos',
    description: 'Saiba exatamente o que fazer hoje e como sustentar seus novos hábitos.',
    iconName: 'sparkles',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'evolution-01',
    index: '01',
    imageSrc: '/assets/aistudio/45670f395f9201d27e38eb95a43afffb_709cec8d.jpg',
    alt: 'Comparativo antes e depois de participante que adotou novos hábitos na rotina',
    caption: 'Hábitos em prática',
    variant: 'crimson-split',
  },
  {
    id: 'evolution-02',
    index: '02',
    imageSrc: '/assets/aistudio/455df4fc042b6d3c66e1118ed87b9cc4_3d6a0001.jpg',
    alt: 'Comparativo antes e depois de participante com rotina de exercícios e organização alimentar',
    caption: 'Rotina em movimento',
    variant: 'obsidian-frame',
  },
  {
    id: 'evolution-03',
    index: '03',
    imageSrc: '/assets/aistudio/0e995ad489a3d6d21c76f32e17d9b782_d74c85a4.jpg',
    alt: 'Comparativo antes e depois frontal de participante que iniciou mudança de hábitos',
    caption: 'Consistência diária',
    variant: 'editorial-bar',
  },
  {
    id: 'evolution-04',
    index: '04',
    imageSrc: '/assets/aistudio/6ec2d50511d6f1d58b3c29b5def8b161_ed03e327.jpg',
    alt: 'Comparativo antes e depois em espelho de participante em jornada de bem-estar',
    caption: 'Organização pessoal',
    variant: 'contrast-edge',
  },
  {
    id: 'evolution-05',
    index: '05',
    imageSrc: '/assets/aistudio/b6eb379ad57b52d8fc80e8988b4cea2f_168ecad3.jpg',
    alt: 'Comparativo antes e depois de perfil de participante após adotar plano de rotina',
    caption: 'Novo ritmo de hábitos',
    variant: 'athletic-tag',
  },
];

export const OFFER_CONTENT = {
  title: 'Seu próximo passo começa agora!',
  oldPrice: 'R$ 47,90',
  newPrice: 'R$ 19,90',
  guaranteeTagline: 'Ou você muda, ou seu dinheiro é devolvido.',
  ctaLabel: 'QUERO GARANTIR MEU ACESSO',
  indicators: ['Acesso digital', 'Pagamento seguro', 'Garantia de 30 dias'],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-camila',
    name: 'Camila Rocha',
    profession: 'Auxiliar Administrativa',
    avatarSrc: '/assets/aistudio/e17839364de5348550a1381b21834d47_691bb57c.webp',
    quote:
      'Eu vivia começando segunda-feira e desistindo na quarta. Esse plano me deu direção de verdade, parece que virei outra pessoa na minha rotina.',
  },
  {
    id: 'testimonial-juliana',
    name: 'Juliana Mendes',
    profession: 'Técnica em Enfermagem',
    avatarSrc: '/assets/aistudio/a3a13138f2deffbf4d7b7931fc6908d4_00d81c7c.jpg',
    quote:
      'Com meu plantão corrido eu achava impossível me cuidar. Gostei muito porque o acesso é direto no celular e encaixei os treinos em casa sem sufoco.',
  },
  {
    id: 'testimonial-patricia',
    name: 'Patrícia Almeida',
    profession: 'Professora',
    avatarSrc: '/assets/aistudio/3ce1bd9a014bb624cb2d22b5cba3adfc_4673d20b.webp',
    quote:
      'O que mais me ganhou foi a organização. Antes eu não sabia nem o que preparar no almoço direito, agora sigo as orientações com muita facilidade.',
  },
  {
    id: 'testimonial-larissa',
    name: 'Larissa Souza',
    profession: 'Esteticista',
    avatarSrc: '/assets/aistudio/c607ff6f5babc738ffd6d3b6a8289ab5_88466ade.webp',
    quote:
      'Material super claro e sem complicação. Desde a compra até abrir o plano foi tudo muito rápido e hoje me sinto muito mais disposta no meu trabalho.',
  },
  {
    id: 'testimonial-renata',
    name: 'Renata Cardoso',
    profession: 'Vendedora',
    avatarSrc: '/assets/aistudio/515f9d433fceaf027b003bafcb4cd398_ce8ba868.webp',
    quote:
      'Esse produto me fez mudar minha cabeça e criar constância. Não tem enrolação, você abre, entende o passo a passo e já consegue aplicar no mesmo dia.',
  },
];

export const GUARANTEE_CONTENT = {
  title: 'Você tem 30 dias de garantia!',
  description:
    'Adquira seu acesso com tranquilidade! Sua compra conta com uma garantia de 30 dias para que você tenha segurança na hora de começar.',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Para quem é o Emagreça em 30 Dias?',
    answer:
      'Para mulheres que desejam começar a organizar seus hábitos, melhorar sua alimentação e ter orientações sobre exercícios, mesmo que sejam iniciantes.',
  },
  {
    id: 'faq-2',
    question: 'Preciso frequentar uma academia?',
    answer:
      'Não! O material contempla alternativas para quem deseja realizar atividades em casa ou na academia, conforme o conteúdo disponibilizado.',
  },
  {
    id: 'faq-3',
    question: 'Como vou receber o produto?',
    answer:
      'O acesso é digital. Após a confirmação da compra, você receberá as orientações para acessar seu material.',
  },
  {
    id: 'faq-4',
    question: 'Por quanto tempo é o plano?',
    answer:
      'Você terá acesso vitalício ao plano! Isso significa que poderá consultar o material sempre que quiser e colocar as orientações em prática durante 30 dias, alguns meses ou até mesmo por anos. Você decide como deseja utilizar o conteúdo e adaptar sua rotina.',
  },
  {
    id: 'faq-5',
    question: 'Como funciona a garantia?',
    answer:
      'A oferta apresenta uma garantia segura de 30 dias, para que você possa adquirir seu acesso com mais tranquilidade.',
  },
  {
    id: 'faq-6',
    question: 'Quais são as formas de pagamento?',
    answer: 'Você poderá realizar seu pagamento pelas seguintes opções:',
    paymentMethods: [
      { id: 'pix', label: 'PIX', iconName: 'qr' },
      { id: 'credit-card', label: 'Cartão de crédito', iconName: 'card' },
      { id: 'card-pix', label: 'Cartão de crédito + PIX', iconName: 'split' },
      { id: 'apple-pay', label: 'Apple Pay', iconName: 'smartphone' },
    ],
  },
  {
    id: 'faq-7',
    question: 'Como faço para adquirir?',
    answer:
      'Basta clicar em qualquer botão de compra disponível aqui no site e concluir seu pedido na página de compra. É simples e rápido!',
  },
];

export const FOOTER_CONTENT = {
  productName: 'Emagreça em 30 Dias',
  encouragement: 'Dê o primeiro passo hoje para construir uma rotina mais organizada e saudável.',
  copyrightLine: '© 2026 Emagreça em 30 Dias · Todos os direitos reservados · Autora: Juliana Silva',
};
