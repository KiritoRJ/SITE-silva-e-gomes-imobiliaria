import { Property, ServiceItem, SiteSettings } from '../types';

export const initialSettings: SiteSettings = {
  companyName: 'Silva e Gomes',
  tagline: 'Imobiliária e Contabilidade de Confiança',
  phones: ['(91) 98023-5816', '(91) 98143-4880'],
  email: 'contato@silvaegomesnegocios.com.br',
  address: 'Av. Almirante Wandenkolk, 1200 - Umarizal, Belém - PA',
  aboutText:
    'Desde 2012, unimos tradição paraense, precisão técnica e atendimento humanizado em Belém e Ananindeua. Sob a liderança dos contadores Adriana Silva (CRC PA-021739/O) e Luiz Carlos Gomes (CRC PA-022965/O), a Silva e Gomes oferece Soluções Imobiliárias com blindagem jurídica e Assessoria Contábil completa para empresas e pessoas físicas.',
  heroTitle: 'Seu Patrimônio e sua Empresa em Boas Mãos',
  heroSubtitle:
    'Encontre o imóvel ideal com segurança e potencialize seu negócio com nossa contabilidade consultiva.',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_19.23.01_d9df0e82.jpeg',
  portal: {
    kicker: 'Belém & Região • Desde 2012',
    sloganPrefix: 'Segurança para investir.',
    sloganHighlight: 'Precisão para crescer.',
    imobiliariaTitle: 'Imobiliária',
    imobiliariaSubtitle: 'Compra, venda, locação e regularização',
    contabilidadeTitle: 'Contabilidade',
    contabilidadeSubtitle: 'CNPJ, Controle MEI, Empresas e IRPF',
  },
  imobiliariaContent: {
    heroSlides: [
      {
        id: 'slide-1',
        title: 'Mansão dos Lagos com Piscina de Borda Infinita',
        status: 'Venda',
        price: 2850000,
        location: 'Condomínio Fechado de Alto Padrão, Belém - PA',
        beds: 5,
        baths: 6,
        area: 480,
        image: '/src/assets/images/hero_luxury_home_1796424338407.jpg',
        tag: 'Destaque Exclusivo',
      },
      {
        id: 'slide-2',
        title: 'Cobertura Duplex Cinematográfica com Vista Panorâmica',
        status: 'Venda',
        price: 1980000,
        location: 'Umarizal, Belém - PA',
        beds: 4,
        baths: 5,
        area: 320,
        image: '/src/assets/images/luxury_penthouse_view_1796424353019.jpg',
        tag: 'Vista Baía de Guajará',
      },
      {
        id: 'slide-3',
        title: 'Residência Neoclássica Contemporânea em Vidro Duplo',
        status: 'Venda',
        price: 1750000,
        location: 'Parque Verde, Belém - PA',
        beds: 4,
        baths: 5,
        area: 360,
        image: '/src/assets/images/modern_luxury_mansion_1796424370354.jpg',
        tag: 'Design Moderno',
      },
    ],
    promoSlides: [
      {
        id: 'imob-promo-1',
        badge: 'Imobiliária Premium • CRECI',
        title: 'Compre, Venda ou Alugue seu Imóvel com Total Segurança Jurídica',
        description:
          'Corretores credenciados em Belém para avaliar seu imóvel, filtrar compradores qualificados e conduzir a documentação até a entrega das chaves.',
        ctaLabel: 'Falar com Corretor Agora',
        whatsappMsg:
          'Olá! Estou na área Imobiliária da Silva e Gomes e gostaria de atendimento para compra, venda ou locação.',
        subnote: 'Resposta rápida em até 5 minutos',
      },
      {
        id: 'imob-promo-2',
        badge: 'Avaliação & Financiamento',
        title: 'Simulação Bancária e Avaliação Mercadológica Gratuita em Belém',
        description:
          'Acompanhe a aprovação do financiamento nos principais bancos, conferência de certidões e contratos blindados sem surpresas.',
        ctaLabel: 'Avaliar ou Financiar Imóvel',
        whatsappMsg:
          'Olá! Gostaria de solicitar uma avaliação de imóvel ou simulação de financiamento bancário.',
        subnote: 'Suporte completo do contrato à escritura',
      },
      {
        id: 'imob-promo-3',
        badge: 'Regularização Documental',
        title: 'Escritura, ITBI, Registro em Cartório e Inventário Sem Burocracia',
        description:
          'Nossa equipe resolve pendências de documentação imobiliária e transmite tranquilidade para compradores, vendedores e investidores.',
        ctaLabel: 'Regularizar Documentação',
        whatsappMsg: 'Olá! Preciso de assessoria para regularização documental de imóvel.',
        subnote: 'Atendimento presencial e digital em toda a região',
      },
    ],
    servicesBadge: 'Soluções Imobiliárias',
    servicesHeading: 'Negociações Imobiliárias Seguras e Transparentes',
    servicesSubheading:
      'Consultores especializados no mercado imobiliário paraense para guiar sua compra, venda ou locação com blindagem jurídica.',
    aboutHeading: 'Segurança Jurídica e Visão Estratégica em Cada Imóvel',
    creciBadge: 'CRECI Especialistas',
    sidebarTag: 'Proprietários & Compradores',
    sidebarTitle: 'Quer anunciar ou buscar um imóvel específico?',
    sidebarText:
      'Conte à nossa equipe exatamente o perfil de imóvel que você procura em Belém ou envie os dados do seu imóvel para avaliação.',
  },
  contabilidadeContent: {
    cnpj: '17.937.283/0001-03',
    accountingWhatsapp: '(91) 98161-3863',
    ananindeuaAddress: 'Residencial Mont Sinai, Ananindeua - PA',
    instagramUrl: 'https://www.instagram.com/adrcontabilidadebel/',
    facebookUrl: 'https://www.facebook.com/Contabilidadeadr?mibextid=ZbWKwL',
    heroSlides: [
      {
        id: 'acc-1',
        tag: 'Desde 2012 • 100% Paraense (CRC PA)',
        title: 'Abra ou Regularize seu CNPJ com Menos Impostos e Máxima Segurança',
        subtitle:
          'Atendemos desde MEIs até pequenas e grandes empresas em Belém, Ananindeua e todo o Pará, garantindo conformidade fiscal e redução legal da carga tributária.',
        highlights: [
          'Abertura ágil de CNPJ com enquadramento no melhor regime fiscal',
          'Emissão de notas fiscais, guias tributárias e escrituração fiscal',
          'Contadores responsáveis: Adriana Silva e Luiz Carlos Gomes',
        ],
        metricLabel: 'Experiência',
        metricValue: 'Desde 2012',
        whatsappMsg:
          'Olá! Gostaria de abrir ou regularizar um CNPJ com a equipe contábil da Silva e Gomes.',
      },
      {
        id: 'acc-2',
        tag: 'Plano Exclusivo • Controle MEI',
        title: 'Controle MEI: Muito Além do seu CNPJ com 50% OFF nos 3 Primeiros Meses',
        subtitle:
          '60% dos MEIs encerram em até 5 anos por falta de gestão. Cuide das guias DAS, Notas Fiscais, Declaração Anual e IRPF do titular por R$ 125/mês no lançamento.',
        highlights: [
          'Emissão de DAS mensal com lembretes e emissão de Notas Fiscais',
          'Abertura, alterações, parcelamentos e consulta de débitos no CNPJ',
          'Declaração Anual do MEI (DASN-SIMEI) + IRPF do titular inclusos',
        ],
        metricLabel: 'Lançamento',
        metricValue: 'R$ 125/mês',
        whatsappMsg: 'Olá! Quero saber mais sobre o Plano Controle MEI (50% OFF nos 3 primeiros meses).',
      },
      {
        id: 'acc-3',
        tag: 'Pessoa Jurídica & Pessoa Física',
        title: 'Folha de Pagamento, IRPF, Herança, Aluguéis e Regularização de CPF',
        subtitle:
          'Tudo em um só lugar: demonstrações contábeis, folha e eSocial para empresas, além de IRPF, INSS, ganho de capital, DARF de aluguel e ITR rural para pessoas físicas.',
        highlights: [
          'PJ: Balanço, DRE, livros fiscais, folha de pagamento e contracheques',
          'PF: IRPF, regularização de CPF e débitos na Receita Federal',
          'PF: DARF de aluguel mensal, herança/doação, Livro Caixa e ITR rural',
        ],
        metricLabel: 'Soluções',
        metricValue: 'PJ & PF',
        whatsappMsg:
          'Olá! Preciso de atendimento contábil para Empresa (PJ) ou Pessoa Física (IRPF/CPF/DARF).',
      },
    ],
    promoSlides: [
      {
        id: 'cont-promo-1',
        badge: 'Contabilidade Estratégica • CRC',
        title: 'Reduza Impostos Legalmente e Regularize sua Empresa Sem Complicações',
        description:
          'Abertura de CNPJ, migração de MEI para ME, emissão de notas fiscais e relatórios semanais/mensais para você pagar apenas o necessário.',
        ctaLabel: 'Falar com Contador Agora',
        whatsappMsg:
          'Olá! Estou na área de Contabilidade da Silva e Gomes e gostaria de atendimento para minha empresa.',
        subnote: 'Atendimento 100% Paraense desde 2012',
      },
      {
        id: 'cont-promo-2',
        badge: 'Plano Controle MEI • 50% OFF',
        title: 'MEI em Dia por R$ 125/mês nos 3 Primeiros Meses com IRPF Incluso',
        description:
          'Emissão mensal de guias DAS, notas fiscais, consulta de débitos, parcelamentos e declaração anual (DASN-SIMEI) com suporte dedicado.',
        ctaLabel: 'Contratar Controle MEI',
        whatsappMsg: 'Olá! Quero contratar o Plano Controle MEI por R$ 125 nos primeiros 3 meses.',
        subnote: 'Economia real com gestão financeira para MEI',
      },
      {
        id: 'cont-promo-3',
        badge: 'Pessoa Física & Receita Federal',
        title: 'IRPF, Regularização de CPF, DARF de Aluguel, Herança e ITR Rural',
        description:
          'Atendimento completo para pessoa física: retificação de IRPF, quitação de débitos, INSS, ganho de capital, livro caixa e inventário fiscal.',
        ctaLabel: 'Consultar Especialista',
        whatsappMsg:
          'Olá! Preciso de consultoria contábil para Pessoa Física (IRPF, CPF, DARF ou ITR).',
        subnote: 'Sigilo absoluto e atendimento direto no WhatsApp',
      },
    ],
    servicesBadge: 'Soluções Contábeis & Fiscais',
    servicesHeading: 'Todos os Serviços Contábeis em um Só Lugar',
    servicesSubheading:
      'Da Pessoa Física à Jurídica: atendemos desde MEIs até pequenas, médias e grandes empresas em todo o Pará com precisão desde 2012.',
    pjServices: [
      'Emissão de nota fiscal de venda de mercadoria ou prestação de serviço',
      'Emissão das guias de recolhimento dos tributos mensais e anuais',
      'Escrituração completa dos livros fiscais',
      'Confecção e envio de todas as declarações fiscais e acessórias pertinentes',
      'Elaboração de Demonstrações Contábeis (Balanço Patrimonial e DRE)',
      'Processamento de folha de pagamento, contracheques e eSocial',
    ],
    pfServices: [
      'Elaboração e retificação da Declaração de Imposto de Renda (IRPF)',
      'Cadastro no INSS e emissão de guias de contribuição',
      'Consultoria em imposto sobre bens recebidos em herança ou doação',
      'Apuração de ganho de capital em operações patrimoniais',
      'Regularização de pendências no CPF junto à Receita Federal',
      'Verificação e quitação de débitos junto à Receita Federal',
      'Cálculo e emissão de DARF para recebimento de aluguel mensal',
      'Elaboração de Livros Caixa para autônomos e profissionais liberais',
      'Declaração de ITR e Livro Caixa Rural',
    ],
    controleMei: {
      badge: 'Plano Controle MEI • Muito Além do seu CNPJ',
      title: 'Você Microempreendedor (MEI): Evite Multas e Proteja seu Negócio',
      description:
        'Segundo dados do Sebrae, cerca de 60% dos MEIs encerram as atividades em até 5 anos por falta de gestão financeira e cumprimento das obrigações fiscais. Com o Controle MEI, você conta com acompanhamento contábil completo por um valor acessível.',
      promoLabel: 'Oferta Especial • 50% OFF nos 3 Primeiros Meses',
      promoPrice: 125,
      regularPrice: 250,
      savings: [
        { item: 'Abertura de MEI + Regularização', refValue: 200 },
        { item: 'Alteração cadastral no MEI', refValue: 150 },
        { item: 'Emissão mensal de todas as guias DAS', refValue: 600 },
        { item: 'Emissão de Notas Fiscais', refValue: 1200 },
        { item: 'Consulta de Débitos CNPJ', refValue: 100 },
        { item: 'Orientações estratégicas sobre o MEI', refValue: 150 },
        { item: 'Parcelamentos de débitos', refValue: 180 },
        { item: 'Declarações Anuais (DASN-SIMEI e IRPF)', refValue: 300 },
      ],
    },
    abrirEmpresa: {
      kicker: 'Abertura de CNPJ & Inteligência Empresarial',
      heading: 'O Jeito Correto de Abrir sua Empresa e Crescer sem Riscos',
      subheading:
        'Evite os 4 fatores que mais levam empresas ao fechamento atuando com planejamento tributário e relatórios estratégicos.',
      factors: [
        {
          label: 'Alta Carga Tributária',
          pct: '31%',
          desc: 'Complexidade e peso dos impostos sem planejamento adequado.',
        },
        {
          label: 'Baixas Vendas',
          pct: '29%',
          desc: 'Falta de visibilidade comercial e previsibilidade financeira.',
        },
        {
          label: 'Problemas Financeiros',
          pct: '25%',
          desc: 'Descontrole no fluxo de caixa e falta de capital de giro.',
        },
        {
          label: 'Gestão Contábil Ineficiente',
          pct: '25%',
          desc: 'Ausência de relatórios e falhas no controle fiscal.',
        },
      ],
      comparisons: [
        {
          competitor: 'Serviços caros sem entrega compatível',
          ours: 'Preços justos com excelente custo-benefício',
        },
        {
          competitor: 'Falta de relatórios claros para decidir',
          ours: 'Acompanhamento semanal e mensal da saúde financeira',
        },
        {
          competitor: 'Visão limitada sobre impostos e caixa',
          ours: 'Transparência financeira e indicadores estratégicos',
        },
        {
          competitor: 'Trabalho isolado e pouco acessível',
          ours: 'Consultoria proativa e atendimento humanizado direto',
        },
        {
          competitor: 'Sensação constante de pagar impostos demais',
          ours: 'Planejamento tributário real para redução de carga fiscal',
        },
      ],
    },
    aboutHeading: 'Desde 2012 Cuidando de Empresas e Pessoas com Precisão Fiscal',
    missionText:
      'Proporcionar serviços contábeis de excelência, ajudando empresas e pessoas físicas a alcançarem seus objetivos financeiros com transparência, eficiência e segurança.',
    pillars: [
      {
        title: 'Maior Controle',
        desc: 'Monitoramento constante das finanças para uma gestão mais eficiente.',
      },
      {
        title: 'Melhor Planejamento',
        desc: 'Estratégias personalizadas para otimizar recursos e maximizar resultados.',
      },
      {
        title: 'Regulamentação Completa',
        desc: 'Conformidade total com os órgãos governamentais e obrigações no prazo.',
      },
      {
        title: 'Atendimento Dedicado',
        desc: 'Equipe sempre disponível para esclarecer dúvidas e oferecer suporte direto.',
      },
    ],
    whyChooseUs: [
      { title: 'Economia', desc: 'Soluções contábeis eficientes abaixo do custo da concorrência.' },
      { title: 'Humanização', desc: 'Relacionamento próximo e de confiança entendendo cada cliente.' },
      { title: 'Redução Tributária', desc: 'Máxima economia legal nas taxas e impostos para investir no crescimento.' },
      { title: 'Expertise Fiscal', desc: 'Mais de 12 anos de vivência prática e profundo domínio das leis fiscais.' },
      { title: '100% Paraense', desc: 'Atendimento em Belém, Ananindeua e todo o Pará com domínio tributário local.' },
      { title: 'Tudo em um Só Lugar', desc: 'Serviços completos para Pessoa Física e Pessoa Jurídica.' },
    ],
    founders: [
      {
        name: 'Adriana Silva',
        roleTitle: 'Contadora Fundadora',
        crc: 'CRC PA-021739/O',
        bio: 'Contadora fundadora do escritório e responsável pelos departamentos Pessoal (DP), Fiscal e Societário.',
        credentials: 'Graduada em Ciências Contábeis • Pós-graduada em Gestão de Tributos',
      },
      {
        name: 'Luiz Carlos Gomes',
        roleTitle: 'Contador & Administrador',
        crc: 'CRC PA-022965/O',
        bio: 'Contador e Administrador, responsável pela administração geral e planejamento estratégico do escritório.',
        credentials: 'Graduado em Ciências Contábeis e Administração • Pós-graduado em Gestão de Tributos',
      },
    ],
    supportTeam: [
      { name: 'Fernando', role: 'Assistente Contábil' },
      { name: 'Suany', role: 'Assistente Contábil' },
      { name: 'Beatriz', role: 'Estagiária em Ciências Contábeis' },
      { name: 'Denis Beckman', role: 'Redes Sociais & Front-end' },
    ],
  },
};

export const initialProperties: Property[] = [
  {
    id: 'prop-1',
    code: 'SG-101',
    title: 'Mansão Contemporânea com Piscina de Borda Infinita',
    type: 'Casa',
    status: 'Venda',
    price: 2850000,
    bedrooms: 5,
    bathrooms: 6,
    area: 480,
    location: 'Condomínio de Luxo, Belém / Ananindeua - PA',
    description:
      'Espetacular residência com arquitetura moderna brasileira, piscina de borda infinita debruçada sobre paisagismo tropical exuberante, pé direito duplo com esquadrias piso-teto, espaço gourmet completo e acabamento refinado em mármore e madeira nobre.',
    imageUrls: [
      '/src/assets/images/hero_luxury_home_1796424338407.jpg',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'prop-2',
    code: 'SG-102',
    title: 'Cobertura Duplex Cinematográfica com Vista Panorâmica',
    type: 'Apartamento',
    status: 'Venda',
    price: 1980000,
    bedrooms: 4,
    bathrooms: 5,
    area: 320,
    location: 'Umarizal, Belém - PA',
    description:
      'Cobertura de altíssimo padrão com salão integrado à ampla varanda panorâmica, acabamentos em mármore calacata, iluminação arquitetônica indireta em LED, adega climatizada e suíte master com hidro e closet duplo.',
    imageUrls: [
      '/src/assets/images/luxury_penthouse_view_1796424353019.jpg',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'prop-3',
    code: 'SG-103',
    title: 'Sala Comercial Corporativa no Ed. Trade Center',
    type: 'Comercial',
    status: 'Aluguel',
    price: 4500,
    bedrooms: 0,
    bathrooms: 2,
    area: 65,
    location: 'Batista Campos, Belém - PA',
    description:
      'Sala executiva pronta para uso corporativo ou consultório, piso vinílico de alta resistência, projeto de iluminação LED embutida, copa privativa e banheiro reformado. Edifício inteligente com portaria 24h e catracas biométricas.',
    imageUrls: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'prop-4',
    code: 'SG-104',
    title: 'Residência Neoclássica Moderna em Condomínio Fechado',
    type: 'Casa',
    status: 'Venda',
    price: 1750000,
    bedrooms: 4,
    bathrooms: 5,
    area: 360,
    location: 'Parque Verde / Augusto Montenegro, Belém - PA',
    description:
      'Magnífica casa moderna com imponente fachada em vidro duplo, living com pé direito duplo e escadaria suspensa escultural, cozinha gourmet com bancada em ilha, piscina privativa e 4 amplas suítes.',
    imageUrls: [
      '/src/assets/images/modern_luxury_mansion_1796424370354.jpg',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: true,
  },
  {
    id: 'prop-5',
    code: 'SG-105',
    title: 'Apartamento Compacto Mobiliado para Locação',
    type: 'Apartamento',
    status: 'Aluguel',
    price: 2500,
    bedrooms: 1,
    bathrooms: 1,
    area: 42,
    location: 'Umarizal, Belém - PA',
    description:
      'Totalmente mobiliado com eletrodomésticos de linha branca, ar-condicionado inverter, cama queen size e smart TV. Prontinho para morar.',
    imageUrls: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: false,
  },
  {
    id: 'prop-6',
    code: 'SG-106',
    title: 'Terreno Comercial em Avenida Principal',
    type: 'Terreno',
    status: 'Venda',
    price: 1200000,
    bedrooms: 0,
    bathrooms: 0,
    area: 650,
    location: 'Rodovia Augusto Montenegro, Belém - PA',
    description:
      'Excelente terreno plano com 15 metros de frente para avenida de alto fluxo. Ideal para construção de galpões, concessionárias ou prédios comerciais.',
    imageUrls: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: false,
  },
];

export const initialServices: ServiceItem[] = [
  // Imobiliária
  {
    id: 'serv-1',
    category: 'imobiliaria',
    title: 'Compra e Venda de Imóveis',
    description:
      'Assessoria completa em negociações imobiliárias com segurança jurídica, vistoria e suporte documental até a entrega das chaves.',
    iconName: 'Home',
    features: ['Análise de mercado', 'Suporte em financiamento bancário', 'Segurança jurídica total'],
  },
  {
    id: 'serv-2',
    category: 'imobiliaria',
    title: 'Locação Segura e Administração',
    description:
      'Garantia de recebimento, seleção rigorosa de inquilinos, vistoria digital detalhada e gestão sem preocupações para proprietários.',
    iconName: 'Key',
    features: ['Análise de crédito avançada', 'Gestão de contratos', 'Vistorias em alta resolução'],
  },
  {
    id: 'serv-3',
    category: 'imobiliaria',
    title: 'Avaliação Patrimonial de Imóveis',
    description:
      'Laudo técnico de avaliação de mercado emitido por peritos avaliadores credenciados para fins judiciais, venda ou partilha.',
    iconName: 'FileText',
    features: ['Laudo PTAM oficial', 'Comparativos de mercado', 'Agilidade na emissão'],
  },
  // Contabilidade
  {
    id: 'serv-4',
    category: 'contabilidade',
    title: 'Abertura e Regularização de CNPJ',
    description:
      'Constituição ágil de empresas do MEI ao grande porte, escolha do regime tributário mais econômico e conformidade legal completa.',
    iconName: 'Building2',
    features: ['Planejamento societário e fiscal', 'Redução legal de impostos', 'Emissão de alvarás e registros'],
  },
  {
    id: 'serv-5',
    category: 'contabilidade',
    title: 'Contabilidade para Empresas (PJ)',
    description:
      'Emissão de notas fiscais de mercadoria ou serviço, guias de tributos, escrituração de livros fiscais, declarações e demonstrações contábeis.',
    iconName: 'Calculator',
    features: ['Emissão de NF e guias tributárias', 'Livros fiscais e declarações', 'Balanço, DRE e relatórios'],
  },
  {
    id: 'serv-6',
    category: 'contabilidade',
    title: 'Folha de Pagamento, DP e eSocial',
    description:
      'Processamento de folha de pagamento, contracheques, admissões, férias, 13º salário e cumprimento rigoroso das obrigações trabalhistas.',
    iconName: 'Users',
    features: ['eSocial sempre atualizado', 'Folha e contracheques precisos', 'Atendimento humanizado'],
  },
  {
    id: 'serv-7',
    category: 'contabilidade',
    title: 'Contabilidade para Pessoa Física',
    description:
      'Declaração e retificação de IRPF, INSS, herança e doação, ganho de capital, regularização de CPF, DARF de aluguéis e ITR rural.',
    iconName: 'FileText',
    features: ['IRPF, CPF e débitos Receita Federal', 'DARF de aluguel e ganho de capital', 'Herança, INSS, Livro Caixa e ITR'],
  },
  {
    id: 'serv-8',
    category: 'contabilidade',
    title: 'Plano Controle MEI',
    description:
      'Muito além do seu CNPJ: emissão mensal de DAS com lembretes, notas fiscais, DASN anual, consulta de débitos e IRPF do titular.',
    iconName: 'Calculator',
    features: ['50% OFF nos 3 primeiros meses (R$ 125)', 'DAS mensal, NF e Declaração Anual', 'Consultoria financeira e IRPF incluso'],
  },
];
