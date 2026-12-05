import { useState } from 'react';
import { Building2, Calculator, Home, KeyRound, Mail, Menu, Phone, ShieldCheck, User, Users, X } from 'lucide-react';
import { SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onLogoutAdmin: () => void;
}

export default function Navbar({ settings, isAdmin, onOpenAdmin, onLogoutAdmin }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleWhatsAppClick = (phone: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/55${cleanPhone}?text=Olá,%20vi%20o%20site%20da%20Silva%20e%20Gomes%20e%20gostaria%20de%20atendimento.`, '_blank');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md shadow-xs border-b border-emerald-950/10">
      {/* Top Bar with Logo-matched Deep Forest Green */}
      <div className="bg-[#0d3d34] text-white text-xs py-1 sm:py-2 px-3 sm:px-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-row justify-center sm:justify-between items-center gap-2">
          <div className="hidden sm:flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold tracking-wide">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" /> Silva & Gomes • Imóveis & Contabilidade
            </span>
            <span className="hidden md:inline text-emerald-700">|</span>
            <span className="hidden md:inline text-emerald-100 font-light text-[11px]">{settings.address}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-[11px]">
            <button 
              onClick={() => handleWhatsAppClick(settings.phones[0])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> {settings.phones[0]}
            </button>
            <span className="text-emerald-700">|</span>
            <button 
              onClick={() => handleWhatsAppClick(settings.phones[1])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> {settings.phones[1]}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-8 py-2 sm:py-3.5 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 sm:gap-3 group">
          {settings.logoUrl ? (
            <div className="relative">
              <img 
                src={settings.logoUrl} 
                alt={settings.companyName} 
                className="w-9 h-9 sm:w-12 sm:h-12 object-contain rounded-lg sm:rounded-xl p-0.5 border border-emerald-900/10 shadow-xs group-hover:scale-105 transition-transform bg-white" 
              />
            </div>
          ) : (
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-[#0d3d34] text-white rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-base sm:text-xl shadow-xs">
              SG
            </div>
          )}
          <div>
            <span className="font-['Playfair_Display'] text-base sm:text-xl font-bold tracking-tight text-[#0d3d34] block leading-none">
              SILVA <span className="text-amber-600 font-normal">e</span> GOMES
            </span>
            <span className="text-[8.5px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider sm:tracking-widest mt-0.5 sm:mt-1 block">
              Contabilidade e Imobiliária
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 font-semibold text-slate-700 text-[13px] xl:text-sm">
          <a
            href="#inicio"
            className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
            <span>Início</span>
          </a>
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
            <span>Imobiliária</span>
          </a>
          <a
            href="#servicos-contabeis"
            className="group flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl whitespace-nowrap border border-transparent transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d3d34] hover:to-[#13594b] hover:text-amber-300 hover:border-amber-400/40 hover:shadow-[0_0_18px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
          >
            <Calculator className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 shrink-0" />
            <span>Contabilidade</span>
          </a>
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

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleWhatsAppClick(settings.phones[0])}
            className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs hover:shadow-md flex items-center gap-2 border border-emerald-800"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            Fale no WhatsApp
          </button>

          {isAdmin ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenAdmin}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4" /> Painel Admin
              </button>
              <button
                onClick={onLogoutAdmin}
                title="Sair do Admin"
                className="text-slate-400 hover:text-red-600 p-2 rounded-xl transition-colors"
              >
                <User className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdmin}
              className="text-slate-500 hover:text-[#0d3d34] hover:bg-emerald-50/80 p-2 rounded-xl transition-all"
              title="Área Administrativa"
            >
              <ShieldCheck className="w-5 h-5 text-slate-400 hover:text-[#0d3d34]" />
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 sm:p-2 text-slate-700 hover:text-[#0d3d34]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-1.5 font-semibold text-slate-700">
            <a 
              href="#inicio" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <Home className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Início
            </a>
            <a 
              href="#imoveis" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <Building2 className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Imóveis Disponíveis
            </a>
            <a 
              href="#servicos-imobiliarios" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <KeyRound className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Serviços Imobiliários
            </a>
            <a 
              href="#servicos-contabeis" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <Calculator className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Serviços Contábeis
            </a>
            <a 
              href="#sobre" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <Users className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Sobre Nós
            </a>
            <a 
              href="#contato" 
              onClick={() => setMobileMenuOpen(false)}
              className="group py-2.5 px-3 rounded-xl border-b border-slate-100 flex items-center gap-2.5 transition-all hover:bg-[#0d3d34] hover:text-amber-300 hover:shadow-[0_0_14px_rgba(245,158,11,0.28)]"
            >
              <Mail className="w-4 h-4 text-emerald-700 group-hover:text-amber-400 transition-colors" /> Contato
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); handleWhatsAppClick(settings.phones[0]); }}
              className="w-full bg-[#0d3d34] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm text-sm"
            >
              <Phone className="w-4 h-4 text-amber-400" /> Fale no WhatsApp
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" /> {isAdmin ? 'Painel Admin' : 'Login Admin'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
