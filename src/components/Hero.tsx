import { useState, useEffect } from 'react';
import { 
  Building2, Calculator, ArrowRight, ShieldCheck, ChevronLeft, ChevronRight, 
  Sparkles, MapPin, Bed, Bath, Maximize, PhoneCall, CheckCircle2 
} from 'lucide-react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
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
    tag: 'Destaque Exclusivo'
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
    tag: 'Vista Baía de Guajará'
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
    tag: 'Design Moderno'
  }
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

const promoSlides: PromoSlide[] = [
  {
    id: 'promo-1',
    badge: 'Atendimento Imediato em Belém',
    title: 'Precisa Vender, Comprar ou Alugar um Imóvel? Ou Abrir e Regularizar seu CNPJ?',
    description: 'A Silva & Gomes une corretores credenciados e contadores consultivos para você economizar tempo, pagar o menor imposto e ter 100% de blindagem jurídica.',
    ctaLabel: 'Falar Agora no WhatsApp',
    whatsappMsg: 'Olá! Vi o site da Silva e Gomes e gostaria de uma consultoria personalizada para o meu caso.',
    subnote: 'Resposta rápida em até 5 minutos'
  },
  {
    id: 'promo-2',
    badge: 'Contabilidade Estratégica • CRC',
    title: 'Reduza Impostos Legalmente e Regularize sua Empresa sem Burocracia',
    description: 'Abertura rápida de CNPJ, enquadramento no Simples Nacional ou Lucro Presumido, folha de pagamento (eSocial) e balanços gerenciais para seu negócio crescer.',
    ctaLabel: 'Falar com Contador',
    whatsappMsg: 'Olá! Gostaria de saber mais sobre abertura de empresa ou planejamento tributário com a Silva e Gomes.',
    subnote: 'Diagnóstico tributário inicial sem compromisso'
  },
  {
    id: 'promo-3',
    badge: 'Imobiliária Premium • CRECI',
    title: 'Venda ou Alugue seu Imóvel com Avaliação Técnica e Contratos Blindados',
    description: 'Análise rigorosa de crédito para locação, vistoria digital, divulgação profissional e assessoria completa para aprovação de financiamento bancário.',
    ctaLabel: 'Avaliar ou Anunciar Imóvel',
    whatsappMsg: 'Olá! Tenho um imóvel e gostaria de conversar sobre avaliação, venda ou administração de locação.',
    subnote: 'Avaliação mercadológica gratuita em Belém'
  },
  {
    id: 'promo-4',
    badge: 'Segurança Patrimonial Completa',
    title: 'Regularização de Imóveis, Ganho de Capital e Assessoria Documental',
    description: 'Resolva pendências de escritura, ITBI, inventário, imposto de renda imobiliário e certidões com uma equipe integrada de corretores e contadores.',
    ctaLabel: 'Solicitar Atendimento',
    whatsappMsg: 'Olá! Preciso de ajuda com regularização documental ou tributação imobiliária.',
    subnote: 'Atendimento presencial e digital em toda a região'
  }
];

export default function Hero({ settings }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPromo, setCurrentPromo] = useState(0);

  // Auto rotate slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Auto rotate promotional service slides every 5 seconds
  useEffect(() => {
    const promoTimer = setInterval(() => {
      setCurrentPromo(prev => (prev + 1) % promoSlides.length);
    }, 5000);
    return () => clearInterval(promoTimer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  };

  const handlePrevPromo = () => {
    setCurrentPromo(prev => (prev - 1 + promoSlides.length) % promoSlides.length);
  };

  const handleNextPromo = () => {
    setCurrentPromo(prev => (prev + 1) % promoSlides.length);
  };

  const handleWhatsApp = (customMessage?: string) => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const msg = customMessage || 'Olá! Estive navegando pelo site da Silva e Gomes e gostaria de falar com um consultor.';
    window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const activeSlide = heroSlides[currentSlide];
  const activePromo = promoSlides[currentPromo];

  return (
    <div id="inicio" className="relative bg-gradient-to-b from-[#fafbf9] via-[#ffffff] to-[#f3f7f4] text-slate-800 overflow-hidden border-b border-emerald-950/5">
      {/* Subtle luxury ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-1" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-14 lg:pt-8 lg:pb-16">
        
        {/* SPECTACULAR HERO SHOWCASE BANNER */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/10 bg-[#0d3d34] md:bg-slate-900 group">
          {/* Image Container */}
          <div className="relative h-[220px] sm:h-[300px] md:h-auto md:aspect-[21/9] lg:aspect-[24/10] md:max-h-[540px] overflow-hidden bg-slate-900">
            {/* Main Slide Image */}
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            />

            {/* Luminous Gradient Overlays */}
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

            {/* Desktop Overlay Info (Hidden on mobile so image stays clean and unobstructed) */}
            <div className="hidden md:flex absolute bottom-6 left-6 right-6 items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl text-white">
                <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{activeSlide.location}</span>
                </div>
                <h2 className="font-['Playfair_Display'] text-xl lg:text-2xl font-bold leading-tight drop-shadow-md">
                  {activeSlide.title}
                </h2>
                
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
                  onClick={() => handleWhatsApp(`Olá! Vi o imóvel ${activeSlide.title} no destaque do site e gostaria de agendar uma visita.`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
                >
                  Tenho Interesse <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Compact Navigation Arrows */}
            <button
              onClick={handlePrev}
              aria-label="Slide Anterior"
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/75 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Próximo Slide"
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/75 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Info Strip (Below the photo, clean & non-overlapping) */}
          <div className="md:hidden bg-[#0d3d34] text-white p-4 space-y-2.5">
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium">
                <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="truncate">{activeSlide.location}</span>
              </div>
              <h2 className="font-['Playfair_Display'] text-base font-bold leading-snug text-white">
                {activeSlide.title}
              </h2>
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
                onClick={() => handleWhatsApp(`Olá! Vi o imóvel ${activeSlide.title} no destaque do site e gostaria de agendar uma visita.`)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                Tenho Interesse <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* EYE-CATCHING CLIENT CONVERSION HUB (REPLACING SEARCH BOX)   */}
        {/* ============================================================ */}
        <div className="mt-8 space-y-6">
          {/* Header Promo Slider */}
          <div className="bg-gradient-to-r from-[#0d3d34] via-[#114b3f] to-[#0d3d34] text-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-amber-400/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  {activePromo.badge}
                </div>
                <h3 className="font-['Playfair_Display'] text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-snug">
                  {activePromo.title}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {activePromo.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => handleWhatsApp(activePromo.whatsappMsg)}
                  className="bg-amber-500 hover:bg-amber-400 text-[#0d3d34] font-extrabold px-5 py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#0d3d34] group-hover:scale-110 transition-transform" />
                  {activePromo.ctaLabel}
                </button>
                <div className="text-center text-[11px] text-amber-200/80 font-medium">
                  {activePromo.subnote}
                </div>
              </div>
            </div>

            {/* Slide Controls & Indicators */}
            <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {promoSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentPromo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentPromo === idx
                        ? 'w-6 bg-amber-400'
                        : 'w-2 bg-white/30 hover:bg-white/60'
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
                  onClick={handlePrevPromo}
                  aria-label="Slide Anterior de Serviços"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPromo}
                  aria-label="Próximo Slide de Serviços"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dual Action Cards: Imobiliária vs Contabilidade */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Soluções Imobiliárias */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0d3d34] via-[#114b3f] to-[#082b24] p-6 sm:p-8 rounded-3xl border border-amber-400/25 hover:border-amber-400/55 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/15 transition-colors" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    <Building2 className="w-6 h-6 text-amber-300" />
                  </div>
                  <span className="bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    CRECI Especialistas
                  </span>
                </div>

                <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2.5">
                  Soluções Imobiliárias Completas
                </h4>
                <p className="text-xs sm:text-sm text-emerald-100/85 mb-5 leading-relaxed">
                  Avaliação técnica, suporte documental, compra, venda e locação com rigor jurídico para você não correr riscos.
                </p>

                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Avaliação Patrimonial Gratuita</strong> para proprietários que desejam vender</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Simulação & Aprovação de Financiamento</strong> nos principais bancos</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Vistoria Digital e Contratos Blindados</strong> para locadores e inquilinos</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 space-y-2 pt-4 border-t border-white/15">
                <button
                  onClick={() => handleWhatsApp('Olá! Gostaria de atendimento com o setor imobiliário da Silva e Gomes.')}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-[#0d3d34] py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg group/btn cursor-pointer"
                >
                  <span>Solicitar Atendimento Imobiliário</span>
                  <ArrowRight className="w-4 h-4 text-[#0d3d34] group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#imoveis"
                  className="w-full block text-center py-2 text-xs font-semibold text-emerald-200/90 hover:text-amber-300 transition-colors"
                >
                  Ver Catálogo de Imóveis à Venda e Aluguel ↓
                </a>
              </div>
            </div>

            {/* Card 2: Soluções Contábeis */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0d3d34] via-[#114b3f] to-[#082b24] p-6 sm:p-8 rounded-3xl border border-amber-400/25 hover:border-amber-400/55 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/15 transition-colors" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    <Calculator className="w-6 h-6 text-amber-300" />
                  </div>
                  <span className="bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    CRC Especialistas
                  </span>
                </div>

                <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2.5">
                  Contabilidade & Inteligência Fiscal
                </h4>
                <p className="text-xs sm:text-sm text-emerald-100/85 mb-5 leading-relaxed">
                  Reduza legalmente seus impostos, abra sua empresa sem complicações e tenha gestão contábil de alta performance.
                </p>

                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Abertura Rápida de CNPJ</strong> com enquadramento no melhor regime fiscal</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Planejamento Tributário</strong> que gera economia real todo mês</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-medium text-emerald-50/95">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Folha de Pagamento & eSocial</strong> sem erros nem riscos trabalhistas</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 space-y-2 pt-4 border-t border-white/15">
                <button
                  onClick={() => handleWhatsApp('Olá! Gostaria de falar com um contador especialista da Silva e Gomes para minha empresa.')}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-[#0d3d34] py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg group/btn cursor-pointer"
                >
                  <span>Solicitar Diagnóstico Contábil</span>
                  <ArrowRight className="w-4 h-4 text-[#0d3d34] group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#servicos-contabeis"
                  className="w-full block text-center py-2 text-xs font-semibold text-emerald-200/90 hover:text-amber-300 transition-colors"
                >
                  Conhecer Todos os Serviços Contábeis ↓
                </a>
              </div>
            </div>

          </div>

          {/* Quick Trust Bar */}
          <div className="bg-gradient-to-r from-[#0d3d34] via-[#114b3f] to-[#0d3d34] p-4 rounded-2xl border border-amber-400/25 flex flex-wrap items-center justify-around gap-4 text-xs font-bold text-emerald-50 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">★</span>
              <span>100% de Conformidade Jurídica & Fiscal</span>
            </div>
            <div className="hidden sm:inline text-white/25">•</div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">✓</span>
              <span>Atendimento em Belém e Região Metropolitana</span>
            </div>
            <div className="hidden sm:inline text-white/25">•</div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-base">✆</span>
              <span>WhatsApps Oficiais: (91) 98023-5816 / (91) 98143-4880</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
