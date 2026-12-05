import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calculator,
  CheckCircle2,
  Edit2,
  Landmark,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  AccountingHeroSlide,
  ContabilidadeContent,
  FounderMember,
  PromoSlide,
  ServiceItem,
} from '../../types';
import CurrencyInput, { formatBRL } from '../CurrencyInput';

interface ContabilidadeAdminSectionProps {
  services: ServiceItem[];
  content: ContabilidadeContent;
  onUpdateServices: (servs: ServiceItem[]) => void;
  onSaveContent: (next: ContabilidadeContent, successMsg?: string) => void;
}

export default function ContabilidadeAdminSection({
  services,
  content,
  onUpdateServices,
  onSaveContent,
}: ContabilidadeAdminSectionProps) {
  const [subTab, setSubTab] = useState<'servicos' | 'pjpf' | 'mei' | 'empresa' | 'equipe'>('servicos');

  // Services CRUD filtered for contabilidade
  const contabServices = services.filter(s => s.category === 'contabilidade');
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);
  const [newFeatureInput, setNewFeatureInput] = useState('');

  // Full editable Contabilidade draft
  const [draft, setDraft] = useState<ContabilidadeContent>(content);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  // Quick add states for lists
  const [newPjItem, setNewPjItem] = useState('');
  const [newPfItem, setNewPfItem] = useState('');

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const cleaned: ServiceItem = {
      ...editingService,
      category: 'contabilidade',
      title: editingService.title.trim(),
      description: editingService.description.trim(),
      features: editingService.features.map(f => f.trim()).filter(Boolean),
    };
    const exists = services.some(s => s.id === cleaned.id);
    const updated = exists
      ? services.map(s => (s.id === cleaned.id ? cleaned : s))
      : [...services, cleaned];
    onUpdateServices(updated);
    setEditingService(null);
    setIsAddingService(false);
    setNewFeatureInput('');
  };

  const handleNewService = () => {
    setEditingService({
      id: 'serv-' + Date.now(),
      category: 'contabilidade',
      title: '',
      description: '',
      iconName: 'Calculator',
      features: [],
    });
    setIsAddingService(true);
    setNewFeatureInput('');
  };

  const saveDraft = (e: React.FormEvent, msg: string) => {
    e.preventDefault();
    onSaveContent(draft, msg);
  };

  const addMeiSaving = () => {
    setDraft({
      ...draft,
      controleMei: {
        ...draft.controleMei,
        savings: [...draft.controleMei.savings, { item: 'Novo item incluso', refValue: 150 }],
      },
    });
  };

  const addComparisonRow = () => {
    setDraft({
      ...draft,
      abrirEmpresa: {
        ...draft.abrirEmpresa,
        comparisons: [
          ...draft.abrirEmpresa.comparisons,
          { competitor: 'Problema comum na concorrência', ours: 'Nossa solução transparente' },
        ],
      },
    });
  };

  const addFounder = () => {
    const f: FounderMember = {
      name: 'Novo Contador / Sócio',
      roleTitle: 'Contador(a)',
      crc: 'CRC PA-000000/O',
      bio: 'Especialista em gestão contábil, fiscal e tributária.',
      credentials: 'Graduado(a) em Ciências Contábeis',
    };
    setDraft({ ...draft, founders: [...draft.founders, f] });
  };

  const addSupportMember = () => {
    setDraft({
      ...draft,
      supportTeam: [...draft.supportTeam, { name: 'Novo Integrante', role: 'Assistente Contábil' }],
    });
  };

  const addHeroSlide = () => {
    const slide: AccountingHeroSlide = {
      id: 'acc-' + Date.now(),
      tag: 'Contabilidade Consultiva',
      title: 'Novo Destaque Contábil',
      subtitle: 'Descreva aqui os benefícios deste destaque para empresas ou pessoas físicas.',
      highlights: ['Atendimento direto no WhatsApp', 'Economia tributária legal', 'Equipe registrada no CRC-PA'],
      metricLabel: 'Diferencial',
      metricValue: '100% Digital',
      whatsappMsg: 'Olá! Gostaria de falar com a equipe contábil da Silva e Gomes.',
    };
    setDraft({ ...draft, heroSlides: [...draft.heroSlides, slide] });
  };

  const addPromoSlide = () => {
    const promo: PromoSlide = {
      id: 'cont-promo-' + Date.now(),
      badge: 'Contabilidade • CRC',
      title: 'Novo Banner Contábil',
      description: 'Descreva a oferta ou orientação fiscal aqui.',
      ctaLabel: 'Falar com Contador',
      whatsappMsg: 'Olá! Quero saber mais sobre os serviços de contabilidade.',
      subnote: 'Atendimento em todo o Pará',
    };
    setDraft({ ...draft, promoSlides: [...draft.promoSlides, promo] });
  };

  return (
    <div className="space-y-6">
      {/* Sub-tabs (scrollable horizontally on mobile) */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80">
        <button
          type="button"
          onClick={() => {
            setSubTab('servicos');
            setEditingService(null);
          }}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            subTab === 'servicos' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4 text-amber-400" /> Serviços ({contabServices.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('pjpf')}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            subTab === 'pjpf' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4 text-amber-400" /> Empresas (PJ) & PF
        </button>

        <button
          type="button"
          onClick={() => setSubTab('mei')}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            subTab === 'mei' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" /> Plano Controle MEI
        </button>

        <button
          type="button"
          onClick={() => setSubTab('empresa')}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            subTab === 'empresa' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Landmark className="w-4 h-4 text-amber-400" /> Abra sua Empresa
        </button>

        <button
          type="button"
          onClick={() => setSubTab('equipe')}
          className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            subTab === 'equipe' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4 text-amber-400" /> Slides, Equipe & Contatos
        </button>
      </div>

      {/* 1. SERVICES CRUD */}
      {subTab === 'servicos' && (
        <div className="space-y-6">
          {!editingService ? (
            <>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Cards de Serviços Contábeis</h3>
                  <p className="text-xs text-slate-500">Edite, adicione ou remova os cards principais da área de Contabilidade.</p>
                </div>
                <button
                  type="button"
                  onClick={handleNewService}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm self-start cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-400" /> Novo Serviço Contábil
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contabServices.map(service => (
                  <div key={service.id} className="bg-slate-50 hover:bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase bg-amber-100 text-amber-900 border border-amber-200">
                          Contabilidade
                        </span>
                        <span className="text-[11px] text-slate-400">{service.features.length} diferencial(is)</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base">{service.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{service.description}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingService(service);
                          setIsAddingService(false);
                          setNewFeatureInput('');
                        }}
                        className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-amber-300" /> Editar
                      </button>

                      {confirmDeleteServiceId === service.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateServices(services.filter(s => s.id !== service.id));
                              setConfirmDeleteServiceId(null);
                            }}
                            className="bg-red-600 text-white px-3 py-2 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Confirmar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteServiceId(null)}
                            className="bg-slate-200 text-slate-700 px-2.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteServiceId(service.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Excluir
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSaveService} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-5">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">
                  {isAddingService ? 'Novo Serviço Contábil' : `Editar: ${editingService.title}`}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-200 cursor-pointer"
                >
                  ← Voltar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título</label>
                  <input
                    type="text"
                    required
                    value={editingService.title}
                    onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ícone</label>
                  <select
                    value={editingService.iconName}
                    onChange={e => setEditingService({ ...editingService, iconName: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  >
                    <option value="Calculator">Calculadora / Contábil</option>
                    <option value="Building2">Prédio / CNPJ</option>
                    <option value="Users">Pessoas / DP & eSocial</option>
                    <option value="FileText">Documento / Declarações</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Descrição</label>
                <textarea
                  rows={3}
                  required
                  value={editingService.description}
                  onChange={e => setEditingService({ ...editingService, description: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-700 uppercase">Itens Inclusos</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ex: Emissão de guias mensais"
                    value={newFeatureInput}
                    onChange={e => setNewFeatureInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (!newFeatureInput.trim()) return;
                        setEditingService({ ...editingService, features: [...editingService.features, newFeatureInput.trim()] });
                        setNewFeatureInput('');
                      }
                    }}
                    className="flex-1 p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newFeatureInput.trim()) return;
                      setEditingService({ ...editingService, features: [...editingService.features, newFeatureInput.trim()] });
                      setNewFeatureInput('');
                    }}
                    className="px-4 py-3 bg-[#0d3d34] text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    + Adicionar
                  </button>
                </div>
                {editingService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold">
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingService({
                          ...editingService,
                          features: editingService.features.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-5 py-3 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-[#0d3d34] hover:bg-[#134e48] text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-amber-400" /> Salvar Serviço
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* 2. PJ & PF CHECKLISTS */}
      {subTab === 'pjpf' && (
        <form onSubmit={e => saveDraft(e, 'Listas de Empresas (PJ) e Pessoa Física (PF) salvas com sucesso!')} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PJ Column */}
            <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-[#0d3d34]">
                <Briefcase className="w-5 h-5 text-amber-600" />
                <h3 className="font-['Playfair_Display'] text-lg font-bold">Para Empresas (Pessoa Jurídica)</h3>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Novo serviço para PJ..."
                  value={newPjItem}
                  onChange={e => setNewPjItem(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!newPjItem.trim()) return;
                      setDraft({ ...draft, pjServices: [...draft.pjServices, newPjItem.trim()] });
                      setNewPjItem('');
                    }
                  }}
                  className="flex-1 p-2.5 bg-white border border-slate-200 rounded-xl text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newPjItem.trim()) return;
                    setDraft({ ...draft, pjServices: [...draft.pjServices, newPjItem.trim()] });
                    setNewPjItem('');
                  }}
                  className="px-3.5 py-2.5 bg-[#0d3d34] text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                >
                  + Add
                </button>
              </div>

              <div className="space-y-2">
                {draft.pjServices.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <input
                      type="text"
                      value={item}
                      onChange={e => {
                        const next = [...draft.pjServices];
                        next[idx] = e.target.value;
                        setDraft({ ...draft, pjServices: next });
                      }}
                      className="flex-1 text-xs font-medium text-slate-800 bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, pjServices: draft.pjServices.filter((_, i) => i !== idx) })}
                      className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* PF Column */}
            <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-[#0d3d34]">
                <UserCheck className="w-5 h-5 text-amber-600" />
                <h3 className="font-['Playfair_Display'] text-lg font-bold">Para Você (Pessoa Física)</h3>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Novo serviço para PF..."
                  value={newPfItem}
                  onChange={e => setNewPfItem(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!newPfItem.trim()) return;
                      setDraft({ ...draft, pfServices: [...draft.pfServices, newPfItem.trim()] });
                      setNewPfItem('');
                    }
                  }}
                  className="flex-1 p-2.5 bg-white border border-slate-200 rounded-xl text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newPfItem.trim()) return;
                    setDraft({ ...draft, pfServices: [...draft.pfServices, newPfItem.trim()] });
                    setNewPfItem('');
                  }}
                  className="px-3.5 py-2.5 bg-[#0d3d34] text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                >
                  + Add
                </button>
              </div>

              <div className="space-y-2">
                {draft.pfServices.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <input
                      type="text"
                      value={item}
                      onChange={e => {
                        const next = [...draft.pfServices];
                        next[idx] = e.target.value;
                        setDraft({ ...draft, pfServices: next });
                      }}
                      className="flex-1 text-xs font-medium text-slate-800 bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, pfServices: draft.pfServices.filter((_, i) => i !== idx) })}
                      className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-400" /> Salvar Listas PJ & PF
            </button>
          </div>
        </form>
      )}

      {/* 3. PLANO CONTROLE MEI */}
      {subTab === 'mei' && (
        <form onSubmit={e => saveDraft(e, 'Plano Controle MEI e valores salvos com sucesso!')} className="space-y-6">
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-5">
            <div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Plano Controle MEI & Valores</h3>
              <p className="text-xs text-slate-500">Todos os preços usam formatação automática em Reais (R$).</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Etiqueta Superior</label>
                <input
                  type="text"
                  value={draft.controleMei.badge}
                  onChange={e => setDraft({ ...draft, controleMei: { ...draft.controleMei, badge: e.target.value } })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Etiqueta da Promoção</label>
                <input
                  type="text"
                  value={draft.controleMei.promoLabel}
                  onChange={e => setDraft({ ...draft, controleMei: { ...draft.controleMei, promoLabel: e.target.value } })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Principal do Plano MEI</label>
              <input
                type="text"
                value={draft.controleMei.title}
                onChange={e => setDraft({ ...draft, controleMei: { ...draft.controleMei, title: e.target.value } })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Texto Explicativo (Sebrae / Riscos)</label>
              <textarea
                rows={3}
                value={draft.controleMei.description}
                onChange={e => setDraft({ ...draft, controleMei: { ...draft.controleMei, description: e.target.value } })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
              <div>
                <label className="block text-xs font-bold text-[#0d3d34] uppercase mb-1">
                  Valor Promocional / Mês (R$)
                </label>
                <CurrencyInput
                  value={draft.controleMei.promoPrice}
                  onChange={promoPrice => setDraft({ ...draft, controleMei: { ...draft.controleMei, promoPrice } })}
                  className="w-full p-3 bg-white border border-emerald-900/25 rounded-xl text-base font-extrabold text-[#0d3d34]"
                />
                <span className="text-[11px] text-emerald-800 mt-1 block">
                  Exibido no site: {formatBRL(draft.controleMei.promoPrice)}/mês
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d3d34] uppercase mb-1">
                  Valor Normal Após Promoção (R$)
                </label>
                <CurrencyInput
                  value={draft.controleMei.regularPrice}
                  onChange={regularPrice => setDraft({ ...draft, controleMei: { ...draft.controleMei, regularPrice } })}
                  className="w-full p-3 bg-white border border-emerald-900/25 rounded-xl text-base font-extrabold text-slate-800"
                />
                <span className="text-[11px] text-slate-600 mt-1 block">
                  Exibido no site: após, {formatBRL(draft.controleMei.regularPrice)}/mês
                </span>
              </div>
            </div>

            {/* Savings items */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase text-slate-700">Itens Inclusos e Valor de Referência (R$)</h4>
                <button
                  type="button"
                  onClick={addMeiSaving}
                  className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-amber-400" /> Adicionar Item
                </button>
              </div>

              <div className="space-y-2">
                {draft.controleMei.savings.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-white p-2.5 rounded-xl border border-slate-200 items-center">
                    <input
                      type="text"
                      value={row.item}
                      onChange={e => {
                        const next = [...draft.controleMei.savings];
                        next[idx] = { ...row, item: e.target.value };
                        setDraft({ ...draft, controleMei: { ...draft.controleMei, savings: next } });
                      }}
                      className="sm:col-span-7 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                    />
                    <div className="sm:col-span-4">
                      <CurrencyInput
                        value={row.refValue}
                        onChange={refValue => {
                          const next = [...draft.controleMei.savings];
                          next[idx] = { ...row, refValue };
                          setDraft({ ...draft, controleMei: { ...draft.controleMei, savings: next } });
                        }}
                        className="w-full p-2 bg-slate-50 border border-emerald-900/20 rounded-lg text-xs font-extrabold text-[#0d3d34]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          controleMei: {
                            ...draft.controleMei,
                            savings: draft.controleMei.savings.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      className="sm:col-span-1 text-red-500 hover:bg-red-50 p-2 rounded-lg flex justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-400" /> Salvar Controle MEI
            </button>
          </div>
        </form>
      )}

      {/* 4. ABRA SUA EMPRESA */}
      {subTab === 'empresa' && (
        <form onSubmit={e => saveDraft(e, 'Seção Abra sua Empresa salva com sucesso!')} className="space-y-6">
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-5">
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Seção "Abra sua Empresa"</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Etiqueta (Kicker)</label>
                <input
                  type="text"
                  value={draft.abrirEmpresa.kicker}
                  onChange={e => setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, kicker: e.target.value } })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Principal</label>
                <input
                  type="text"
                  value={draft.abrirEmpresa.heading}
                  onChange={e => setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, heading: e.target.value } })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subtítulo</label>
              <textarea
                rows={2}
                value={draft.abrirEmpresa.subheading}
                onChange={e => setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, subheading: e.target.value } })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
              />
            </div>

            {/* 4 Factors */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase text-slate-700">4 Principais Fatores de Risco</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {draft.abrirEmpresa.factors.map((f, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="%"
                        value={f.pct}
                        onChange={e => {
                          const next = [...draft.abrirEmpresa.factors];
                          next[idx] = { ...f, pct: e.target.value };
                          setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, factors: next } });
                        }}
                        className="w-20 p-2 bg-amber-50 border border-amber-200 rounded-lg text-xs font-extrabold text-amber-800 text-center"
                      />
                      <input
                        type="text"
                        placeholder="Fator"
                        value={f.label}
                        onChange={e => {
                          const next = [...draft.abrirEmpresa.factors];
                          next[idx] = { ...f, label: e.target.value };
                          setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, factors: next } });
                        }}
                        className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Descrição"
                      value={f.desc}
                      onChange={e => {
                        const next = [...draft.abrirEmpresa.factors];
                        next[idx] = { ...f, desc: e.target.value };
                        setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, factors: next } });
                      }}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison Table */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase text-slate-700">Comparativo: Concorrência vs. Nossa Contabilidade</h4>
                <button
                  type="button"
                  onClick={addComparisonRow}
                  className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-amber-400" /> Nova Linha
                </button>
              </div>
              <div className="space-y-2.5">
                {draft.abrirEmpresa.comparisons.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-white p-3 rounded-2xl border border-slate-200 items-center">
                    <input
                      type="text"
                      placeholder="Concorrência"
                      value={row.competitor}
                      onChange={e => {
                        const next = [...draft.abrirEmpresa.comparisons];
                        next[idx] = { ...row, competitor: e.target.value };
                        setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, comparisons: next } });
                      }}
                      className="sm:col-span-5 p-2 bg-red-50/40 border border-red-200/70 rounded-lg text-xs text-slate-700"
                    />
                    <input
                      type="text"
                      placeholder="Nossa Contabilidade"
                      value={row.ours}
                      onChange={e => {
                        const next = [...draft.abrirEmpresa.comparisons];
                        next[idx] = { ...row, ours: e.target.value };
                        setDraft({ ...draft, abrirEmpresa: { ...draft.abrirEmpresa, comparisons: next } });
                      }}
                      className="sm:col-span-6 p-2 bg-emerald-50/50 border border-emerald-200 rounded-lg text-xs font-semibold text-[#0d3d34]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          abrirEmpresa: {
                            ...draft.abrirEmpresa,
                            comparisons: draft.abrirEmpresa.comparisons.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      className="sm:col-span-1 text-red-500 hover:bg-red-50 p-2 rounded-lg flex justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-400" /> Salvar "Abra sua Empresa"
            </button>
          </div>
        </form>
      )}

      {/* 5. DESTAQUES, EQUIPE, DIFERENCIAIS & CONTATOS */}
      {subTab === 'equipe' && (
        <form onSubmit={e => saveDraft(e, 'Destaques, equipe, pilares e contatos contábeis salvos com sucesso!')} className="space-y-6">
          {/* Dados & Canais Contábeis */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" /> Dados Oficiais & Canais da Contabilidade
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">CNPJ (Opcional)</label>
                <input
                  type="text"
                  placeholder="Ex: 00.000.000/0001-00"
                  value={draft.cnpj}
                  onChange={e => setDraft({ ...draft, cnpj: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp Contábil</label>
                <input
                  type="text"
                  placeholder="(91) 98023-5816"
                  value={draft.accountingWhatsapp}
                  onChange={e => setDraft({ ...draft, accountingWhatsapp: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Unidade Adicional (Opcional)</label>
                <input
                  type="text"
                  placeholder="Ex: Endereço da filial..."
                  value={draft.ananindeuaAddress}
                  onChange={e => setDraft({ ...draft, ananindeuaAddress: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Link Instagram (Opcional)</label>
                <input
                  type="text"
                  placeholder="https://instagram.com/..."
                  value={draft.instagramUrl}
                  onChange={e => setDraft({ ...draft, instagramUrl: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Link Facebook (Opcional)</label>
                <input
                  type="text"
                  placeholder="https://facebook.com/..."
                  value={draft.facebookUrl}
                  onChange={e => setDraft({ ...draft, facebookUrl: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Seção Sobre (Contabilidade)</label>
              <input
                type="text"
                value={draft.aboutHeading}
                onChange={e => setDraft({ ...draft, aboutHeading: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nossa Missão (Card Atuação Desde 2012)</label>
              <textarea
                rows={2}
                value={draft.missionText}
                onChange={e => setDraft({ ...draft, missionText: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
              />
            </div>
          </div>

          {/* 4 Pilares & 6 Diferenciais */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-sm text-[#0d3d34]">4 Pilares de Atuação</h4>
              {draft.pillars.map((p, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={p.title}
                    onChange={e => {
                      const next = [...draft.pillars];
                      next[idx] = { ...p, title: e.target.value };
                      setDraft({ ...draft, pillars: next });
                    }}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={p.desc}
                    onChange={e => {
                      const next = [...draft.pillars];
                      next[idx] = { ...p, desc: e.target.value };
                      setDraft({ ...draft, pillars: next });
                    }}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-sm text-[#0d3d34]">Por Que Escolher Nossa Contabilidade (6 Diferenciais)</h4>
              {draft.whyChooseUs.map((w, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={w.title}
                    onChange={e => {
                      const next = [...draft.whyChooseUs];
                      next[idx] = { ...w, title: e.target.value };
                      setDraft({ ...draft, whyChooseUs: next });
                    }}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={w.desc}
                    onChange={e => {
                      const next = [...draft.whyChooseUs];
                      next[idx] = { ...w, desc: e.target.value };
                      setDraft({ ...draft, whyChooseUs: next });
                    }}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contadores Responsáveis (Founders) */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">Contadores Responsáveis / Sócios</h3>
              <button
                type="button"
                onClick={addFounder}
                className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Adicionar Sócio
              </button>
            </div>

            {draft.founders.length === 0 ? (
              <p className="text-xs text-slate-500 bg-white p-4 rounded-2xl border border-slate-200">
                Nenhum nome de sócio exibido no momento. Clique em "+ Adicionar Sócio" caso queira incluir membros manualmente.
              </p>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.founders.map((f, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-700 uppercase">Sócio #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, founders: draft.founders.filter((_, i) => i !== idx) })}
                      className="text-red-500 text-xs font-bold cursor-pointer"
                    >
                      Remover
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Nome"
                    value={f.name}
                    onChange={e => {
                      const next = [...draft.founders];
                      next[idx] = { ...f, name: e.target.value };
                      setDraft({ ...draft, founders: next });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Cargo"
                      value={f.roleTitle}
                      onChange={e => {
                        const next = [...draft.founders];
                        next[idx] = { ...f, roleTitle: e.target.value };
                        setDraft({ ...draft, founders: next });
                      }}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      placeholder="CRC"
                      value={f.crc}
                      onChange={e => {
                        const next = [...draft.founders];
                        next[idx] = { ...f, crc: e.target.value };
                        setDraft({ ...draft, founders: next });
                      }}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Biografia"
                    value={f.bio}
                    onChange={e => {
                      const next = [...draft.founders];
                      next[idx] = { ...f, bio: e.target.value };
                      setDraft({ ...draft, founders: next });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none"
                  />
                  <input
                    type="text"
                    placeholder="Formação acadêmica"
                    value={f.credentials}
                    onChange={e => {
                      const next = [...draft.founders];
                      next[idx] = { ...f, credentials: e.target.value };
                      setDraft({ ...draft, founders: next });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Support Team */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">Equipe de Atendimento & Suporte</h3>
              <button
                type="button"
                onClick={addSupportMember}
                className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Adicionar Membro
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {draft.supportTeam.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                  <input
                    type="text"
                    placeholder="Nome"
                    value={m.name}
                    onChange={e => {
                      const next = [...draft.supportTeam];
                      next[idx] = { ...m, name: e.target.value };
                      setDraft({ ...draft, supportTeam: next });
                    }}
                    className="w-1/3 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Função"
                    value={m.role}
                    onChange={e => {
                      const next = [...draft.supportTeam];
                      next[idx] = { ...m, role: e.target.value };
                      setDraft({ ...draft, supportTeam: next });
                    }}
                    className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, supportTeam: draft.supportTeam.filter((_, i) => i !== idx) })}
                    className="text-red-500 p-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Slides Contabilidade */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">Slides Principais (Hero Contabilidade)</h3>
              <button
                type="button"
                onClick={addHeroSlide}
                className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Novo Slide
              </button>
            </div>
            {draft.heroSlides.map((slide, idx) => (
              <div key={slide.id || idx} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-[#0d3d34] uppercase">Slide Contábil #{idx + 1}</span>
                  {draft.heroSlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, heroSlides: draft.heroSlides.filter((_, i) => i !== idx) })}
                      className="text-red-600 text-xs font-bold cursor-pointer"
                    >
                      Remover
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    placeholder="Etiqueta (Tag)"
                    value={slide.tag}
                    onChange={e => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, tag: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Label métrica (ex: Lançamento)"
                    value={slide.metricLabel}
                    onChange={e => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, metricLabel: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Valor métrica (ex: R$ 99/mês)"
                    value={slide.metricValue}
                    onChange={e => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, metricValue: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Título"
                  value={slide.title}
                  onChange={e => {
                    const next = [...draft.heroSlides];
                    next[idx] = { ...slide, title: e.target.value };
                    setDraft({ ...draft, heroSlides: next });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
                <textarea
                  rows={2}
                  placeholder="Subtítulo"
                  value={slide.subtitle}
                  onChange={e => {
                    const next = [...draft.heroSlides];
                    next[idx] = { ...slide, subtitle: e.target.value };
                    setDraft({ ...draft, heroSlides: next });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none"
                />
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                    3 Destaques (1 por linha)
                  </label>
                  <textarea
                    rows={3}
                    value={slide.highlights.join('\n')}
                    onChange={e => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, highlights: e.target.value.split('\n').filter(Boolean) };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Promo Slides Contabilidade */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">Banners Laterais (Contabilidade)</h3>
              <button
                type="button"
                onClick={addPromoSlide}
                className="bg-[#0d3d34] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Novo Banner
              </button>
            </div>
            {draft.promoSlides.map((promo, idx) => (
              <div key={promo.id || idx} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-[#0d3d34] uppercase">Banner #{idx + 1}</span>
                  {draft.promoSlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, promoSlides: draft.promoSlides.filter((_, i) => i !== idx) })}
                      className="text-red-600 text-xs font-bold cursor-pointer"
                    >
                      Remover
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={promo.badge}
                    onChange={e => {
                      const next = [...draft.promoSlides];
                      next[idx] = { ...promo, badge: e.target.value };
                      setDraft({ ...draft, promoSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={promo.ctaLabel}
                    onChange={e => {
                      const next = [...draft.promoSlides];
                      next[idx] = { ...promo, ctaLabel: e.target.value };
                      setDraft({ ...draft, promoSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  />
                </div>
                <input
                  type="text"
                  value={promo.title}
                  onChange={e => {
                    const next = [...draft.promoSlides];
                    next[idx] = { ...promo, title: e.target.value };
                    setDraft({ ...draft, promoSlides: next });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={promo.description}
                  onChange={e => {
                    const next = [...draft.promoSlides];
                    next[idx] = { ...promo, description: e.target.value };
                    setDraft({ ...draft, promoSlides: next });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none"
                />
              </div>
            ))}
          </div>

          <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm py-3 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-400" /> Salvar Tudo da Contabilidade
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
