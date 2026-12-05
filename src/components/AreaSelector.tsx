import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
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
  realEstateServicesCount,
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
    <div className="min-h-screen flex flex-col bg-[#fafaf9] text-slate-900">
      {/* Slim Top Contact Strip */}
      <div className="bg-[#0d3d34] text-white text-xs py-1.5 sm:py-2 px-4 sm:px-8 border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto flex flex-row justify-center sm:justify-between items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-emerald-100/90 text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{settings.address}</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 text-[11px]">
            {settings.phones.map((phone, index) => (
              <button
                key={phone}
                type="button"
                onClick={() => handleWhatsAppClick(phone)}
                className="hover:text-amber-300 transition-colors flex items-center gap-1.5 font-medium cursor-pointer"
              >
                {index > 0 && <span className="text-emerald-700 mr-1.5">|</span>}
                <Phone className="w-3 h-3 text-emerald-400" />
                <span>{phone}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Portal Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-emerald-950/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.companyName}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-xl p-0.5 border border-emerald-900/10 bg-white shadow-xs"
              />
            ) : (
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0d3d34] text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-xs">
                SG
              </div>
            )}
            <div>
              <span className="font-['Playfair_Display'] text-lg sm:text-xl font-bold tracking-tight text-[#0d3d34] block leading-none">
                SILVA <span className="text-amber-600 font-normal">e</span> GOMES
              </span>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-1 block">
                Imobiliária & Contabilidade
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => handleWhatsAppClick(settings.phones[0])}
              className="hidden sm:inline-flex items-center gap-2 bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              Fale no WhatsApp
            </button>

            {isAdmin ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Painel Admin</span>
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
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0d3d34] hover:bg-emerald-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer"
                title="Área Administrativa"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span className="hidden xs:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Area Selection Gateway */}
      <main className="flex-1 flex flex-col justify-center py-8 sm:py-12 lg:py-14 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto w-full space-y-8 sm:space-y-10">
          {/* Gateway Heading */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Belém e Região Metropolitana • Atendimento Especializado
            </p>
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight leading-[1.12]">
              Qual área você deseja acessar?
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Separamos nossos serviços para oferecer uma experiência direta e objetiva. Escolha abaixo o setor desejado e navegue com liberdade.
            </p>
          </div>

          {/* Two Distinct Area Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* AREA 1: IMOBILIÁRIA */}
            <button
              type="button"
              onClick={() => onSelectArea('imobiliaria')}
              className="group text-left bg-white rounded-3xl border border-emerald-950/12 hover:border-[#0d3d34]/45 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0d3d34]"
            >
              <div>
                {/* Visual Top Banner */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-[#0d3d34]">
                  <img
                    src="/src/assets/images/hero_luxury_home_1796424338407.jpg"
                    alt="Área Imobiliária Silva e Gomes"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082822] via-[#0d3d34]/45 to-black/20" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-[#0d3d34]/90 backdrop-blur-md text-amber-300 border border-amber-400/35 px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider">
                      <Building2 className="w-3.5 h-3.5 text-amber-400" />
                      Setor Imobiliário • CRECI
                    </span>
                    <span className="bg-white/95 text-[#0d3d34] px-2.5 py-1 rounded-lg text-[11px] font-extrabold shadow-xs">
                      {propertiesCount} {propertiesCount === 1 ? 'imóvel' : 'imóveis'}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                        01. Patrimônio & Negócios
                      </span>
                      <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-white leading-tight">
                        Imobiliária
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 space-y-5">
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Encontre imóveis selecionados para compra ou locação, faça avaliação mercadológica do seu patrimônio e conte com suporte documental completo.
                  </p>

                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>Catálogo exclusivo de casas, apartamentos, salas e terrenos</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{realEstateServicesCount} frentes especializadas em venda, locação e regularização</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>Simulação de financiamento e contratos com blindagem jurídica</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <div className="w-full bg-[#0d3d34] group-hover:bg-[#134e48] text-white py-3.5 px-5 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors shadow-md">
                  <span className="whitespace-nowrap">Acessar Área Imobiliária</span>
                  <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </div>
            </button>

            {/* AREA 2: CONTABILIDADE */}
            <button
              type="button"
              onClick={() => onSelectArea('contabilidade')}
              className="group text-left bg-white rounded-3xl border border-emerald-950/12 hover:border-amber-600/50 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <div>
                {/* Visual Top Architectural Header */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-[#0d3d34] via-[#114b3f] to-[#082822] p-5 flex flex-col justify-between">
                  <div className="absolute -right-12 -top-12 w-56 h-56 bg-amber-400/12 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-400/20 transition-colors" />
                  <div className="absolute -left-10 -bottom-12 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-amber-400/18 text-amber-300 border border-amber-400/35 px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider">
                      <Calculator className="w-3.5 h-3.5 text-amber-300" />
                      Setor Contábil • CRC
                    </span>
                    <span className="bg-white/12 border border-white/20 text-white px-2.5 py-1 rounded-lg text-[11px] font-bold">
                      {accountingServicesCount} {accountingServicesCount === 1 ? 'solução' : 'soluções'}
                    </span>
                  </div>

                  {/* Center Executive Metric Strip */}
                  <div className="relative z-10 grid grid-cols-3 gap-2 my-auto py-2">
                    <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5">
                      <span className="text-[10px] text-amber-300 font-bold uppercase block">Abertura</span>
                      <span className="text-xs sm:text-sm font-bold text-white">CNPJ Ágil</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5">
                      <span className="text-[10px] text-amber-300 font-bold uppercase block">Tributário</span>
                      <span className="text-xs sm:text-sm font-bold text-white">Menos Imposto</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5">
                      <span className="text-[10px] text-amber-300 font-bold uppercase block">Trabalhista</span>
                      <span className="text-xs sm:text-sm font-bold text-white">eSocial & DP</span>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                        02. Inteligência Fiscal
                      </span>
                      <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-white leading-tight">
                        Contabilidade
                      </h2>
                    </div>
                    <Sparkles className="w-5 h-5 text-amber-400/90 shrink-0" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 space-y-5">
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Desde 2012 no Pará: soluções contábeis completas do MEI às grandes empresas, além de atendimento especializado para Pessoa Física.
                  </p>

                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>Abertura de CNPJ, notas fiscais, livros, folha e redução tributária</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>Plano Controle MEI exclusivo com 50% OFF nos 3 primeiros meses</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>Pessoa Física: IRPF, CPF, INSS, DARF de aluguel, herança e ITR</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <div className="w-full bg-amber-500 group-hover:bg-amber-400 text-[#0d3d34] py-3.5 px-5 rounded-2xl font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors shadow-md">
                  <span className="whitespace-nowrap">Acessar Área Contábil</span>
                  <ArrowRight className="w-4 h-4 text-[#0d3d34] group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>

      {/* Quiet Portal Footer */}
      <footer className="bg-[#082822] text-emerald-100/75 py-5 px-4 sm:px-8 border-t border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Silva e Gomes Imobiliária e Contabilidade • Belém - PA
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
