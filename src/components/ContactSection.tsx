import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SiteArea, SiteSettings } from '../types';
import { initialSettings } from '../data/initialData';

interface ContactSectionProps {
  settings: SiteSettings;
  area: SiteArea;
}

const IMOBILIARIA_OPTIONS = [
  'Imobiliária: Quero Comprar um Imóvel',
  'Imobiliária: Quero Vender meu Imóvel',
  'Imobiliária: Locação e Aluguel',
  'Imobiliária: Regularização Documental',
  'Outros Assuntos',
];

const CONTABILIDADE_OPTIONS = [
  'Contabilidade: Abertura e Regularização de CNPJ',
  'Contabilidade: Plano Controle MEI (50% OFF)',
  'Contabilidade: Empresas (Notas Fiscais, Guias, Livros, Balanço)',
  'Contabilidade: Folha de Pagamento & eSocial',
  'Contabilidade: Pessoa Física (IRPF, CPF, INSS, DARF Aluguel, ITR)',
  'Outros Assuntos',
];

export default function ContactSection({ settings, area }: ContactSectionProps) {
  const isImobiliaria = area === 'imobiliaria';
  const contab = settings.contabilidadeContent ?? initialSettings.contabilidadeContent!;
  const subjectOptions = isImobiliaria ? IMOBILIARIA_OPTIONS : CONTABILIDADE_OPTIONS;

  const accountingWhatsapp = contab.accountingWhatsapp || settings.phones[0];
  const instagramUrl = contab.instagramUrl?.trim();
  const facebookUrl = contab.facebookUrl?.trim();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(subjectOptions[0]);
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    setServiceType(isImobiliaria ? IMOBILIARIA_OPTIONS[0] : CONTABILIDADE_OPTIONS[0]);
  }, [isImobiliaria]);

  const displayedPhones = isImobiliaria
    ? settings.phones.filter(Boolean)
    : Array.from(new Set([...settings.phones, accountingWhatsapp].filter(Boolean)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    const primaryPhone = (isImobiliaria ? settings.phones[0] : accountingWhatsapp).replace(/\D/g, '');
    const text = encodeURIComponent(
      `Olá! Meu nome é *${name.trim()}* (Tel: ${phone.trim()}). Assunto: ${serviceType}. Mensagem: ${message.trim()}`
    );
    window.open(`https://wa.me/55${primaryPhone}?text=${text}`, '_blank');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
    setName('');
    setPhone('');
    setMessage('');
  };

  const handleDirectWhatsApp = (phoneNumber: string) => {
    const clean = phoneNumber.replace(/\D/g, '');
    window.open(
      `https://wa.me/55${clean}?text=${encodeURIComponent(
        `Olá, gostaria de atendimento com a equipe de ${isImobiliaria ? 'Imobiliária' : 'Contabilidade'} da ${settings.companyName}.`
      )}`,
      '_blank'
    );
  };

  return (
    <section id="contato" className="py-20 sm:py-24 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4 text-amber-600" /> Fale Conosco
          </div>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
            Estamos Prontos para Atender Você
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Converse diretamente pelo WhatsApp com nossos{' '}
            {isImobiliaria ? 'corretores especialistas' : 'contadores especialistas'} ou envie sua solicitação pelo formulário.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="bg-[#0d3d34] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between space-y-8 border border-emerald-800">
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase block mb-1">
                  Atendimento Imediato
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold">Canais de Contato</h3>
                <p className="text-xs text-emerald-100/80 mt-1">
                  Toque em qualquer número para abrir o WhatsApp oficial:
                </p>
              </div>

              <div className="space-y-3">
                {displayedPhones.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleDirectWhatsApp(p)}
                    className="w-full bg-[#134e48] hover:bg-[#186059] border border-emerald-700/60 p-3.5 rounded-2xl transition-all flex items-center justify-between group text-left shadow-sm hover:scale-[1.01] cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-amber-400 text-[#0d3d34] rounded-xl flex items-center justify-center font-bold shadow-xs">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-amber-200 font-medium">
                          {!isImobiliaria && p === accountingWhatsapp ? 'WhatsApp Contábil' : `WhatsApp ${idx + 1}`}
                        </p>
                        <p className="text-sm sm:text-base font-extrabold text-white">{p}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold bg-white/10 group-hover:bg-amber-400 group-hover:text-[#0d3d34] text-emerald-200 px-3 py-1.5 rounded-lg transition-colors">
                      Chamar
                    </span>
                  </button>
                ))}

                <div className="bg-[#082d26] p-4 rounded-2xl border border-emerald-900/60 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-emerald-200">E-mail Comercial</p>
                    <p className="text-sm font-semibold text-white break-all">{settings.email}</p>
                  </div>
                </div>

                <div className="bg-[#082d26] p-4 rounded-2xl border border-emerald-900/60 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-emerald-200">Endereços de Atendimento</p>
                    <p className="text-sm font-semibold text-white">{settings.address}</p>
                    {!isImobiliaria && contab.ananindeuaAddress && (
                      <p className="text-xs text-emerald-200/80 mt-1">
                        Unidade Ananindeua: {contab.ananindeuaAddress}
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-[#082d26] p-4 rounded-2xl border border-emerald-900/60 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-emerald-200">Horário de Atendimento</p>
                    <p className="text-sm font-semibold text-white">Segunda a Sexta: 08h às 18h</p>
                  </div>
                </div>

                {!isImobiliaria && (instagramUrl || facebookUrl) && (
                  <div className={`grid gap-2.5 pt-1 ${instagramUrl && facebookUrl ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {instagramUrl && (
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/10 hover:bg-amber-400 hover:text-[#0d3d34] border border-white/15 rounded-xl py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {facebookUrl && (
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/10 hover:bg-amber-400 hover:text-[#0d3d34] border border-white/15 rounded-xl py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-5 border-t border-emerald-800 text-xs text-emerald-200/80 text-center">
              {settings.companyName} • {!isImobiliaria && contab.cnpj ? `CNPJ: ${contab.cnpj} • ` : ''}Belém / Ananindeua - PA
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-emerald-950/10">
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-slate-900 mb-2">Envie uma Mensagem</h3>
            <p className="text-sm text-slate-600 mb-8">
              Preencha os campos abaixo e entraremos em contato diretamente pelo seu WhatsApp.
            </p>

            {sentSuccess && (
              <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <p className="text-xs font-semibold">Mensagem pronta! Abrindo WhatsApp com seus dados preenchidos...</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Seu Nome Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Eduardo"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Seu WhatsApp com DDD</label>
                  <input
                    type="tel"
                    required
                    placeholder={`Ex: ${accountingWhatsapp}`}
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Assunto / Serviço Desejado</label>
                <select
                  value={serviceType}
                  onChange={e => setServiceType(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/40"
                >
                  {subjectOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Sua Mensagem ou Dúvida</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Escreva como podemos ajudar você hoje..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-4 rounded-2xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                Enviar Mensagem no WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
