import { ArrowLeft, ArrowLeftRight, Building2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';
import { initialSettings } from '../data/initialData';

interface FooterProps {
  settings: SiteSettings;
  area: SiteArea;
  onOpenAdmin: () => void;
  isAdmin: boolean;
  onBackToSelector: () => void;
  onSwitchArea: (area: SiteArea) => void;
}

export default function Footer({
  settings,
  area,
  onOpenAdmin,
  isAdmin,
  onBackToSelector,
  onSwitchArea,
}: FooterProps) {
  const isImobiliaria = area === 'imobiliaria';
  const otherArea: SiteArea = isImobiliaria ? 'contabilidade' : 'imobiliaria';
  const contab = settings.contabilidadeContent ?? initialSettings.contabilidadeContent!;
  const crcLine = contab.founders.map(f => f.crc).filter(Boolean).join(' & ');

  return (
    <footer className="bg-[#082822] text-slate-300 pt-16 pb-12 border-t border-emerald-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.companyName}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 border border-amber-400/30"
                />
              ) : (
                <div className="w-11 h-11 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold">
                  SG
                </div>
              )}
              <div>
                <span className="font-['Playfair_Display'] text-xl font-bold text-white tracking-tight block leading-none">
                  {settings.companyName}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-200/80 block mt-1">
                  {isImobiliaria ? 'Divisão Imobiliária' : 'Divisão Contábil • Desde 2012'}
                </span>
              </div>
            </div>
            <p className="text-xs text-emerald-100/70 leading-relaxed">
              {settings.tagline}. Atendimento 100% paraense em{' '}
              {isImobiliaria
                ? 'compra, venda, locação e regularização de imóveis'
                : 'inteligência fiscal, abertura de CNPJ, Controle MEI e Pessoa Física'}{' '}
              em Belém, Ananindeua e todo o Pará.
            </p>
            {!isImobiliaria && (contab.cnpj || crcLine) && (
              <p className="text-[11px] font-semibold text-amber-300/90">
                {contab.cnpj ? `CNPJ: ${contab.cnpj}` : ''}
                {contab.cnpj && crcLine ? ' • ' : ''}
                {crcLine}
              </p>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Navegação</h4>
            <ul className="space-y-2 text-xs font-medium text-emerald-100/80">
              <li>
                <a href="#inicio" className="hover:text-amber-300 transition-colors">
                  Início
                </a>
              </li>
              {isImobiliaria ? (
                <>
                  <li>
                    <a href="#imoveis" className="hover:text-amber-300 transition-colors">
                      Imóveis Disponíveis
                    </a>
                  </li>
                  <li>
                    <a href="#servicos-imobiliarios" className="hover:text-amber-300 transition-colors">
                      Serviços Imobiliários
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a href="#servicos-contabeis" className="hover:text-amber-300 transition-colors">
                      Serviços Contábeis (PJ & PF)
                    </a>
                  </li>
                  <li>
                    <a href="#controle-mei" className="hover:text-amber-300 transition-colors">
                      Plano Controle MEI
                    </a>
                  </li>
                  <li>
                    <a href="#abrir-empresa" className="hover:text-amber-300 transition-colors">
                      Abra sua Empresa
                    </a>
                  </li>
                </>
              )}
              <li>
                <a href="#sobre" className="hover:text-amber-300 transition-colors">
                  Sobre & Equipe
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-amber-300 transition-colors">
                  Fale Conosco
                </a>
              </li>
              <li className="pt-2 border-t border-emerald-900/60 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={onBackToSelector}
                  className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Voltar para Seleção de Área
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchArea(otherArea)}
                  className="text-emerald-200 hover:text-amber-300 font-semibold flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  Ir para {isImobiliaria ? 'Contabilidade' : 'Imobiliária'}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Atendimento</h4>
            <div className="space-y-3 text-xs text-emerald-100/90">
              {settings.phones.map((phone, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{phone} (WhatsApp)</span>
                </div>
              ))}
              {!isImobiliaria && contab.accountingWhatsapp && !settings.phones.includes(contab.accountingWhatsapp) && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{contab.accountingWhatsapp} (WhatsApp Contábil)</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{settings.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  {settings.address}
                  {!isImobiliaria && contab.ananindeuaAddress ? ` • ${contab.ananindeuaAddress}` : ''}
                </span>
              </div>
              {!isImobiliaria && (contab.instagramUrl || contab.facebookUrl) && (
                <div className="flex items-center gap-3 pt-1">
                  {contab.instagramUrl && (
                    <a
                      href={contab.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1"
                    >
                      Instagram <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {contab.instagramUrl && contab.facebookUrl && <span className="text-emerald-700">•</span>}
                  {contab.facebookUrl && (
                    <a
                      href={contab.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1"
                    >
                      Facebook <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-widest">Gestão Interna</h4>
            <p className="text-xs text-emerald-100/70">
              Painel seguro para gerenciar imóveis, serviços, planos, equipe e textos do site.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="bg-[#0e443a] hover:bg-[#14574b] border border-emerald-700/60 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-amber-400" /> {isAdmin ? 'Abrir Painel Admin' : 'Login Administrativo'}
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300/60 gap-4">
          <p>© {new Date().getFullYear()} {settings.companyName} Imobiliária e Contabilidade. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">Belém & Ananindeua - Pará • Brasil</p>
        </div>
      </div>
    </footer>
  );
}
