import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  FileText,
  Home,
  Key,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { ServiceItem, SiteArea, SiteSettings } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  settings: SiteSettings;
  area: SiteArea;
}

const PJ_SERVICES_LIST = [
  'Emissão de nota fiscal de venda de mercadoria ou prestação de serviço',
  'Emissão das guias de recolhimento dos tributos mensais e anuais',
  'Escrituração completa dos livros fiscais',
  'Confecção e envio de todas as declarações fiscais e acessórias pertinentes',
  'Elaboração de Demonstrações Contábeis (Balanço Patrimonial e DRE)',
  'Processamento de folha de pagamento, contracheques e eSocial',
];

const PF_SERVICES_LIST = [
  'Elaboração e retificação da Declaração de Imposto de Renda (IRPF)',
  'Cadastro no INSS e emissão de guias de contribuição',
  'Consultoria em imposto sobre bens recebidos em herança ou doação',
  'Apuração de ganho de capital em operações patrimoniais',
  'Regularização de pendências no CPF junto à Receita Federal',
  'Verificação e quitação de débitos junto à Receita Federal',
  'Cálculo e emissão de DARF para recebimento de aluguel mensal',
  'Elaboração de Livros Caixa para autônomos e profissionais liberais',
  'Declaração de ITR e Livro Caixa Rural',
];

const CONTROLE_MEI_SAVINGS = [
  { item: 'Abertura de MEI + Regularização', refValue: 'R$ 200,00' },
  { item: 'Alteração cadastral no MEI', refValue: 'R$ 150,00' },
  { item: 'Emissão mensal de todas as guias DAS', refValue: 'R$ 600,00' },
  { item: 'Emissão de Notas Fiscais', refValue: 'R$ 1.200,00' },
  { item: 'Consulta de Débitos CNPJ', refValue: 'R$ 100,00' },
  { item: 'Orientações estratégicas sobre o MEI', refValue: 'R$ 150,00' },
  { item: 'Parcelamentos de débitos', refValue: 'R$ 180,00' },
  { item: 'Declarações Anuais (DASN-SIMEI e IRPF)', refValue: 'R$ 300,00' },
];

const FAILURE_FACTORS = [
  { label: 'Alta Carga Tributária', pct: '31%', desc: 'Complexidade e peso dos impostos sem planejamento adequado.' },
  { label: 'Baixas Vendas', pct: '29%', desc: 'Falta de visibilidade comercial e previsibilidade financeira.' },
  { label: 'Problemas Financeiros', pct: '25%', desc: 'Descontrole no fluxo de caixa e falta de capital de giro.' },
  { label: 'Gestão Contábil Ineficiente', pct: '25%', desc: 'Ausência de relatórios e falhas no controle fiscal.' },
];

const COMPARISON_ROWS = [
  {
    competitor: 'Serviços caros sem entrega compatível',
    ours: 'Preços justos com excelente custo-benefício',
  },
  {
    competitor: 'Falta de relatórios claros para decidir',
    ours: 'Acompanhamento semanal e mensal da saúde financeira',
  },
  {
    competitor: 'Visão limitada sobre impostos e caixa',
    ours: 'Transparência financeira e indicadores estratégicos',
  },
  {
    competitor: 'Trabalho isolado e pouco acessível',
    ours: 'Consultoria proativa e atendimento humanizado direto',
  },
  {
    competitor: 'Sensação constante de pagar impostos demais',
    ours: 'Planejamento tributário real para redução de carga fiscal',
  },
];

export default function ServicesSection({ services, settings, area }: ServicesSectionProps) {
  const isImobiliaria = area === 'imobiliaria';
  const filteredServices = services.filter(s => s.category === area);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-6 h-6 text-[#0d3d34]" />;
      case 'Key':
        return <Key className="w-6 h-6 text-[#0d3d34]" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-[#0d3d34]" />;
      case 'Building2':
        return <Building2 className="w-6 h-6 text-amber-700" />;
      case 'Calculator':
        return <Calculator className="w-6 h-6 text-amber-700" />;
      case 'Users':
        return <Users className="w-6 h-6 text-amber-700" />;
      default:
        return isImobiliaria ? (
          <Building2 className="w-6 h-6 text-[#0d3d34]" />
        ) : (
          <Calculator className="w-6 h-6 text-amber-700" />
        );
    }
  };

  const handleConsultWhatsApp = (serviceTitle: string) => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const message = encodeURIComponent(
      `Olá! Gostaria de uma consultoria personalizada sobre: *${serviceTitle}*.`
    );
    window.open(`https://wa.me/55${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="py-20 sm:py-24 bg-white border-t border-b border-emerald-950/5">
      {isImobiliaria ? (
        <section id="servicos-imobiliarios" className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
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
            {filteredServices.map(service => (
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
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.description}</p>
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
                  type="button"
                  onClick={() => handleConsultWhatsApp(service.title)}
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm group/btn cursor-pointer"
                >
                  <span>Falar com Corretor</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section id="servicos-contabeis" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
          {/* Core Accounting Cards */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-4 h-4 text-amber-700" /> Soluções Contábeis & Fiscais
              </div>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
                Todos os Serviços Contábeis em um Só Lugar
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Da Pessoa Física à Jurídica: atendemos desde MEIs até pequenas, médias e grandes empresas em todo o Pará com precisão desde 2012.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredServices.map(service => (
                <div
                  key={service.id}
                  className="bg-[#fafaf9] hover:bg-white rounded-3xl p-7 sm:p-8 border border-emerald-950/10 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 bg-amber-100/70 border border-amber-200/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0d3d34] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.description}</p>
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
                    type="button"
                    onClick={() => handleConsultWhatsApp(service.title)}
                    className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm group/btn cursor-pointer"
                  >
                    <span>Falar com Contador</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Complete PJ & PF Service Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
            {/* Empresas (PJ) */}
            <div className="bg-[#0d3d34] text-white rounded-3xl p-7 sm:p-9 border border-emerald-800 shadow-xl flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 block">
                        Pessoa Jurídica
                      </span>
                      <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white">
                        Para Empresas
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-200 bg-white/10 px-3 py-1 rounded-lg">
                    MEI ao Grande Porte
                  </span>
                </div>

                <ul className="space-y-3">
                  {PJ_SERVICES_LIST.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-emerald-50/95">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleConsultWhatsApp('Atendimento Contábil para Empresas (PJ)')}
                className="mt-8 w-full bg-amber-500 hover:bg-amber-400 text-[#0d3d34] py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Solicitar Atendimento Empresarial
              </button>
            </div>

            {/* Pessoa Física (PF) */}
            <div className="bg-[#fafaf9] rounded-3xl p-7 sm:p-9 border border-emerald-950/12 shadow-sm flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-emerald-950/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                      <UserCheck className="w-5 h-5 text-[#0d3d34]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-700 block">
                        Atendimento Individual
                      </span>
                      <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#0d3d34]">
                        Para Pessoa Física
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0d3d34] bg-emerald-100/70 px-3 py-1 rounded-lg">
                    CPF • IRPF • ITR
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {PF_SERVICES_LIST.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleConsultWhatsApp('Atendimento Contábil para Pessoa Física (IRPF / CPF / INSS / ITR)')}
                className="mt-8 w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-amber-400" />
                Resolver Pendência Pessoa Física
              </button>
            </div>
          </div>

          {/* Plano Controle MEI */}
          <div
            id="controle-mei"
            className="rounded-3xl bg-gradient-to-br from-[#082822] via-[#0d3d34] to-[#114b3f] text-white p-7 sm:p-10 lg:p-12 border border-amber-400/30 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/35 text-amber-300 px-3.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Plano Controle MEI • Muito Além do seu CNPJ
                </div>

                <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Você Microempreendedor (MEI): Evite Multas e Proteja seu Negócio
                </h3>

                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Segundo dados do Sebrae, cerca de <strong className="text-amber-300">60% dos MEIs encerram as atividades em até 5 anos</strong> por falta de gestão financeira e cumprimento das obrigações fiscais. Com o <strong className="text-white">Controle MEI</strong>, você conta com acompanhamento contábil completo por um valor acessível.
                </p>

                <div className="bg-white/10 border border-amber-400/35 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                      Oferta Especial • 50% OFF nos 3 Primeiros Meses
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-extrabold text-white">R$ 125,00</span>
                      <span className="text-xs text-emerald-200">/mês (após R$ 250,00/mês)</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleConsultWhatsApp('Olá! Tenho interesse no Plano Controle MEI (50% OFF nos 3 primeiros meses).')}
                    className="bg-amber-500 hover:bg-amber-400 text-[#0d3d34] px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg whitespace-nowrap cursor-pointer"
                  >
                    Quero o Controle MEI →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white/8 backdrop-blur-xs border border-white/15 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Economia Inclusa no Plano Controle MEI
                  </span>
                  <ShieldCheck className="w-5 h-5 text-amber-300" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CONTROLE_MEI_SAVINGS.map((row, idx) => (
                    <div
                      key={idx}
                      className="bg-black/20 border border-white/10 rounded-xl p-3 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold text-white leading-snug">{row.item}</span>
                      </div>
                      <span className="text-[10px] font-bold text-amber-300 shrink-0 line-through opacity-80">
                        {row.refValue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Abra sua Empresa & Comparativo */}
          <div id="abrir-empresa" className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                Abertura de CNPJ & Inteligência Empresarial
              </span>
              <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0d3d34]">
                O Jeito Correto de Abrir sua Empresa e Crescer sem Riscos
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                Evite os 4 fatores que mais levam empresas ao fechamento atuando com planejamento tributário e relatórios estratégicos.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FAILURE_FACTORS.map((factor, idx) => (
                <div key={idx} className="bg-[#fafaf9] border border-emerald-950/10 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-[#0d3d34]">{factor.pct}</span>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{factor.label}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{factor.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#fafaf9] border border-emerald-950/10 rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-[#0d3d34]">
                    Concorrentes Comuns vs Nossa Contabilidade Consultiva
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Transparência financeira, relatórios regulares e redução legal de impostos para sua empresa.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleConsultWhatsApp('Quero fazer um orçamento para abrir ou migrar minha empresa.')}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer"
                >
                  Orçamento Abertura de CNPJ →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {COMPARISON_ROWS.map((row, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-emerald-950/10 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center"
                  >
                    <div className="flex items-start gap-2 text-xs text-slate-500">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{row.competitor}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-bold text-[#0d3d34] sm:border-l sm:border-slate-100 sm:pl-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{row.ours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
