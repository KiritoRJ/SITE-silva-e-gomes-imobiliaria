import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { SiteSettings } from '../types';

interface ContactSectionProps {
  settings: SiteSettings;
}

export default function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Imobiliária: Quero Comprar um Imóvel');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const primaryPhone = settings.phones[0].replace(/\D/g, '');
    const text = encodeURIComponent(`Olá! Meu nome é *${name}* (Tel: ${phone}). Assunto: ${serviceType}. Mensagem: ${message}`);
    window.open(`https://wa.me/55${primaryPhone}?text=${text}`, '_blank');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
    setName('');
    setPhone('');
    setMessage('');
  };

  const handleDirectWhatsApp = (phoneNumber: string) => {
    const clean = phoneNumber.replace(/\D/g, '');
    window.open(`https://wa.me/55${clean}?text=Olá,%20gostaria%20de%20atendimento%20com%20a%20equipe%20da%20Silva%20e%20Gomes.`, '_blank');
  };

  return (
    <section id="contato" className="py-24 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4 text-amber-600" /> Fale Conosco
          </div>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
            Estamos Prontos para Atender Você
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Converse diretamente pelo WhatsApp com nossos corretores e contadores ou envie sua solicitação pelo formulário.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Contact Info Card matching logo */}
          <div className="bg-[#0d3d34] text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between space-y-8 border border-emerald-800">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase block mb-1">
                  Atendimento Imediato
                </span>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold">Canais de Contato</h3>
                <p className="text-xs text-emerald-100/80 mt-1">Toque em qualquer número para abrir o WhatsApp oficial:</p>
              </div>

              <div className="space-y-3.5">
                {settings.phones.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDirectWhatsApp(p)}
                    className="w-full bg-[#134e48] hover:bg-[#186059] border border-emerald-700/60 p-4 rounded-2xl transition-all flex items-center justify-between group text-left shadow-sm hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-400 text-[#0d3d34] rounded-xl flex items-center justify-center font-bold shadow-xs">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] text-amber-200 font-medium">WhatsApp {idx + 1}</p>
                        <p className="text-base font-extrabold text-white">{p}</p>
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
                    <p className="text-xs text-emerald-200">Endereço do Escritório</p>
                    <p className="text-sm font-semibold text-white">{settings.address}</p>
                  </div>
                </div>

                <div className="bg-[#082d26] p-4 rounded-2xl border border-emerald-900/60 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-emerald-200">Horário de Atendimento</p>
                    <p className="text-sm font-semibold text-white">Segunda a Sexta: 08h às 18h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-emerald-800 text-xs text-emerald-200/80 text-center">
              Silva e Gomes • Belém - PA
            </div>
          </div>

          {/* Contact Form */}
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
                    type="text"
                    required
                    placeholder="Ex: (91) 98023-5816"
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
                  <option value="Imobiliária: Quero Comprar um Imóvel">Imobiliária: Quero Comprar um Imóvel</option>
                  <option value="Imobiliária: Quero Vender meu Imóvel">Imobiliária: Quero Vender meu Imóvel</option>
                  <option value="Imobiliária: Locação e Aluguel">Imobiliária: Locação e Aluguel</option>
                  <option value="Contabilidade: Abertura e Regularização de CNPJ">Contabilidade: Abertura e Regularização de CNPJ</option>
                  <option value="Contabilidade: Planejamento Tributário & Assessoria Fiscal">Contabilidade: Planejamento Tributário & Assessoria Fiscal</option>
                  <option value="Outros Assuntos">Outros Assuntos</option>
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
                className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-4 rounded-2xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 group"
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
