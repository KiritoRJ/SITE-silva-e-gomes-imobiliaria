import { Building2, Phone, Mail, MapPin } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  isAdmin: boolean;
}

export default function Footer({ settings, onOpenAdmin, isAdmin }: FooterProps) {
  return (
    <footer className="bg-[#082822] text-slate-300 pt-16 pb-12 border-t border-emerald-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.companyName} className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 border border-amber-400/30" />
              ) : (
                <div className="w-11 h-11 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold">SG</div>
              )}
              <div>
                <span className="font-['Playfair_Display'] text-xl font-bold text-white tracking-tight block leading-none">
                  SILVA <span className="text-amber-400 font-normal">e</span> GOMES
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-200/80 block mt-1">
                  Contabilidade e Imobiliária
                </span>
              </div>
            </div>
            <p className="text-xs text-emerald-100/70 leading-relaxed">
              {settings.tagline}. Soluções completas com segurança jurídica, excelência imobiliária e inteligência contábil em Belém - PA.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Navegação</h4>
            <ul className="space-y-2 text-xs font-medium text-emerald-100/80">
              <li><a href="#inicio" className="hover:text-amber-300 transition-colors">Início</a></li>
              <li><a href="#imoveis" className="hover:text-amber-300 transition-colors">Imóveis Disponíveis</a></li>
              <li><a href="#servicos-imobiliarios" className="hover:text-amber-300 transition-colors">Serviços Imobiliários</a></li>
              <li><a href="#servicos-contabeis" className="hover:text-amber-300 transition-colors">Serviços Contábeis</a></li>
              <li><a href="#sobre" className="hover:text-amber-300 transition-colors">Sobre a Empresa</a></li>
              <li><a href="#contato" className="hover:text-amber-300 transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          {/* Col 3: Contacts */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Atendimento</h4>
            <div className="space-y-3 text-xs text-emerald-100/90">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.phones[0]} (WhatsApp)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.phones[1]} (WhatsApp)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{settings.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Admin Access & Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Gestão Interna</h4>
            <p className="text-xs text-emerald-100/70">
              Painel seguro para gerenciar fotos, valores, novos imóveis e textos do site.
            </p>
            <button
              onClick={onOpenAdmin}
              className="bg-[#0e443a] hover:bg-[#14574b] border border-emerald-700/60 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-xs"
            >
              <Building2 className="w-4 h-4 text-amber-400" /> {isAdmin ? 'Abrir Painel Admin' : 'Login Administrativo'}
            </button>
          </div>

        </div>

        <div className="pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300/60 gap-4">
          <p>© {new Date().getFullYear()} Silva e Gomes Imobiliária e Contabilidade. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">Belém - Pará • Brasil</p>
        </div>
      </div>
    </footer>
  );
}
