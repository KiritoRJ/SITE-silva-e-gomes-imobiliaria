import { useState } from 'react';
import { Building2, Calculator, Home, Menu, Phone, ShieldCheck, X, User } from 'lucide-react';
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
      <div className="bg-[#0d3d34] text-white text-xs py-2 px-4 sm:px-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-300 font-semibold tracking-wide">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" /> Silva & Gomes • Imóveis & Contabilidade
            </span>
            <span className="hidden md:inline text-emerald-700">|</span>
            <span className="hidden md:inline text-emerald-100 font-light text-[11px]">{settings.address}</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <button 
              onClick={() => handleWhatsAppClick(settings.phones[0])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" /> {settings.phones[0]}
            </button>
            <span className="text-emerald-700">|</span>
            <button 
              onClick={() => handleWhatsAppClick(settings.phones[1])}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" /> {settings.phones[1]}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          {settings.logoUrl ? (
            <div className="relative">
              <img 
                src={settings.logoUrl} 
                alt={settings.companyName} 
                className="w-12 h-12 object-contain rounded-xl p-0.5 border border-emerald-900/10 shadow-xs group-hover:scale-105 transition-transform bg-white" 
              />
            </div>
          ) : (
            <div className="w-12 h-12 bg-[#0d3d34] text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-xs">
              SG
            </div>
          )}
          <div>
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-tight text-[#0d3d34] block leading-none">
              SILVA <span className="text-amber-600 font-normal">e</span> GOMES
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 block">
              Contabilidade e Imobiliária
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 font-semibold text-slate-700 text-sm">
          <a href="#inicio" className="hover:text-[#0d3d34] transition-colors">Início</a>
          <a href="#imoveis" className="hover:text-[#0d3d34] transition-colors">Imóveis</a>
          <a href="#servicos-imobiliarios" className="hover:text-[#0d3d34] transition-colors flex items-center gap-1.5">
            <Home className="w-4 h-4 text-emerald-700" /> Imobiliária
          </a>
          <a href="#servicos-contabeis" className="hover:text-[#0d3d34] transition-colors flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-emerald-700" /> Contabilidade
          </a>
          <a href="#sobre" className="hover:text-[#0d3d34] transition-colors">Sobre Nós</a>
          <a href="#contato" className="hover:text-[#0d3d34] transition-colors">Contato</a>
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
          className="lg:hidden p-2 text-slate-700 hover:text-[#0d3d34]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-3 font-semibold text-slate-700">
            <a 
              href="#inicio" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34]"
            >
              Início
            </a>
            <a 
              href="#imoveis" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34]"
            >
              Imóveis Disponíveis
            </a>
            <a 
              href="#servicos-imobiliarios" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34] flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-emerald-700" /> Serviços Imobiliários
            </a>
            <a 
              href="#servicos-contabeis" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34] flex items-center gap-2"
            >
              <Calculator className="w-4 h-4 text-emerald-700" /> Serviços Contábeis
            </a>
            <a 
              href="#sobre" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34]"
            >
              Sobre Nós
            </a>
            <a 
              href="#contato" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-100 hover:text-[#0d3d34]"
            >
              Contato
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
