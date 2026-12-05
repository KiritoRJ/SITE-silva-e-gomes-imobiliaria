import { useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Briefcase,
  Building2,
  Calculator,
  Home,
  KeyRound,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  activeArea: SiteArea;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onLogoutAdmin: () => void;
  onBackToSelector: () => void;
  onSelectArea: (area: SiteArea) => void;
}

export default function Navbar({
  settings,
  activeArea,
  isAdmin,
  onOpenAdmin,
  onLogoutAdmin,
  onBackToSelector,
  onSelectArea,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isImobiliaria = activeArea === 'imobiliaria';
  const otherArea: SiteArea = isImobiliaria ? 'contabilidade' : 'imobiliaria';
  const otherAreaLabel = isImobiliaria ? 'Contabilidade' : 'Imobiliária';

  const handleWhatsAppClick = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(
      `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(
        `Olá, estive vendo a área de ${isImobiliaria ? 'Imobiliária' : 'Contabilidade'} no site da Silva e Gomes e gostaria de atendimento.`
      )}`,
      '_blank'
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md shadow-xs border-b border-emerald-950/10">
      {/* Slim Top Contact Bar */}
      <div className="bg-[#0d3d34] text-white text-xs py-1 sm:py-2 px-3 sm:px-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-row justify-center sm:justify-between items-center gap-2">
          <div className="hidden sm:flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold tracking-wide">
              {isImobiliaria ? (
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Calculator className="w-3.5 h-3.5 text-emerald-400" />
              )}
              Silva & Gomes • {isImobiliaria ? 'Área Imobiliária' : 'Área Contábil'}
            </span>
            <span className="hidden md:inline text-emerald-700">|</span>
            <span className="hidden md:inline text-emerald-100 font-light text-[11px]">{settings.address}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-[11px]">
            <button
              type="button"
              onClick={() => handleWhatsAppClick(settings.phones[0])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium cursor-pointer"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> {settings.phones[0]}
            </button>
            <span className="text-emerald-700">|</span>
            <button
              type="button"
              onClick={() => handleWhatsAppClick(settings.phones[1])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium cursor-pointer"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> {settings.phones[1]}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-8 py-2 sm:py-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <a href="#inicio" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.companyName}
                referrerPolicy="no-referrer"
                className="w-9 h-9 sm:w-12 sm:h-12 object-contain rounded-lg sm:rounded-xl p-0.5 border border-emerald-900/10 shadow-xs group-hover:scale-105 transition-transform bg-white shrink-0"
              />
            ) : (
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-[#0d3d34] text-white rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-base sm:text-xl shadow-xs shrink-0">
                SG
              </div>
            )}
            <div className="min-w-0">
              <span className="font-['Playfair_Display'] text-base sm:text-xl font-bold tracking-tight text-[#0d3d34] block leading-none truncate">
                SILVA <span className="text-amber-600 font-normal">e</span> GOMES
              </span>
              <span className="text-[8.5px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider sm:tracking-widest mt-0.5 sm:mt-1 block truncate">
                {isImobiliaria ? 'Divisão Imobiliária' : 'Divisão Contábil'}
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links (Strictly filtered for active area) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 font-semibold text-slate-700 text-[13px] xl:text-sm">
          <a
            href="#inicio"
            className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
            <span>Início</span>
          </a>

          {isImobiliaria ? (
            <>
              <a
                href="#imoveis"
                className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
              >
                <Building2 className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
                <span>Imóveis</span>
              </a>
              <a
                href="#servicos-imobiliarios"
                className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
              >
                <KeyRound className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
                <span>Serviços</span>
              </a>
            </>
          ) : (
            <>
              <a
                href="#servicos-contabeis"
                className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
              >
                <Calculator className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
                <span>Serviços</span>
              </a>
              <a
                href="#controle-mei"
                className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
                <span>Controle MEI</span>
              </a>
              <a
                href="#abrir-empresa"
                className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
              >
                <Briefcase className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
                <span>Abrir Empresa</span>
              </a>
            </>
          )}

          <a
            href="#sobre"
            className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
          >
            <Users className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
            <span>Sobre Nós</span>
          </a>
          <a
            href="#contato"
            className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
            <span>Contato</span>
          </a>
        </nav>

        {/* Action Buttons + Back to Area Choice */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBackToSelector}
            title="Voltar para escolha entre Imobiliária e Contabilidade"
            className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#0d3d34] border border-emerald-900/20 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl font-bold text-[11px] sm:text-xs transition-all whitespace-nowrap cursor-pointer min-h-[36px] sm:min-h-[40px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Voltar</span>
            <span className="hidden xl:inline text-slate-500 font-semibold">• Áreas</span>
          </button>

          <button
            type="button"
            onClick={() => handleWhatsAppClick(settings.phones[0])}
            className="hidden sm:flex bg-[#0d3d34] hover:bg-[#134e48] text-white px-3.5 xl:px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs hover:shadow-md items-center gap-2 border border-emerald-800 whitespace-nowrap cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Fale no WhatsApp</span>
            <span className="md:hidden">WhatsApp</span>
          </button>

          {isAdmin ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" /> Admin
              </button>
              <button
                type="button"
                onClick={onLogoutAdmin}
                title="Sair do Admin"
                className="text-slate-400 hover:text-red-600 p-2 rounded-xl transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex text-slate-500 hover:text-[#0d3d34] hover:bg-emerald-50/80 p-2 rounded-xl transition-all cursor-pointer"
              title="Área Administrativa"
            >
              <ShieldCheck className="w-5 h-5 text-slate-400 hover:text-[#0d3d34]" />
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden p-1.5 sm:p-2 text-slate-700 hover:text-[#0d3d34] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-5 py-4 space-y-4 shadow-xl">
          {/* Quick Area Controls */}
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBackToSelector();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 border border-emerald-900/15 text-[#0d3d34] text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-600" />
              Escolher Área
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectArea(otherArea);
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-300/60 text-amber-950 text-xs font-bold cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-amber-700" />
              Ir p/ {otherAreaLabel}
            </button>
          </div>

          <nav className="flex flex-col space-y-1.5 font-semibold text-slate-700">
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
            >
              <Home className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Início
            </a>

            {isImobiliaria ? (
              <>
                <a
                  href="#imoveis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
                >
                  <Building2 className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Imóveis Disponíveis
                </a>
                <a
                  href="#servicos-imobiliarios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
                >
                  <KeyRound className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Serviços Imobiliários
                </a>
              </>
            ) : (
              <>
                <a
                  href="#servicos-contabeis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
                >
                  <Calculator className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Serviços Contábeis
                </a>
                <a
                  href="#controle-mei"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
                >
                  <Sparkles className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Plano Controle MEI
                </a>
                <a
                  href="#abrir-empresa"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
                >
                  <Briefcase className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Abrir Empresa
                </a>
              </>
            )}

            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
            >
              <Users className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Sobre Nós
            </a>
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300"
            >
              <Mail className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Contato
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleWhatsAppClick(settings.phones[0]);
              }}
              className="w-full bg-[#0d3d34] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm text-sm cursor-pointer"
            >
              <Phone className="w-4 h-4 text-amber-400" /> Fale no WhatsApp
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" /> {isAdmin ? 'Painel Admin' : 'Login Admin'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
