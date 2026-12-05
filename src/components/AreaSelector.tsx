import {
  ArrowRight,
  Building2,
  Calculator,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';

interface AreaSelectorProps {
  settings: SiteSettings;
  propertiesCount: number;
  accountingServicesCount: number;
  realEstateServicesCount: number;
  isAdmin: boolean;
  onSelectArea: (area: SiteArea) => void;
  onOpenAdmin: () => void;
  onLogoutAdmin: () => void;
}

export default function AreaSelector({
  settings,
  propertiesCount,
  accountingServicesCount,
  isAdmin,
  onSelectArea,
  onOpenAdmin,
  onLogoutAdmin,
}: AreaSelectorProps) {
  const handleWhatsAppClick = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(
      `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(
        'Olá! Acessei o site da Silva e Gomes e gostaria de atendimento.'
      )}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#fafaf9] text-slate-900">
      {/* Slim Top Contact Strip */}
      <div className="bg-[#0d3d34] text-white text-xs py-1.5 sm:py-2 px-3 sm:px-8 border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto flex flex-row justify-center sm:justify-between items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2 text-emerald-100/90 text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{settings.address}</span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4 text-[10px] sm:text-[11px]">
            {settings.phones.map((phone, index) => (
              <button
                key={phone}
                type="button"
                onClick={() => handleWhatsAppClick(phone)}
                className="hover:text-amber-300 transition-colors flex items-center gap-1 sm:gap-1.5 font-medium cursor-pointer"
              >
                {index > 0 && <span className="text-emerald-700 mr-1 sm:mr-1.5">|</span>}
                <Phone className="w-3 h-3 text-emerald-400" />
                <span>{phone}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Portal Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-emerald-950/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.companyName}
                referrerPolicy="no-referrer"
                className="w-9 h-9 sm:w-11 sm:h-11 object-contain rounded-xl p-0.5 border border-emerald-900/10 bg-white shadow-xs"
              />
            ) : (
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-[#0d3d34] text-white rounded-xl flex items-center justify-center font-bold text-sm sm:text-base shadow-xs">
                SG
              </div>
            )}
            <div>
              <span className="font-['Playfair_Display'] text-base sm:text-xl font-bold tracking-tight text-[#0d3d34] block leading-none">
                SILVA <span className="text-amber-600 font-normal">e</span> GOMES
              </span>
              <span className="text-[8.5px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-wider sm:tracking-widest mt-0.5 sm:mt-1 block">
                Imobiliária & Contabilidade
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleWhatsAppClick(settings.phones[0])}
              className="hidden sm:inline-flex items-center gap-2 bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              Fale no WhatsApp
            </button>

            {isAdmin ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Painel</span>
                </button>
                <button
                  type="button"
                  onClick={onLogoutAdmin}
                  title="Sair do Admin"
                  className="text-slate-500 hover:text-red-600 p-2 rounded-xl transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0d3d34] hover:bg-emerald-50 border border-slate-200 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer"
                title="Área Administrativa"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span className="hidden xs:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Minimalist Area Selector */}
      <main className="flex-1 flex flex-col justify-center py-3 sm:py-10 px-3.5 sm:px-8">
        <div className="max-w-5xl mx-auto w-full space-y-3.5 sm:space-y-8">
          {/* Clean, Short Headline */}
          <div className="text-center space-y-1 sm:space-y-2">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-amber-700 block">
              {settings.portal?.kicker || 'Belém & Região • Desde 2012'}
            </span>
            <h1 className="font-['Playfair_Display'] text-[22px] sm:text-4xl lg:text-[42px] font-bold text-[#0d3d34] tracking-tight leading-tight">
              {settings.portal?.sloganPrefix || 'Segurança para investir.'}{' '}
              <span className="text-amber-700">
                {settings.portal?.sloganHighlight || 'Precisão para crescer.'}
              </span>
            </h1>
          </div>

          {/* Two Sleek, Modern Visual Cards — Zero Clutter */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-7 items-stretch">
            {/* CARD 1: IMOBILIÁRIA */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onSelectArea('imobiliaria')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArea('imobiliaria');
                }
              }}
              className="group w-full rounded-2xl sm:rounded-3xl bg-white border border-emerald-950/12 hover:border-amber-500/70 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0d3d34]"
            >
              {/* Visual Showcase */}
              <div className="relative h-36 sm:h-64 overflow-hidden bg-[#0d3d34] p-4 sm:p-6 flex flex-col justify-between">
                <img
                  src="/src/assets/images/hero_luxury_home_1796424338407.jpg"
                  alt="Área Imobiliária Silva e Gomes"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07221d] via-[#0d3d34]/65 to-[#082822]/45" />

                {/* Top Row: Icon + Metadata */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner">
                    <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-[#082822]/85 backdrop-blur-xs text-amber-300 border border-amber-400/35 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      CRECI
                    </span>
                    <span className="bg-white/95 text-[#0d3d34] px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-extrabold shadow-xs whitespace-nowrap">
                      {propertiesCount} {propertiesCount === 1 ? 'imóvel' : 'imóveis'}
                    </span>
                  </div>
                </div>

                {/* Title & Minimal Subtitle */}
                <div className="relative z-10 space-y-0.5 sm:space-y-1">
                  <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {settings.portal?.imobiliariaTitle || 'Imobiliária'}
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 font-medium">
                    {settings.portal?.imobiliariaSubtitle || 'Compra, venda, locação e regularização'}
                  </p>
                </div>
              </div>

              {/* Sleek Action Footer */}
              <div className="px-4 py-3 sm:px-6 sm:py-4 bg-white flex items-center justify-between gap-3 border-t border-emerald-950/5">
                <span className="text-xs sm:text-sm font-bold text-[#0d3d34] uppercase tracking-wider group-hover:text-emerald-800 transition-colors">
                  Acessar Imobiliária
                </span>
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0d3d34] group-hover:bg-amber-500 text-amber-300 group-hover:text-[#0d3d34] flex items-center justify-center transition-colors shadow-xs">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

            {/* CARD 2: CONTABILIDADE */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onSelectArea('contabilidade')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArea('contabilidade');
                }
              }}
              className="group w-full rounded-2xl sm:rounded-3xl bg-white border border-emerald-950/12 hover:border-amber-500/80 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {/* Visual Architectural Showcase */}
              <div className="relative h-36 sm:h-64 overflow-hidden bg-gradient-to-br from-[#082822] via-[#0d3d34] to-[#135246] p-4 sm:p-6 flex flex-col justify-between">
                {/* Subtle golden architectural glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_60%)] pointer-events-none"
                />

                {/* Top Row: Icon + Metadata */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center shadow-inner">
                    <Calculator className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-amber-400/15 text-amber-300 border border-amber-400/35 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      CRC • Desde 2012
                    </span>
                    <span className="bg-white/12 border border-white/20 text-white px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold whitespace-nowrap">
                      {accountingServicesCount} {accountingServicesCount === 1 ? 'serviço' : 'serviços'}
                    </span>
                  </div>
                </div>

                {/* Title & Minimal Subtitle */}
                <div className="relative z-10 space-y-0.5 sm:space-y-1">
                  <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {settings.portal?.contabilidadeTitle || 'Contabilidade'}
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 font-medium">
                    {settings.portal?.contabilidadeSubtitle || 'CNPJ, Controle MEI, Empresas e IRPF'}
                  </p>
                </div>
              </div>

              {/* Sleek Action Footer */}
              <div className="px-4 py-3 sm:px-6 sm:py-4 bg-white flex items-center justify-between gap-3 border-t border-emerald-950/5">
                <span className="text-xs sm:text-sm font-bold text-[#0d3d34] uppercase tracking-wider group-hover:text-amber-700 transition-colors">
                  Acessar Contabilidade
                </span>
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-500 group-hover:bg-[#0d3d34] text-[#0d3d34] group-hover:text-amber-300 flex items-center justify-center transition-colors shadow-xs">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Portal Footer */}
      <footer className="bg-[#082822] text-emerald-100/75 py-3 sm:py-4 px-4 sm:px-8 border-t border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Silva e Gomes • Belém & Ananindeua - PA
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {isAdmin ? 'Abrir Painel Admin' : 'Acesso Administrativo'}
          </button>
        </div>
      </footer>
    </div>
  );
}
