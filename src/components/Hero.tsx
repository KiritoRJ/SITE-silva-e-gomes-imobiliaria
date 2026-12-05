import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bath,
  Bed,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MapPin,
  Maximize,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  area: SiteArea;
  onBackToSelector: () => void;
  onSwitchArea: (area: SiteArea) => void;
  onSearchFilter?: (type: string, status: string) => void;
}

interface HeroSlide {
  id: string;
  title: string;
  type: string;
  status: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: number;
  image: string;
  tag: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'Mansão dos Lagos com Piscina de Borda Infinita',
    type: 'Casa em Condomínio',
    status: 'Venda',
    price: 'R$ 2.850.000',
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
    type: 'Apartamento Duplex',
    status: 'Venda',
    price: 'R$ 1.980.000',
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
    type: 'Casa de Luxo',
    status: 'Venda',
    price: 'R$ 1.750.000',
    location: 'Parque Verde, Belém - PA',
    beds: 4,
    baths: 5,
    area: 360,
    image: '/src/assets/images/modern_luxury_mansion_1796424370354.jpg',
    tag: 'Design Moderno',
  },
];

interface AccountingSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
  whatsappMsg: string;
}

const accountingSlides: AccountingSlide[] = [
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
    whatsappMsg: 'Olá! Gostaria de abrir ou regularizar um CNPJ com a equipe contábil da Silva e Gomes.',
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
    whatsappMsg: 'Olá! Preciso de atendimento contábil para Empresa (PJ) ou Pessoa Física (IRPF/CPF/DARF).',
  },
];

interface PromoSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMsg: string;
  subnote: string;
}

const imobiliariaPromoSlides: PromoSlide[] = [
  {
    id: 'imob-promo-1',
    badge: 'Imobiliária Premium • CRECI',
    title: 'Compre, Venda ou Alugue seu Imóvel com Total Segurança Jurídica',
    description:
      'Corretores credenciados em Belém para avaliar seu imóvel, filtrar compradores qualificados e conduzir a documentação até a entrega das chaves.',
    ctaLabel: 'Falar com Corretor Agora',
    whatsappMsg: 'Olá! Estou na área Imobiliária da Silva e Gomes e gostaria de atendimento para compra, venda ou locação.',
    subnote: 'Resposta rápida em até 5 minutos',
  },
  {
    id: 'imob-promo-2',
    badge: 'Avaliação & Financiamento',
    title: 'Simulação Bancária e Avaliação Mercadológica Gratuita em Belém',
    description:
      'Acompanhe a aprovação do financiamento nos principais bancos, conferência de certidões e contratos blindados sem surpresas.',
    ctaLabel: 'Avaliar ou Financiar Imóvel',
    whatsappMsg: 'Olá! Gostaria de solicitar uma avaliação de imóvel ou simulação de financiamento bancário.',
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
];

const contabilidadePromoSlides: PromoSlide[] = [
  {
    id: 'cont-promo-1',
    badge: 'Contabilidade Estratégica • CRC',
    title: 'Reduza Impostos Legalmente e Regularize sua Empresa Sem Complicações',
    description:
      'Abertura de CNPJ, migração de MEI para ME, emissão de notas fiscais e relatórios semanais/mensais para você pagar apenas o necessário.',
    ctaLabel: 'Falar com Contador Agora',
    whatsappMsg: 'Olá! Estou na área de Contabilidade da Silva e Gomes e gostaria de atendimento para minha empresa.',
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
    whatsappMsg: 'Olá! Preciso de consultoria contábil para Pessoa Física (IRPF, CPF, DARF ou ITR).',
    subnote: 'Sigilo absoluto e atendimento direto no WhatsApp',
  },
];

export default function Hero({ settings, area, onBackToSelector, onSwitchArea }: HeroProps) {
  const isImobiliaria = area === 'imobiliaria';
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentAccSlide, setCurrentAccSlide] = useState(0);
  const [currentPromo, setCurrentPromo] = useState(0);

  const promoSlides = isImobiliaria ? imobiliariaPromoSlides : contabilidadePromoSlides;

  // Reset slide index when switching area
  useEffect(() => {
    setCurrentSlide(0);
    setCurrentAccSlide(0);
    setCurrentPromo(0);
  }, [area]);

  // Auto rotate property slides when in Imobiliária
  useEffect(() => {
    if (!isImobiliaria) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isImobiliaria]);

  // Auto rotate accounting slides when in Contabilidade
  useEffect(() => {
    if (isImobiliaria) return;
    const timer = setInterval(() => {
      setCurrentAccSlide(prev => (prev + 1) % accountingSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isImobiliaria]);

  // Auto rotate promotional slides
  useEffect(() => {
    const promoTimer = setInterval(() => {
      setCurrentPromo(prev => (prev + 1) % promoSlides.length);
    }, 5000);
    return () => clearInterval(promoTimer);
  }, [promoSlides.length]);

  const handleWhatsApp = (customMessage?: string) => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const msg =
      customMessage ||
      `Olá! Estive navegando pela área de ${isImobiliaria ? 'Imobiliária' : 'Contabilidade'} da Silva e Gomes e gostaria de atendimento.`;
    window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const activeSlide = heroSlides[currentSlide];
  const activeAccSlide = accountingSlides[currentAccSlide];
  const activePromo = promoSlides[currentPromo];

  return (
    <div id="inicio" className="relative bg-gradient-to-b from-[#fafbf9] via-[#ffffff] to-[#f3f7f4] text-slate-800 overflow-hidden border-b border-emerald-950/5">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-1" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 pb-12 lg:pb-16">
        {/* TOP AREA BAR: Clear Return + Switch Option */}
        <div className="mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToSelector}
            className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#0d3d34] border border-emerald-900/20 px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Voltar para escolha de área</span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchArea(isImobiliaria ? 'contabilidade' : 'imobiliaria')}
            className="inline-flex items-center gap-2 bg-[#0d3d34]/5 hover:bg-[#0d3d34] text-[#0d3d34] hover:text-amber-300 border border-[#0d3d34]/15 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[40px]"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" />
            <span>{isImobiliaria ? 'Ir para Contabilidade' : 'Ir para Imobiliária'}</span>
          </button>
        </div>

        {/* ============================================================ */}
        {/* HERO SHOWCASE: SEPARATED BY AREA                             */}
        {/* ============================================================ */}
        {isImobiliaria ? (
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/10 bg-[#0d3d34] md:bg-slate-900 group">
            {/* Image Container */}
            <div className="relative h-[220px] sm:h-[300px] md:h-auto md:aspect-[21/9] lg:aspect-[24/10] md:max-h-[540px] overflow-hidden bg-slate-900">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-black/25 md:from-slate-950/85 md:via-slate-950/30" />
              <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-3 sm:top-5 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="bg-[#0d3d34]/90 backdrop-blur-md text-amber-300 border border-amber-400/30 font-bold text-[10px] sm:text-xs uppercase px-2.5 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    {activeSlide.tag}
                  </span>
                  <span className="hidden sm:inline-flex bg-white/90 backdrop-blur-md text-[#0d3d34] font-bold text-[10px] sm:text-xs uppercase px-2.5 py-1 rounded-full shadow-sm">
                    {activeSlide.status}
                  </span>
                </div>

                <div className="bg-black/60 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs px-2.5 py-0.5 sm:py-1 rounded-full border border-white/20">
                  0{currentSlide + 1} / 0{heroSlides.length}
                </div>
              </div>

              {/* Desktop Overlay Info */}
              <div className="hidden md:flex absolute bottom-6 left-6 right-6 items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl text-white">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{activeSlide.location}</span>
                  </div>
                  <h1 className="font-['Playfair_Display'] text-2xl lg:text-3xl font-bold leading-tight drop-shadow-md">
                    {activeSlide.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 pt-0.5 text-xs text-slate-200">
                    <span className="flex items-center gap-1 font-medium">
                      <Bed className="w-3.5 h-3.5 text-emerald-400" /> {activeSlide.beds} Quartos
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Bath className="w-3.5 h-3.5 text-emerald-400" /> {activeSlide.baths} Banheiros
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Maximize className="w-3.5 h-3.5 text-emerald-400" /> {activeSlide.area} m²
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-amber-300/40 text-slate-900 shadow-lg">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block leading-tight">Valor Especial</span>
                    <span className="text-base font-extrabold text-[#0d3d34]">{activeSlide.price}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleWhatsApp(
                        `Olá! Vi o imóvel ${activeSlide.title} no destaque do site e gostaria de agendar uma visita.`
                      )
                    }
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
                  >
                    Tenho Interesse <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={() => setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length)}
                aria-label="Slide Anterior"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/75 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentSlide(prev => (prev + 1) % heroSlides.length)}
                aria-label="Próximo Slide"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/75 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Info Strip */}
            <div className="md:hidden bg-[#0d3d34] text-white p-4 space-y-2.5">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="truncate">{activeSlide.location}</span>
                </div>
                <h1 className="font-['Playfair_Display'] text-base font-bold leading-snug text-white">
                  {activeSlide.title}
                </h1>
              </div>

              <div className="flex items-center gap-3.5 text-[11px] text-emerald-100/90">
                <span className="flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-amber-400" /> {activeSlide.beds} Qts
                </span>
                <span className="flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-amber-400" /> {activeSlide.baths} Banh
                </span>
                <span className="flex items-center gap-1">
                  <Maximize className="w-3.5 h-3.5 text-amber-400" /> {activeSlide.area} m²
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15">
                <div className="bg-white/95 px-2.5 py-1 rounded-xl text-slate-900 shadow-xs">
                  <span className="text-[9px] uppercase font-bold text-slate-500 block leading-none">Valor</span>
                  <span className="text-sm font-extrabold text-[#0d3d34]">{activeSlide.price}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleWhatsApp(
                      `Olá! Vi o imóvel ${activeSlide.title} no destaque do site e gostaria de agendar uma visita.`
                    )
                  }
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  Tenho Interesse <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* CONTABILIDADE EXCLUSIVE HERO BANNER */
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-amber-400/25 bg-gradient-to-br from-[#082822] via-[#0d3d34] to-[#134e44] text-white p-6 sm:p-10 lg:p-12">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/12 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-400/12 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/35 text-amber-300 px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider">
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  {activeAccSlide.tag}
                </div>

                <h1 className="font-['Playfair_Display'] text-2xl sm:text-4xl lg:text-[40px] font-bold leading-[1.15] text-white">
                  {activeAccSlide.title}
                </h1>

                <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                  {activeAccSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleWhatsApp(activeAccSlide.whatsappMsg)}
                    className="bg-amber-500 hover:bg-amber-400 text-[#0d3d34] font-extrabold px-5 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Falar com Contador
                  </button>
                  <a
                    href="#servicos-contabeis"
                    className="bg-white/10 hover:bg-white/18 border border-white/20 text-white px-5 py-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
                  >
                    Ver Soluções Contábeis
                    <ArrowRight className="w-4 h-4 text-amber-300" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-amber-300 font-bold block">
                      {activeAccSlide.metricLabel}
                    </span>
                    <span className="text-lg font-extrabold text-white">{activeAccSlide.metricValue}</span>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-amber-300" />
                  </div>
                </div>

                <ul className="space-y-3">
                  {activeAccSlide.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {accountingSlides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setCurrentAccSlide(idx)}
                        aria-label={`Destaque Contábil ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          currentAccSlide === idx ? 'w-6 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-[11px] font-mono text-emerald-200/80">
                      0{currentAccSlide + 1} / 0{accountingSlides.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCurrentAccSlide(prev => (prev - 1 + accountingSlides.length) % accountingSlides.length)}
                      aria-label="Slide Anterior"
                      className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentAccSlide(prev => (prev + 1) % accountingSlides.length)}
                      aria-label="Próximo Slide"
                      className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* AREA-SPECIFIC CONVERSION HUB                                 */}
        {/* ============================================================ */}
        <div className="mt-8 space-y-6">
          {/* Promo Slider */}
          <div className="bg-gradient-to-r from-[#0d3d34] via-[#114b3f] to-[#0d3d34] text-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-amber-400/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  {activePromo.badge}
                </div>
                <h2 className="font-['Playfair_Display'] text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-snug">
                  {activePromo.title}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">{activePromo.description}</p>
              </div>

              <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleWhatsApp(activePromo.whatsappMsg)}
                  className="bg-amber-500 hover:bg-amber-400 text-[#0d3d34] font-extrabold px-5 py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#0d3d34] group-hover:scale-110 transition-transform" />
                  {activePromo.ctaLabel}
                </button>
                <div className="text-center text-[11px] text-amber-200/80 font-medium">{activePromo.subnote}</div>
              </div>
            </div>

            <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {promoSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentPromo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentPromo === idx ? 'w-6 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
                <span className="ml-2 text-[11px] font-mono text-emerald-200/80">
                  0{currentPromo + 1} / 0{promoSlides.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPromo(prev => (prev - 1 + promoSlides.length) % promoSlides.length)}
                  aria-label="Slide Anterior"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPromo(prev => (prev + 1) % promoSlides.length)}
                  aria-label="Próximo Slide"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Focused Area Highlights (Single-area Bento) */}
          {isImobiliaria ? (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 relative overflow-hidden bg-gradient-to-br from-[#0d3d34] via-[#114b3f] to-[#082b24] p-6 sm:p-8 rounded-3xl border border-amber-400/25 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/10 border border-white/15 text-amber-300 rounded-2xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-amber-300" />
                    </div>
                    <span className="bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-bold px-3 py-1 rounded-lg uppercase tracking-wider">
                      CRECI Especialistas
                    </span>
                  </div>

                  <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white mb-2.5">
                    Soluções Imobiliárias Completas
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/85 mb-5 leading-relaxed">
                    Avaliação técnica, suporte documental, compra, venda e locação com rigor jurídico para você investir sem riscos.
                  </p>

                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Avaliação Patrimonial Gratuita</strong> para proprietários que desejam vender ou alugar
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Simulação & Aprovação de Financiamento</strong> nos principais bancos
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Vistoria Digital e Contratos Blindados</strong> para locadores e inquilinos
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => handleWhatsApp('Olá! Gostaria de atendimento com o setor imobiliário da Silva e Gomes.')}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-[#0d3d34] py-3 px-4 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <span>Solicitar Atendimento</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#imoveis"
                    className="flex-1 bg-white/10 hover:bg-white/15 border border-white/20 text-white py-3 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    Ver Catálogo ↓
                  </a>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-emerald-950/10 shadow-sm flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                    Proprietários & Compradores
                  </span>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#0d3d34]">
                    Quer anunciar ou buscar um imóvel específico?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Conte nossa equipe exatamente o perfil de imóvel que você procura em Belém ou envie os dados do seu imóvel para avaliação.
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2 bg-emerald-50/80 border border-emerald-900/10 rounded-xl p-3">
                    <FileCheck2 className="w-4 h-4 text-[#0d3d34] shrink-0" />
                    <span>Análise de certidões e matrícula antes do sinal</span>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50/80 border border-emerald-900/10 rounded-xl p-3">
                    <ShieldCheck className="w-4 h-4 text-[#0d3d34] shrink-0" />
                    <span>Acompanhamento de escritura, ITBI e cartório</span>
                  </div>
                </div>

                <a
                  href="#servicos-imobiliarios"
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Conhecer Serviços Imobiliários →
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 relative overflow-hidden bg-gradient-to-br from-[#0d3d34] via-[#114b3f] to-[#082b24] p-6 sm:p-8 rounded-3xl border border-amber-400/25 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/10 border border-white/15 text-amber-300 rounded-2xl flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-amber-300" />
                    </div>
                    <span className="bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-bold px-3 py-1 rounded-lg uppercase tracking-wider">
                      CRC Especialistas
                    </span>
                  </div>

                  <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white mb-2.5">
                    Contabilidade & Inteligência Fiscal
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/85 mb-5 leading-relaxed">
                    Reduza legalmente seus impostos, abra sua empresa sem complicações e tenha gestão contábil consultiva de alta performance.
                  </p>

                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Abertura Rápida de CNPJ</strong> com enquadramento no melhor regime fiscal
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Planejamento Tributário</strong> que gera economia real todos os meses
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Folha de Pagamento & eSocial</strong> sem erros nem riscos trabalhistas
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => handleWhatsApp('Olá! Gostaria de falar com um contador especialista da Silva e Gomes.')}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-[#0d3d34] py-3 px-4 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <span>Solicitar Diagnóstico</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#servicos-contabeis"
                    className="flex-1 bg-white/10 hover:bg-white/15 border border-white/20 text-white py-3 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    Ver Serviços ↓
                  </a>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-emerald-950/10 shadow-sm flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                    Regimes & Especialidades
                  </span>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#0d3d34]">
                    Troque de contador ou regularize seu CNPJ hoje
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Fazemos toda a transição contábil da sua empresa sem burocracia, com atendimento humano e direto pelo WhatsApp.
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700 font-medium">
                  <div className="flex items-center gap-2 bg-amber-50/70 border border-amber-200/70 rounded-xl p-3">
                    <TrendingDown className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Simples Nacional, Lucro Presumido e Lucro Real</span>
                  </div>
                  <div className="flex items-center gap-2 bg-amber-50/70 border border-amber-200/70 rounded-xl p-3">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Certidões negativas, regularização de MEI e IRPF</span>
                  </div>
                </div>

                <a
                  href="#contato"
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Falar com a Equipe Contábil →
                </a>
              </div>
            </div>
          )}

          {/* Quick Trust Bar */}
          <div className="bg-gradient-to-r from-[#0d3d34] via-[#114b3f] to-[#0d3d34] p-4 rounded-2xl border border-amber-400/25 flex flex-wrap items-center justify-around gap-4 text-xs font-bold text-emerald-50 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">★</span>
              <span>
                {isImobiliaria ? 'Corretores Credenciados CRECI' : 'Contadores Registrados no CRC'}
              </span>
            </div>
            <div className="hidden sm:inline text-white/25">•</div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">✓</span>
              <span>Atendimento em Belém e Região Metropolitana</span>
            </div>
            <div className="hidden sm:inline text-white/25">•</div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">✆</span>
              <span>WhatsApps Oficiais: {settings.phones[0]} / {settings.phones[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
