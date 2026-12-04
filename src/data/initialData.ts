import { Property, ServiceItem, SiteSettings } from '../types';

export const initialSettings: SiteSettings = {
  companyName: 'Silva e Gomes',
  tagline: 'Imobiliária e Contabilidade de Confiança',
  phones: ['(91) 98023-5816', '(91) 98143-4880'],
  email: 'contato@silvaegomesnegocios.com.br',
  address: 'Av. Almirante Wandenkolk, 1200 - Umarizal, Belém - PA',
  aboutText: 'A Silva e Gomes é referência em Belém por unir duas expertises fundamentais para o seu patrimônio e negócios: Soluções Imobiliárias completas com segurança jurídica e Assessoria Contábil de alta performance. Cuidamos do seu crescimento do início ao sucesso.',
  heroTitle: 'Seu Patrimônio e sua Empresa em Boas Mãos',
  heroSubtitle: 'Encontre o imóvel ideal com segurança e potencialize seu negócio com nossa contabilidade consultiva.',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_19.23.01_d9df0e82.jpeg',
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
    description: 'Espetacular residência com arquitetura moderna brasileira, piscina de borda infinita debruçada sobre paisagismo tropical exuberante, pé direito duplo com esquadrias piso-teto, espaço gourmet completo e acabamento refinado em mármore e madeira nobre.',
    imageUrls: [
      '/src/assets/images/hero_luxury_home_1796424338407.jpg',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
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
    description: 'Cobertura de altíssimo padrão com salão integrado à ampla varanda panorâmica, acabamentos em mármore calacata, iluminação arquitetônica indireta em LED, adega climatizada e suíte master com hidro e closet duplo.',
    imageUrls: [
      '/src/assets/images/luxury_penthouse_view_1796424353019.jpg',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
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
    description: 'Sala executiva pronta para uso corporativo ou consultório, piso vinílico de alta resistência, projeto de iluminação LED embutida, copa privativa e banheiro reformado. Edifício inteligente com portaria 24h e catracas biométricas.',
    imageUrls: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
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
    description: 'Magnífica casa moderna com imponente fachada em vidro duplo, living com pé direito duplo e escadaria suspensa escultural, cozinha gourmet com bancada em ilha, piscina privativa e 4 amplas suítes.',
    imageUrls: [
      '/src/assets/images/modern_luxury_mansion_1796424370354.jpg',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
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
    description: 'Totalmente mobiliado com eletrodomésticos de linha branca, ar-condicionado inverter, cama queen size e smart TV. Prontinho para morar.',
    imageUrls: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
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
    description: 'Excelente terreno plano com 15 metros de frente para avenida de alto fluxo. Ideal para construção de galpões, concessionárias ou prédios comerciais.',
    imageUrls: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
  }
];

export const initialServices: ServiceItem[] = [
  // Imobiliária
  {
    id: 'serv-1',
    category: 'imobiliaria',
    title: 'Compra e Venda de Imóveis',
    description: 'Assessoria completa em negociações imobiliárias com segurança jurídica, vistoria e suporte documental até a entrega das chaves.',
    iconName: 'Home',
    features: ['Análise de mercado', 'Suporte em financiamento bancário', 'Segurança jurídica total']
  },
  {
    id: 'serv-2',
    category: 'imobiliaria',
    title: 'Locação Segura e Administração',
    description: 'Garantia de recebimento, seleção rigorosa de inquilinos, vistoria digital detalhada e gestão sem preocupações para proprietários.',
    iconName: 'Key',
    features: ['Análise de crédito avançada', 'Gestão de contratos', 'Vistorias em alta resolução']
  },
  {
    id: 'serv-3',
    category: 'imobiliaria',
    title: 'Avaliação Patrimonial de Imóveis',
    description: 'Laudo técnico de avaliação de mercado emitido por peritos avaliadores credenciados para fins judiciais, venda ou partilha.',
    iconName: 'FileText',
    features: ['Laudo PTAM oficial', 'Comparativos de mercado', 'Agilidade na emissão']
  },
  // Contabilidade
  {
    id: 'serv-4',
    category: 'contabilidade',
    title: 'Abertura e Regularização de Empresas',
    description: 'Constituição ágil de CNPJ, escolha do melhor regime tributário (Simples Nacional, Lucro Presumido) e alvarás.',
    iconName: 'Building2',
    features: ['Planejamento societário', 'Redução legal de impostos', 'Registro rápido']
  },
  {
    id: 'serv-5',
    category: 'contabilidade',
    title: 'Contabilidade Consultiva e Fiscal',
    description: 'Escrituração contábil e fiscal completa, apuração de tributos e balanços gerenciais para tomada de decisões.',
    iconName: 'Calculator',
    features: ['Balanço e DRE', 'Apuração de tributos', 'Assessoria contínua']
  },
  {
    id: 'serv-6',
    category: 'contabilidade',
    title: 'Folha de Pagamento e DP',
    description: 'Gestão completa de colaboradores, emissão de holerites, férias, 13º salário e cumprimento de todas as obrigações trabalhistas (eSocial).',
    iconName: 'Users',
    features: ['eSocial atualizado', 'Cálculos trabalhistas precisos', 'Atendimento humanizado']
  }
];
