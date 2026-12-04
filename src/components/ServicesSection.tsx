import { Home, Key, FileText, Building2, Calculator, Users, Check, Phone, ArrowUpRight } from 'lucide-react';
import { ServiceItem, SiteSettings } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  settings: SiteSettings;
}

export default function ServicesSection({ services, settings }: ServicesSectionProps) {
  const accountingServices = services.filter(s => s.category === 'contabilidade');
  const realEstateServices = services.filter(s => s.category === 'imobiliaria');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <Home className="w-6 h-6 text-[#0d3d34]" />;
      case 'Key': return <Key className="w-6 h-6 text-[#0d3d34]" />;
      case 'FileText': return <FileText className="w-6 h-6 text-[#0d3d34]" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-amber-700" />;
      case 'Calculator': return <Calculator className="w-6 h-6 text-amber-700" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-700" />;
      default: return <Building2 className="w-6 h-6 text-[#0d3d34]" />;
    }
  };

  const handleConsultWhatsApp = (serviceTitle: string) => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Gostaria de uma consultoria personalizada sobre o serviço: *${serviceTitle}*.`);
    window.open(`https://wa.me/55${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="py-24 bg-white space-y-24 border-t border-b border-emerald-950/5">
      {/* Real Estate Services */}
      <section id="servicos-imobiliarios" className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Home className="w-4 h-4 text-emerald-700" /> Soluções Imobiliárias
          </div>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
            Negociações Imobiliárias Seguras e Transparentes
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Consultores especializados no mercado imobiliário paraense para guiar sua compra, venda ou locação com blindagem jurídica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {realEstateServices.map(service => (
            <div 
              key={service.id}
              className="bg-[#fafaf9] hover:bg-white rounded-3xl p-8 border border-emerald-950/10 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 bg-emerald-100/70 border border-emerald-200/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0d3d34] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleConsultWhatsApp(service.title)}
                className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm group/btn"
              >
                <span>Falar com Corretor</span>
                <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Accounting Services */}
      <section id="servicos-contabeis" className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 border-t border-slate-100">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-4 h-4 text-amber-700" /> Soluções Contábeis & Fiscais
          </div>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
            Contabilidade Consultiva e Inteligência Fiscal
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Reduza custos tributários legalmente, mantenha seu CNPJ em dia e receba orientações estratégicas de contadores peritos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {accountingServices.map(service => (
            <div 
              key={service.id}
              className="bg-[#fafaf9] hover:bg-white rounded-3xl p-8 border border-emerald-950/10 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 bg-amber-100/70 border border-amber-200/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0d3d34] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Check className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleConsultWhatsApp(service.title)}
                className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm group/btn"
              >
                <span>Falar com Contador</span>
                <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
