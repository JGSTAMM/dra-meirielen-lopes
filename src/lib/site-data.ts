export interface Article {
  slug: string
  title: string
  description: string
  category: string
  accentColor: 'rosa' | 'ceu' | 'ouro'
  readingTime: string
  datePublished: string
  dateModified: string
  excerpt: string
  content: string[]
  keyTakeaways: string[]
}

export interface ProcedureItem {
  id: string
  name: string
  subtitle: string
  description: string
  benefits: string[]
  featured: boolean
  accent: 'rosa' | 'sol' | 'ouro' | 'ceu' | 'menta' | 'lavanda'
  whatsappKey: keyof typeof WHATSAPP_LINKS
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://dra-meirielen-lopes.vercel.app'

export const SITE_METADATA = {
  title: 'Dra. Meiriélen Lopes | Dentista e Odontopediatra em Torres', // 58 chars (50-60)
  description:
    'Dra. Meiriélen Lopes (CRO/RS 34.132) em Torres/RS: Odontopediatria acolhedora, Aparelho na Infância, Harmonização Orofacial e Clareamento. Agende já!', // 149 chars (120-160)
  canonical: '/',
  name: 'Dra. Meiriélen Lopes',
  fullName: 'Dra. Meiriélen de Mello Lopes',
  pediatricNickname: 'Tia Meiri',
  cro: 'CRO/RS 34.132',
  clinicName: 'Consultório Odontológico Dra. Meiriélen Lopes',
  phone: '+55 51 98055-1893',
  phoneDisplay: '(51) 98055-1893',
  phoneRaw: '5551980551893',
  instagram: 'https://www.instagram.com/drameirielenlopes',
  instagramHandle: '@drameirielenlopes',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dentista+Meiri%C3%A9len+Lopes+Rua+XV+de+Novembro+212+Centro+Torres+RS',
  rating: {
    value: 5.0,
    count: 8,
    source: 'Google Avaliações',
  },
  address: {
    street: 'R. XV de Novembro, 212',
    neighborhood: 'Centro',
    city: 'Torres',
    state: 'RS',
    postalCode: '95560-000',
    country: 'BR',
    fullFormatted: 'R. XV de Novembro, 212 - Centro, Torres - RS, CEP 95560-000',
  },
  geo: {
    region: 'BR-RS',
    placename: 'Torres, Rio Grande do Sul, Brasil',
    latitude: -29.3391,
    longitude: -49.727,
  },
  hours:
    'Atendimento com hora marcada e horários flexíveis • Consulte disponibilidade pelo WhatsApp',
  developer: {
    name: 'Pixirica Tecnologias',
    url: 'https://pixirica.com',
  },
}

export const LINKS_PAGE_METADATA = {
  title: 'Links e Agendamento | Dra. Meiriélen Lopes Dentista Torres', // 58 chars (50-60)
  description:
    'Links oficiais da Dra. Meiriélen Lopes (CRO/RS 34.132) em Torres/RS: agende Odontopediatria, Botox, Lábios, Clareamento ou veja a rota no Google Maps.', // 150 chars (120-160)
  canonical: '/links',
}

export const WHATSAPP_LINKS = {
  general: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Dra.%20Meiri%C3%A9len%20Lopes!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20em%20Torres/RS.&utm_source=site&utm_medium=landingpage&utm_content=btn_geral`,
  kids: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Tia%20Meiri!%20Gostaria%20de%20agendar%20uma%20consulta%20de%20Odontopediatria%20para%20o%20meu%20pequeno%20em%20Torres/RS.&utm_source=site&utm_medium=landingpage&utm_content=btn_kids`,
  ortho: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Dra.%20Meiri%C3%A9len!%20Tenho%20interesse%20em%20avalia%C3%A7%C3%A3o%20de%20Ortodontia%20e%20Aparelho%20na%20Inf%C3%A2ncia.&utm_source=site&utm_medium=landingpage&utm_content=btn_ortodontia`,
  hof: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Dra.%20Meiri%C3%A9len!%20Gostaria%20de%20saber%20mais%20sobre%20Harmoniza%C3%A7%C3%A3o%20Orofacial%20(Botox%20e%20Preenchimento%20Labial).&utm_source=site&utm_medium=landingpage&utm_content=btn_hof`,
  whitening: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Dra.%20Meiri%C3%A9len!%20Tenho%20interesse%20no%20Clareamento%20Dental%20de%20Consult%C3%B3rio.&utm_source=site&utm_medium=landingpage&utm_content=btn_clareamento`,
  laser: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%20Dra.%20Meiri%C3%A9len!%20Quero%20saber%20mais%20sobre%20Laserterapia%20e%20Scanner%20Intraoral%203D.&utm_source=site&utm_medium=landingpage&utm_content=btn_laser`,
}

export const QUICK_LINKS = [
  {
    title: 'Agende sua Avaliação pelo WhatsApp',
    description: 'Atendimento acolhedor e sem dor em Torres/RS',
    url: WHATSAPP_LINKS.general,
    icon: 'MessageCircle',
    highlight: true,
    accent: 'ouro' as const,
    badge: 'Mais Rápido',
  },
  {
    title: 'Odontopediatria com a Tia Meiri',
    description: 'Cuidado lúdico, jaleco colorido e atendimento inclusivo (TEA)',
    url: WHATSAPP_LINKS.kids,
    icon: 'Smile',
    highlight: false,
    accent: 'rosa' as const,
    badge: 'Infantil',
  },
  {
    title: 'Aparelho na Infância & Ortodontia',
    description: 'Prevenção no crescimento facial e alinhamento com Scanner 3D',
    url: WHATSAPP_LINKS.ortho,
    icon: 'Sparkles',
    highlight: false,
    accent: 'ceu' as const,
    badge: 'Ortodontia',
  },
  {
    title: 'Harmonização Orofacial (Botox & Lábios)',
    description: 'Preenchimento labial delicado e Botox sem dor ("mãos de fada")',
    url: WHATSAPP_LINKS.hof,
    icon: 'Heart',
    highlight: false,
    accent: 'lavanda' as const,
    badge: 'Estética',
  },
  {
    title: 'Clareamento de Consultório & Laser',
    description: 'Sorriso mais branco com técnica segura e conforto',
    url: WHATSAPP_LINKS.whitening,
    icon: 'ShieldCheck',
    highlight: false,
    accent: 'sol' as const,
    badge: 'Autoestima',
  },
  {
    title: 'Ver Localização no Google Maps',
    description: 'R. XV de Novembro, 212 - Centro, Torres - RS',
    url: SITE_METADATA.googleMapsUrl,
    icon: 'MapPin',
    highlight: false,
    accent: 'menta' as const,
    badge: 'Torres/RS',
  },
  {
    title: 'Acompanhe no Instagram',
    description: 'Resultados reais, rotina da Tia Meiri e dicas para pais',
    url: SITE_METADATA.instagram,
    icon: 'Instagram',
    highlight: false,
    accent: 'rosa' as const,
    badge: '@drameirielenlopes',
  },
]

export const PROCEDURES: ProcedureItem[] = [
  {
    id: 'odontopediatria',
    name: 'Odontopediatria & Inclusão',
    subtitle: 'Carinho da Tia Meiri',
    description:
      'Atendimento lúdico, paciente e livre de traumas para bebês, crianças e adolescentes — incluindo cuidado adaptado e respeitoso para crianças neurodivergentes (TEA).',
    benefits: [
      'Jaleco colorido, óculos divertidos e ambiente lúdico',
      'Atendimento inclusivo e paciente para crianças com TEA',
      'Diagnóstico precoce de mancha branca e prevenção de cárie',
      'Orientação prática para pais e kits de incentivo',
    ],
    featured: true,
    accent: 'rosa',
    whatsappKey: 'kids',
  },
  {
    id: 'aparelho-infancia',
    name: 'Aparelho na Infância & Ortodontia',
    subtitle: 'Crescimento Saudável',
    description:
      'Avaliação ortodôntica precoce para guiar o desenvolvimento ósseo e dentário das crianças, além de soluções ortodônticas modernas para jovens e adultos.',
    benefits: [
      'Intervenção preventiva que evita extrações futuras',
      'Planejamento digital com Scanner Intraoral (sem massinha)',
      'Acompanhamento próximo da troca dos dentes de leite',
      'Mais conforto, precisão e previsibilidade estética',
    ],
    featured: true,
    accent: 'ceu',
    whatsappKey: 'ortho',
  },
  {
    id: 'harmonizacao',
    name: 'Harmonização Orofacial',
    subtitle: 'Botox & Preenchimento Labial',
    description:
      'Realce sua beleza natural com leveza, técnica delicada e foco em resultados harmônicos — reconhecida pelas pacientes pelo toque suave ("mãos de fada") e zero dor.',
    benefits: [
      'Preenchimento labial delicado, hidratado e harmônico',
      'Toxina botulínica (Botox) para suavizar linhas sem perder expressão',
      'Protocolo cuidadoso para máximo conforto sem dor de cabeça',
      'Planejamento facial individualizado para cada anatomia',
    ],
    featured: true,
    accent: 'ouro',
    whatsappKey: 'hof',
  },
  {
    id: 'clareamento',
    name: 'Clareamento de Consultório',
    subtitle: 'Autoestima & Técnica',
    description:
      'Um sorriso mais branco começa com cuidado e técnica. Protocolo clínico seguro que remove pigmentações preservando o esmalte e controlando a sensibilidade.',
    benefits: [
      'Resultados visíveis já nas primeiras sessões clínicas',
      'Proteção gengival rigorosa e protocolo dessensibilizante',
      'Avaliação prévia personalizada do tom natural dos dentes',
      'Mais segurança e autoestima para sorrir nas fotos',
    ],
    featured: false,
    accent: 'sol',
    whatsappKey: 'whitening',
  },
  {
    id: 'laserterapia',
    name: 'Laserterapia Odontológica',
    subtitle: 'Conforto & Recuperação',
    description:
      'Terapia com laser de baixa potência que acelera a cicatrização, reduz inflamações, alivia aftas, sensibilidade dental e torna o atendimento infantil ainda mais tranquilo.',
    benefits: [
      'Aplicação rápida, silenciosa e totalmente indolor',
      'Alívio imediato de sensibilidade pós-clareamento e aftas',
      'Aliada na odontopediatria e no pós-operatório confortável',
      'Estimula reparo tecidual natural com biossegurança',
    ],
    featured: false,
    accent: 'menta',
    whatsappKey: 'laser',
  },
  {
    id: 'scanner-prevencao',
    name: 'Scanner 3D & Clínica Geral',
    subtitle: 'Odontologia Digital',
    description:
      'Tecnologia de escaneamento intraoral em alta definição para diagnósticos transparentes, profilaxia, restaurações estéticas e acompanhamento completo de toda a família.',
    benefits: [
      'Escaneamento 3D confortável sem o desconforto de moldagens',
      'Visualização clara do sorriso na tela junto à paciente',
      'Limpeza preventiva, aplicação de flúor e selantes',
      'Restaurações estéticas com acabamento natural',
    ],
    featured: false,
    accent: 'lavanda',
    whatsappKey: 'general',
  },
]

export const TESTIMONIALS = [
  {
    id: 'maos-de-fada',
    quote:
      'Queria te agradecer pelo carinho e pela paciência, amei cada minuto nas tuas mãos!!! Te desejo imensamente que siga nesse caminho abençoado de mãos de fada.',
    highlight: 'Tranquilidade, paciência e mãos de fada',
    context: 'Feedback real via WhatsApp',
    image: '/images/depoimento-maos-de-fada.jpg',
    alt: 'Depoimento real de paciente agradecendo a Dra. Meiriélen Lopes pelo carinho, paciência e mãos de fada',
  },
  {
    id: 'sem-dor',
    quote:
      'Nossa amiga, tua mão é maravilhosa, juro! Da última vez que fiz senti muito e me deu muita dor de cabeça depois. Ontem não deu nada!',
    highlight: 'Sem dor e cuidado real nos detalhes',
    context: 'Feedback real pós-procedimento',
    image: '/images/depoimento-sem-dor.jpg',
    alt: 'Depoimento real de paciente elogiando a mão leve da Dra. Meiriélen Lopes por não sentir dor nem dor de cabeça',
  },
]

export const COMPARATIVE_TABLE = {
  columns: [
    'Tratamento',
    'Indicação Principal',
    'Duração Média',
    'Diferencial / Tecnologia',
    'Retorno Recomendado',
  ],
  rows: [
    {
      procedimento: 'Odontopediatria (Tia Meiri)',
      indicacao: 'Bebês, crianças, prevenção e inclusão (TEA)',
      duracao: '40 a 50 min',
      tecnica: 'Abordagem lúdica, jaleco colorido e sem traumas',
      frequencia: 'A cada 4 a 6 meses',
    },
    {
      procedimento: 'Aparelho na Infância & Ortodontia',
      indicacao: 'Mordida, espaço dos dentes e alinhamento',
      duracao: '45 a 60 min',
      tecnica: 'Ortopedia preventiva + Scanner Intraoral 3D',
      frequencia: 'Acompanhamento mensal',
    },
    {
      procedimento: 'Harmonização (Botox & Lábios)',
      indicacao: 'Linhas de expressão e volume labial natural',
      duracao: '45 a 60 min',
      tecnica: 'Técnica delicada, anatômica e toque suave',
      frequencia: 'Revisão 15 dias / 4 a 12 meses',
    },
    {
      procedimento: 'Clareamento de Consultório',
      indicacao: 'Dentes amarelados e manchas extrínsecas',
      duracao: '50 a 60 min',
      tecnica: 'Gel clínico + barreira gengival + dessensibilizante',
      frequencia: 'Manutenção anual conforme avaliação',
    },
    {
      procedimento: 'Laserterapia Odontológica',
      indicacao: 'Sensibilidade, aftas, cicatrização e conforto',
      duracao: '15 a 30 min',
      tecnica: 'Laser terapêutico indolor de baixa potência',
      frequencia: 'Conforme protocolo clínico',
    },
    {
      procedimento: 'Scanner 3D & Profilaxia',
      indicacao: 'Check-up familiar, tártaro e mancha branca',
      duracao: '40 a 50 min',
      tecnica: 'Escaneamento digital + limpeza ultrassônica',
      frequencia: 'A cada 6 meses',
    },
  ],
}

export const CHECKLIST_TIA_MEIRI = [
  {
    step: 1,
    title: 'Observar Manchas Brancas nos Dentes',
    description:
      'Manchinhas brancas opacas perto da gengiva ou nos dentinhos da frente são o primeiro sinal da doença cárie. Quanto antes a Tia Meiri avaliar, mais simples e indolor é reverter!',
    accent: 'rosa' as const,
  },
  {
    step: 2,
    title: 'Escovação Divertida e Supervisionada',
    description:
      'Até por volta dos 8 anos, as crianças precisam da ajuda dos pais para alcançar os dentinhos do fundo com escova macia, pasta fluoretada na medida certa e movimentos suaves.',
    accent: 'sol' as const,
  },
  {
    step: 3,
    title: 'Fio Dental Todos os Dias à Noite',
    description:
      'Mesmo nos dentes de leite, passar o fio dental antes de dormir remove a placa entre os dentes onde as cáries ocultas mais se escondem.',
    accent: 'ceu' as const,
  },
  {
    step: 4,
    title: 'Avaliar Mordida e Aparelho na Infância',
    description:
      'A partir dos 5 a 7 anos, acompanhar o espaço dos dentes e a respiração evita problemas maiores na adolescência — hoje com Scanner 3D sem massinha!',
    accent: 'menta' as const,
  },
  {
    step: 5,
    title: 'Visita Preventiva Sem Medo a Cada 6 Meses',
    description:
      'Trazer a criança antes de sentir dor cria memórias afetivas positivas com a dentista, garantindo sorrisos protegidos para a vida toda.',
    accent: 'lavanda' as const,
  },
]

export const FAQS = [
  {
    question: 'A Dra. Meiriélen atende crianças pequenas e crianças com autismo (TEA)?',
    answer:
      'Sim! Conhecida pelos pequenos como Tia Meiri, a Dra. Meiriélen Lopes realiza odontopediatria lúdica, paciente e respeitosa em Torres/RS, com jaleco colorido, óculos divertidos e adaptação sensorial cuidadosa para acolher crianças com TEA ou medo de dentista sem traumas.',
  },
  {
    question: 'Apareceu uma mancha branca no dente do meu filho, o que pode ser?',
    answer:
      'A lesão de mancha branca opaca é frequentemente o primeiro sinal inicial da doença cárie, indicando desmineralização do esmalte. Quando identificada cedo em consulta preventiva, é possível paralisar e remineralizar o dente sem dor e sem procedimentos invasivos.',
  },
  {
    question: 'Qual a idade ideal para avaliar a necessidade de aparelho na infância?',
    answer:
      'A recomendação é iniciar o acompanhamento ortodôntico preventivo entre 5 e 7 anos, durante a fase de dentição mista. Nessa etapa, é possível guiar o crescimento ósseo com ortopedia funcional e usar o Scanner Intraoral 3D para um planejamento muito mais confortável.',
  },
  {
    question: 'O preenchimento labial e o Botox ficam naturais e doem?',
    answer:
      'O foco da Dra. Meiriélen na Harmonização Orofacial é entregar resultados delicados, harmônicos e elegantes, respeitando as proporções de cada rosto. Suas pacientes destacam a mão leve ("mãos de fada") e protocolos que reduzem drasticamente o desconforto.',
  },
  {
    question: 'Para que serve a Laserterapia no consultório odontológico?',
    answer:
      'A laserterapia utiliza luz terapêutica de baixa potência, de forma totalmente indolor, para aliviar sensibilidade dentária (inclusive após clareamento), acelerar cicatrização de aftas ou procedimentos e oferecer ainda mais conforto a adultos e crianças.',
  },
  {
    question: 'Onde fica o consultório da Dra. Meiriélen Lopes em Torres/RS?',
    answer:
      'O consultório está localizado no coração de Torres/RS, na Rua XV de Novembro, 212 - Centro (CEP 95560-000), atendendo com facilidade famílias de Torres, Passo de Torres/SC e de todo o Litoral Norte. Agendamentos são feitos diretamente pelo WhatsApp (51) 98055-1893.',
  },
]

export const ARTICLES: Article[] = [
  {
    slug: 'lesao-mancha-branca-carie-infantil-torres',
    title: 'Mancha Branca no Dente Infantil: O Que É? | Dra. Meiriélen', // 58 chars (50-60)
    description:
      'Apareceu mancha branca no dente do seu filho? Entenda o primeiro sinal da cárie infantil e como a Tia Meiri cuida com carinho e sem dor em Torres/RS.', // 149 chars (120-160)
    category: 'Odontopediatria',
    accentColor: 'rosa',
    readingTime: '3 min de leitura',
    datePublished: '2026-04-10T09:00:00-03:00',
    dateModified: '2026-12-01T10:00:00-03:00',
    excerpt:
      'Notou uma manchinha branca opaca nos dentes de leite do seu filho? Descubra por que ela é o primeiro alerta da cárie e como agir rápido e sem traumas.',
    keyTakeaways: [
      'A lesão de mancha branca ativa é o estágio inicial da doença cárie antes da formação de cavidade.',
      'Diagnosticar cedo permite tratamentos minimamente invasivos e remineralização sem dor.',
      'Acompanhamento lúdico com a Tia Meiri evita que a lesão evolua para dor de dente ou desgaste.',
    ],
    content: [
      'Muitos pais e mães só procuram o consultório quando enxergam um "buraquinho" escuro no dente da criança ou quando o pequeno reclama de dor. Porém, a doença cárie dá um sinal silencioso muito antes disso: a lesão de mancha branca.',
      'Essa mancha costuma aparecer como uma área branca, opaca e áspera — geralmente próxima à gengiva nos dentes da frente ou nas fissuras dos dentes do fundo. Ela indica que o esmalte está perdendo minerais devido ao acúmulo de placa bacteriana e consumo frequente de açúcares.',
      'A ótima notícia é que, quando identificada nessa fase inicial no consultório da Dra. Meiriélen Lopes (Tia Meiri) em Torres/RS, é possível controlar a atividade da cárie com ajustes de higiene, aplicação profissional de flúor, orientações personalizadas e acompanhamento preventivo — evitando restaurações complexas.',
      'Cuidar do sorriso do seu pequeno é um ato de amor. Ao notar qualquer alteração na cor dos dentinhos, agende uma consulta lúdica e acolhedora na Rua XV de Novembro, 212, Centro de Torres.',
    ],
  },
  {
    slug: 'aparelho-na-infancia-ortodontia-preventiva-torres',
    title: 'Aparelho na Infância: Quando Iniciar? | Dra Meiriélen RS', // 56 chars (50-60)
    description:
      'Saiba a idade ideal para avaliar o aparelho na infância em Torres/RS com a Dra. Meiriélen Lopes. Scanner intraoral 3D sem massinha e cuidado lúdico.', // 148 chars (120-160)
    category: 'Ortodontia Infantil',
    accentColor: 'ceu',
    readingTime: '4 min de leitura',
    datePublished: '2026-05-18T10:00:00-03:00',
    dateModified: '2026-12-01T10:00:00-03:00',
    excerpt:
      'Entenda como a ortodontia preventiva na infância guia o crescimento dos ossos da face e por que o Scanner 3D acabou com o desconforto da massinha.',
    keyTakeaways: [
      'Avaliar a mordida entre 5 e 7 anos aproveita a fase de crescimento ósseo da criança.',
      'O Scanner Intraoral 3D substitui moldes desconfortáveis por uma câmera digital rápida e precisa.',
      'Prevenir mordida cruzada, falta de espaço e hábitos bucais evita tratamentos longos no futuro.',
    ],
    content: [
      'Uma dúvida muito comum entre famílias de Torres e Passo de Torres é: "Preciso esperar todos os dentes de leite caírem para colocar aparelho?". Na maioria dos casos, esperar demais pode fazer a criança perder a melhor janela de crescimento ósseo.',
      'A avaliação ortodôntica precoce, recomendada por volta dos 5 aos 7 anos, permite identificar precocemente sinais como mordida cruzada, falta de espaço para os dentes permanentes, mordida aberta ou alterações na respiração e mastigação.',
      'No consultório da Dra. Meiriélen Lopes, unimos o acolhimento lúdico da Tia Meiri à odontologia digital com Scanner Intraoral 3D. Em vez de moldagens incômodas com massinha, fazemos o escaneamento em minutos, garantindo conforto total — inclusive para crianças mais sensíveis.',
      'Agende uma avaliação preventiva para o seu filho pelo WhatsApp e garanta um desenvolvimento facial saudável e um sorriso confiante.',
    ],
  },
  {
    slug: 'harmonizacao-orofacial-clareamento-natural-torres',
    title: 'Harmonização Facial e Clareamento em Torres | Dra Meiriélen', // 59 chars (50-60)
    description:
      'Conheça o preenchimento labial delicado, Botox sem dor e clareamento de consultório da Dra. Meiriélen Lopes em Torres/RS. Resultados naturais e seguros.', // 153 chars (120-160)
    category: 'Estética & Harmonização',
    accentColor: 'ouro',
    readingTime: '4 min de leitura',
    datePublished: '2026-06-22T11:00:00-03:00',
    dateModified: '2026-12-01T10:00:00-03:00',
    excerpt:
      'Autoestima começa com cuidado e técnica: veja como unir clareamento dental seguro, preenchimento labial delicado e Botox sem perder a naturalidade.',
    keyTakeaways: [
      'Harmonização Orofacial moderna valoriza traços naturais sem exageros artificiais.',
      'Protocolo de clareamento de consultório protege o esmalte e pode ser associado à laserterapia.',
      'Mão leve e escuta atenta garantem uma experiência relaxante, elogiada como "mãos de fada".',
    ],
    content: [
      'A verdadeira elegância na estética facial e dental está nos detalhes: realçar a autoestima preservando a sua identidade e a leveza das expressões. É com esse olhar criterioso que a Dra. Meiriélen Lopes conduz cada protocolo de Harmonização Orofacial e Clareamento em Torres/RS.',
      'No preenchimento labial, o objetivo é conquistar contorno definido, hidratação profunda e volume delicado e harmônico — sempre respeitando a simetria do seu rosto e do seu sorriso. Já a toxina botulínica (Botox) suaviza linhas de expressão com naturalidade e toque gentil, evitando desconfortos.',
      'Para completar a moldura do rosto, o clareamento dental de consultório devolve luminosidade ao sorriso com segurança clínica, barreira gengival e apoio de dessensibilizantes e laserterapia quando indicado.',
      'Quer descobrir qual protocolo combina melhor com o seu momento? Agende uma avaliação personalizada na Rua XV de Novembro, 212, Centro de Torres/RS.',
    ],
  },
]
