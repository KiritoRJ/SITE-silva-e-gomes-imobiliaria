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

export default function Hero({ settings }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto rotate slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  };

  const handleWhatsApp = (customMessage?: string) => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const msg = customMessage || 'Olá! Estive navegando pelo site da Silva e Gomes e gostaria de falar com um consultor.';
    window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <div id="inicio" className="relative bg-gradient-to-b from-[#fafbf9] via-[#ffffff] to-[#f3f7f4] text-slate-800 overflow-hidden border-b border-emerald-950/5">
      {/* Subtle luxury ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-1" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-14 lg:pt-8 lg:pb-16">
        
        {/* SPECTACULAR HERO SHOWCASE BANNER */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/10 bg-slate-900 group aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/10] max-h-[580px]">
          {/* Main Slide Image */}
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />

          {/* Luminous Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="bg-[#0d3d34]/90 backdrop-blur-md text-amber-300 border border-amber-400/30 font-bold text-xs uppercase px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {activeSlide.tag}
              </span>
              <span className="hidden sm:inline-flex bg-white/90 backdrop-blur-md text-[#0d3d34] font-bold text-xs uppercase px-3 py-1.5 rounded-full shadow-sm">
                {activeSlide.status}
              </span>
            </div>

            <div className="bg-black/60 backdrop-blur-md text-white font-mono text-xs px-3 py-1 rounded-full border border-white/20">
              0{currentSlide + 1} / 0{heroSlides.length}
            </div>
          </div>

          {/* Bottom Info Overlay */}
          <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl text-white">
              <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{activeSlide.location}</span>
              </div>
              <h2 className="font-['Playfair_Display'] text-xl sm:text-2xl lg:text-3xl font-bold leading-tight drop-shadow-md">
                {activeSlide.title}
              </h2>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-1 text-xs sm:text-sm text-slate-200">
                <span className="flex items-center gap-1.5 font-medium">
                  <Bed className="w-4 h-4 text-emerald-400" /> {activeSlide.beds} Quartos
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Bath className="w-4 h-4 text-emerald-400" /> {activeSlide.baths} Banheiros
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Maximize className="w-4 h-4 text-emerald-400" /> {activeSlide.area} m²
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-amber-300/40 text-slate-900 shadow-xl">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Valor Especial</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#0d3d34]">{activeSlide.price}</span>
              </div>

              <button
                onClick={() => handleWhatsApp(`Olá! Vi o imóvel ${activeSlide.title} no destaque do site e gostaria de agendar uma visita.`)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2"
              >
                Tenho Interesse <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Slide Anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Próximo Slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center backdrop-blur-md transition-all shadow-md hover:scale-110"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* ============================================================ */}
        {/* EYE-CATCHING CLIENT CONVERSION HUB (REPLACING SEARCH BOX)   */}
        {/* ============================================================ */}
        <div className="mt-8 space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#0d3d34] via-[#114b3f] to-[#0d3d34] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-400/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Atendimento Imediato em Belém
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Precisa Vender, Comprar ou Alugar um Imóvel? Ou Abrir e Regularizar seu CNPJ?
                </h3>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  A Silva & Gomes é a única em Belém que une corretores credenciados e contadores consultivos para você economizar tempo, pagar o menor imposto e ter 100% de blindagem jurídica.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => handleWhatsApp('Olá! Vi o site da Silva e Gomes e gostaria de uma consultoria personalizada para o meu caso.')}
                  className="bg-amber-500 hover:bg-amber-400 text-[#0d3d34] font-extrabold px-6 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#0d3d34] group-hover:scale-110 transition-transform" />
                  Falar Agora no WhatsApp
                </button>
                <div className="text-center text-[11px] text-amber-200/80 font-medium">
                  Resposta rápida em até 5 minutos
                </div>
              </div>
            </div>
          </div>

          {/* Dual Action Cards: Imobiliária vs Contabilidade */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Soluções Imobiliárias */}
            <div className="bg-white hover:bg-[#fbfcfb] p-6 sm:p-8 rounded-3xl border-2 border-emerald-950/10 hover:border-emerald-700/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-emerald-100/80 text-[#0d3d34] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Building2 className="w-6 h-6 text-[#0d3d34]" />
                  </div>
                  <span className="bg-emerald-50 text-[#0d3d34] border border-emerald-200/80 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    CRECI Especialistas
                  </span>
                </div>

                <h4 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 group-hover:text-[#0d3d34] transition-colors mb-2">
                  Soluções Imobiliárias Completas
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                  Avaliação técnica, suporte documental, compra, venda e locação com rigor jurídico para você não correr riscos.
                </p>

                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Avaliação Patrimonial Gratuita</strong> para proprietários que desejam vender</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Simulação & Aprovação de Financiamento</strong> nos principais bancos</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Vistoria Digital e Contratos Blindados</strong> para locadores e inquilinos</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleWhatsApp('Olá! Gostaria de atendimento com o setor imobiliário da Silva e Gomes.')}
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs group/btn cursor-pointer"
                >
                  <span>Solicitar Atendimento Imobiliário</span>
                  <ArrowRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#imoveis"
                  className="w-full block text-center py-2 text-xs font-bold text-slate-600 hover:text-[#0d3d34] transition-colors"
                >
                  Ver Catálogo de Imóveis à Venda e Aluguel ↓
                </a>
              </div>
            </div>

            {/* Card 2: Soluções Contábeis */}
            <div className="bg-white hover:bg-[#fbfcfb] p-6 sm:p-8 rounded-3xl border-2 border-emerald-950/10 hover:border-amber-600/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-amber-100/80 text-amber-900 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 text-amber-700" />
                  </div>
                  <span className="bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    CRC Especialistas
                  </span>
                </div>

                <h4 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 group-hover:text-amber-900 transition-colors mb-2">
                  Contabilidade & Inteligência Fiscal
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                  Reduza legalmente seus impostos, abra sua empresa sem complicações e tenha gestão contábil de alta performance.
                </p>

                <div className="space-y-2.5 mb-6">
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Abertura Rápida de CNPJ</strong> com enquadramento no melhor regime fiscal</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Planejamento Tributário</strong> que gera economia real todo mês</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Folha de Pagamento & eSocial</strong> sem erros nem riscos trabalhistas</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleWhatsApp('Olá! Gostaria de falar com um contador especialista da Silva e Gomes para minha empresa.')}
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs group/btn cursor-pointer"
                >
                  <span>Solicitar Diagnóstico Contábil</span>
                  <ArrowRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#servicos-contabeis"
                  className="w-full block text-center py-2 text-xs font-bold text-slate-600 hover:text-amber-700 transition-colors"
                >
                  Conhecer Todos os Serviços Contábeis ↓
                </a>
              </div>
            </div>

          </div>

          {/* Quick Trust Bar */}
          <div className="bg-white p-4 rounded-2xl border border-emerald-950/10 flex flex-wrap items-center justify-around gap-4 text-xs font-bold text-slate-700 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="text-amber-500 text-base">★</span>
              <span>100% de Conformidade Jurídica & Fiscal</span>
            </div>
            <div className="hidden sm:inline text-slate-300">•</div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-600 text-base">✓</span>
              <span>Atendimento em Belém e Região Metropolitana</span>
            </div>
            <div className="hidden sm:inline text-slate-300">•</div>
            <div className="flex items-center gap-2">
              <span className="text-amber-600 text-base">✆</span>
              <span>WhatsApps Oficiais: (91) 98023-5816 / (91) 98143-4880</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
