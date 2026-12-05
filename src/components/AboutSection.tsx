import {
  Award,
  Building2,
  Calculator,
  CheckCircle,
  FileSpreadsheet,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPin,
  ShieldCheck,
  TrendingDown,
  Users,
} from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';

interface AboutSectionProps {
  settings: SiteSettings;
  area: SiteArea;
}

const ACCOUNTING_PILLARS = [
  {
    title: 'Maior Controle',
    desc: 'Monitoramento constante das finanças para uma gestão mais eficiente.',
  },
  {
    title: 'Melhor Planejamento',
    desc: 'Estratégias personalizadas para otimizar recursos e maximizar resultados.',
  },
  {
    title: 'Regulamentação Completa',
    desc: 'Conformidade total com os órgãos governamentais e obrigações no prazo.',
  },
  {
    title: 'Atendimento Dedicado',
    desc: 'Equipe sempre disponível para esclarecer dúvidas e oferecer suporte direto.',
  },
];

const WHY_CHOOSE_US = [
  { title: 'Economia', desc: 'Soluções contábeis eficientes abaixo do custo da concorrência.' },
  { title: 'Humanização', desc: 'Relacionamento próximo e de confiança entendendo cada cliente.' },
  { title: 'Redução Tributária', desc: 'Máxima economia legal nas taxas e impostos para investir no crescimento.' },
  { title: 'Expertise Fiscal', desc: 'Mais de 12 anos de vivência prática e profundo domínio das leis fiscais.' },
  { title: '100% Paraense', desc: 'Atendimento em Belém, Ananindeua e todo o Pará com domínio tributário local.' },
  { title: 'Tudo em um Só Lugar', desc: 'Serviços completos para Pessoa Física e Pessoa Jurídica.' },
];

const SUPPORT_TEAM = [
  { name: 'Fernando', role: 'Assistente Contábil' },
  { name: 'Suany', role: 'Assistente Contábil' },
  { name: 'Beatriz', role: 'Estagiária em Ciências Contábeis' },
  { name: 'Denis Beckman', role: 'Redes Sociais & Front-end' },
];

export default function AboutSection({ settings, area }: AboutSectionProps) {
  const isImobiliaria = area === 'imobiliaria';

  return (
    <section id="sobre" className="py-20 sm:py-24 bg-[#f8faf8] relative overflow-hidden border-t border-b border-emerald-950/5">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs">
              <Award className="w-4 h-4 text-amber-600" /> Desde 2012 • Tradição no Pará
            </div>

            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight leading-tight">
              {isImobiliaria
                ? 'Segurança Jurídica e Visão Estratégica em Cada Imóvel'
                : 'Desde 2012 Cuidando de Empresas e Pessoas com Precisão Fiscal'}
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{settings.aboutText}</p>

            {isImobiliaria ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-xs hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-emerald-50 text-[#0d3d34] rounded-2xl flex items-center justify-center mb-4 border border-emerald-100">
                    <Building2 className="w-6 h-6 text-[#0d3d34]" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Portfólio Selecionado</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Imóveis residenciais e comerciais avaliados tecnicamente com transparência do início à entrega das chaves.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-emerald-900/10 shadow-xs hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center mb-4 border border-amber-200">
                    <ShieldCheck className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Blindagem Documental</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Conferência minuciosa de matrículas, certidões, ITBI, financiamento bancário e contratos de locação.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {ACCOUNTING_PILLARS.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-2xl border border-emerald-900/10 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-bold text-base text-[#0d3d34] mb-1">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Atendimento Humanizado & Direto
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                {isImobiliaria ? 'Corretores Registrados no CRECI' : 'CRC PA-021739/O & PA-022965/O'}
              </span>
            </div>
          </div>

          {/* Area-Specific Visual Showcase */}
          {isImobiliaria ? (
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[4/3]">
                <img
                  src="/src/assets/images/hero_luxury_home_1796424338407.jpg"
                  alt="Silva e Gomes Imóveis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 z-20 bg-[#0d3d34] text-white p-6 sm:p-7 rounded-3xl shadow-xl border border-emerald-800 max-w-xs hidden sm:block">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">Credibilidade</span>
                </div>
                <p className="text-2xl font-extrabold">Desde 2012</p>
                <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                  Assessorando compras, vendas, locações e investimentos imobiliários com segurança em Belém.
                </p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-amber-400/30 bg-gradient-to-br from-[#082822] via-[#0d3d34] to-[#134e44] text-white p-7 sm:p-10 space-y-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-5">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                      Nossa Missão
                    </span>
                    <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-white mt-1">
                      Atuação Desde 2012
                    </h3>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center">
                    <Landmark className="w-7 h-7 text-amber-300" />
                  </div>
                </div>

                <p className="text-sm text-emerald-50/95 leading-relaxed">
                  Proporcionar serviços contábeis de excelência, ajudando empresas e pessoas físicas a alcançarem seus objetivos financeiros com transparência, eficiência e segurança.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-amber-300 block">100% Paraense</span>
                    <p className="text-sm font-bold text-white mt-1">Belém, Ananindeua & PA</p>
                    <p className="text-xs text-emerald-100/80 mt-1">Domínio total das taxas e tributos regionais.</p>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                    <span className="text-[11px] font-bold uppercase text-amber-300 block">CNPJ Regular</span>
                    <p className="text-sm font-bold text-white mt-1">17.937.283/0001-03</p>
                    <p className="text-xs text-emerald-100/80 mt-1">Atendimento estruturado e digital em todo o estado.</p>
                  </div>
                </div>

                <div className="bg-black/20 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                  <p className="text-xs text-emerald-50/95 leading-relaxed">
                    Base de atendimento em Belém ({settings.address}) e Residencial Mont Sinai (Ananindeua - PA).
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Accounting Extra Blocks: Why Choose Us + Founding Partners & Team */}
        {!isImobiliaria && (
          <div className="space-y-12 pt-4">
            {/* 6 Reasons Grid */}
            <div className="bg-white rounded-3xl p-7 sm:p-10 border border-emerald-950/10 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                    Diferenciais Comprovados
                  </span>
                  <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#0d3d34]">
                    Por Que Escolher Nossa Contabilidade?
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#0d3d34] bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-900/10">
                  <TrendingDown className="w-4 h-4 text-amber-600" />
                  <span>Redução Real de Impostos</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div key={idx} className="bg-[#fafaf9] border border-emerald-950/10 rounded-2xl p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0d3d34]">
                      <HeartHandshake className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conheça Nossa Equipe */}
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                  Liderança & Corpo Técnico
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-[#0d3d34]">
                  Conheça Nossa Equipe
                </h3>
                <p className="text-sm text-slate-600">
                  Profissionais qualificados e registrados no Conselho Regional de Contabilidade do Pará.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Adriana Silva */}
                <div className="bg-white rounded-3xl p-7 border border-emerald-950/12 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-['Playfair_Display'] text-2xl font-bold text-[#0d3d34]">Adriana Silva</h4>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mt-0.5">
                          Contadora • CRC PA-021739/O
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                        <Calculator className="w-5 h-5 text-[#0d3d34]" />
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Contadora fundadora do escritório e responsável pelos departamentos Pessoal (DP), Fiscal e Societário.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <GraduationCap className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Graduada em Ciências Contábeis • Pós-graduada em Gestão de Tributos</span>
                  </div>
                </div>

                {/* Luiz Carlos Gomes */}
                <div className="bg-white rounded-3xl p-7 border border-emerald-950/12 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-['Playfair_Display'] text-2xl font-bold text-[#0d3d34]">Luiz Carlos Gomes</h4>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mt-0.5">
                          Contador • CRC PA-022965/O
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        <FileSpreadsheet className="w-5 h-5 text-amber-700" />
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Contador e Administrador, responsável pela administração geral e planejamento estratégico do escritório.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <GraduationCap className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Graduado em Ciências Contábeis e Administração • Pós-graduado em Gestão de Tributos</span>
                  </div>
                </div>
              </div>

              {/* Support Team Strip */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-emerald-950/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d3d34] mb-4">
                  <Users className="w-4 h-4 text-amber-600" />
                  <span>Equipe de Atendimento & Suporte Contábil</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {SUPPORT_TEAM.map((member, idx) => (
                    <div key={idx} className="bg-[#fafaf9] border border-emerald-950/10 rounded-xl p-3.5">
                      <p className="text-sm font-bold text-[#0d3d34]">{member.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
