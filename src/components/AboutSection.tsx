import { ShieldCheck, Building2, Calculator, Award, CheckCircle } from 'lucide-react';
import { SiteSettings } from '../types';

interface AboutSectionProps {
  settings: SiteSettings;
}

export default function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section id="sobre" className="py-24 bg-[#f8faf8] relative overflow-hidden border-t border-b border-emerald-950/5">
      {/* Soft decorative background circles */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs">
              <Award className="w-4 h-4 text-amber-600" /> Tradição e Excelência em Belém
            </div>

            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight leading-tight">
              A Solução Completa para o seu Patrimônio e seus Negócios
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {settings.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-xs hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-emerald-50 text-[#0d3d34] rounded-2xl flex items-center justify-center mb-4 border border-emerald-100">
                  <Building2 className="w-6 h-6 text-[#0d3d34]" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1">Imobiliária Premium</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Portfólio de imóveis residenciais e comerciais de alto padrão com avaliação mercadológica e segurança total em contratos.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-xs hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center mb-4 border border-amber-200">
                  <Calculator className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1">Contabilidade Estratégica</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Planejamento tributário consultivo, abertura de empresas, regularização fiscal e compliance para sua empresa crescer segura.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Atendimento Humanizado & VIP
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Profissionais Registrados CRECI e CRC
              </span>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[4/3]">
              <img 
                src="/src/assets/images/hero_luxury_home_1796424338407.jpg" 
                alt="Silva e Gomes Imóveis"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Trust Badge matching Logo */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-[#0d3d34] text-white p-6 sm:p-7 rounded-3xl shadow-xl border border-emerald-800 max-w-xs hidden sm:block">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">Credibilidade</span>
              </div>
              <p className="text-2xl font-extrabold">+10 Anos</p>
              <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                De solidez assessorando investimentos imobiliários e a gestão contábil de famílias e empresários.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
