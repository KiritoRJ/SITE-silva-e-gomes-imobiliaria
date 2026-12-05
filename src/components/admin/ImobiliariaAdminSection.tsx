import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Edit2,
  Image as ImageIcon,
  Layers,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { ImobiliariaContent, Property, RealEstateHeroSlide, PromoSlide, ServiceItem } from '../../types';
import CurrencyInput, { formatBRL } from '../CurrencyInput';
import { compressImageFile } from '../../utils/imageCompressor';

interface ImobiliariaAdminSectionProps {
  properties: Property[];
  services: ServiceItem[];
  content: ImobiliariaContent;
  onUpdateProperties: (props: Property[]) => void;
  onUpdateServices: (servs: ServiceItem[]) => void;
  onSaveContent: (next: ImobiliariaContent, successMsg?: string) => void;
}

export default function ImobiliariaAdminSection({
  properties,
  services,
  content,
  onUpdateProperties,
  onUpdateServices,
  onSaveContent,
}: ImobiliariaAdminSectionProps) {
  const [subTab, setSubTab] = useState<'imoveis' | 'servicos' | 'destaques'>('imoveis');

  // Properties CRUD
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [confirmDeletePropId, setConfirmDeletePropId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Services CRUD (filtered to imobiliaria)
  const imobServices = services.filter(s => s.category === 'imobiliaria');
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);
  const [newFeatureInput, setNewFeatureInput] = useState('');

  // Texts, Hero Slides, Promo Slides
  const [draft, setDraft] = useState<ImobiliariaContent>(content);
  const [uploadingSlideIdx, setUploadingSlideIdx] = useState<number | null>(null);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  // Sync draft when prop changes externally
  const syncSlideImageUpload = async (idx: number, files: FileList | null) => {
    if (!files || !files[0]) return;
    setUploadingSlideIdx(idx);
    try {
      const result = await compressImageFile(files[0], 1400, 1000, 0.82);
      const nextSlides = [...draft.heroSlides];
      nextSlides[idx] = { ...nextSlides[idx], image: result.dataUrl };
      setDraft({ ...draft, heroSlides: nextSlides });
    } catch {
      // ignore invalid file
    } finally {
      setUploadingSlideIdx(null);
    }
  };

  // Property Image Handlers
  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0 || !editingProperty) return;
    setIsUploading(true);
    setUploadFeedback(null);
    const newCodes: string[] = [];
    let totalOrig = 0;
    let totalComp = 0;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) continue;
        const result = await compressImageFile(file, 1200, 1200, 0.8);
        newCodes.push(result.dataUrl);
        totalOrig += result.originalSizeKb;
        totalComp += result.compressedSizeKb;
      }

      if (newCodes.length > 0) {
        setEditingProperty({
          ...editingProperty,
          imageUrls: [...editingProperty.imageUrls, ...newCodes],
        });
        const pct = Math.round(((totalOrig - totalComp) / (totalOrig || 1)) * 100);
        setUploadFeedback(
          `${newCodes.length} foto(s) otimizada(s) em WebP (${totalOrig} KB → ${totalComp} KB${pct > 0 ? `, -${pct}%` : ''}).`
        );
      }
    } catch {
      setUploadFeedback('Erro ao processar imagem. Tente outro arquivo.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;
    if (editingProperty.imageUrls.length === 0) {
      setUploadFeedback('Adicione pelo menos 1 foto ao imóvel.');
      return;
    }
    const exists = properties.some(p => p.id === editingProperty.id);
    const updated = exists
      ? properties.map(p => (p.id === editingProperty.id ? editingProperty : p))
      : [editingProperty, ...properties];
    onUpdateProperties(updated);
    setEditingProperty(null);
    setIsAddingProperty(false);
  };

  const handleNewProperty = () => {
    setEditingProperty({
      id: 'prop-' + Date.now(),
      code: 'SG-' + Math.floor(100 + Math.random() * 900),
      title: 'Novo Imóvel Silva e Gomes',
      type: 'Casa',
      status: 'Venda',
      price: 850000,
      bedrooms: 3,
      bathrooms: 3,
      area: 220,
      location: 'Umarizal, Belém - PA',
      description:
        'Excelente imóvel em localização privilegiada, acabamento de alto padrão e documentação completa regularizada pela Silva e Gomes.',
      imageUrls: ['/src/assets/images/hero_luxury_home_1796424338407.jpg'],
      featured: true,
    });
    setIsAddingProperty(true);
    setUploadFeedback(null);
  };

  // Service Handlers
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const cleaned: ServiceItem = {
      ...editingService,
      category: 'imobiliaria',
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
      category: 'imobiliaria',
      title: '',
      description: '',
      iconName: 'Building2',
      features: [],
    });
    setIsAddingService(true);
    setNewFeatureInput('');
  };

  const addHeroSlide = () => {
    const newSlide: RealEstateHeroSlide = {
      id: 'slide-' + Date.now(),
      tag: 'Novo Destaque',
      status: 'Venda',
      title: 'Novo Imóvel em Destaque',
      location: 'Belém - PA',
      beds: 3,
      baths: 3,
      area: 200,
      price: 950000,
      image: '/src/assets/images/hero_luxury_home_1796424338407.jpg',
    };
    setDraft({ ...draft, heroSlides: [...draft.heroSlides, newSlide] });
  };

  const addPromoSlide = () => {
    const newPromo: PromoSlide = {
      id: 'imob-promo-' + Date.now(),
      badge: 'Consultoria Imobiliária',
      title: 'Novo Banner Imobiliário',
      description: 'Descreva aqui os benefícios do atendimento imobiliário.',
      ctaLabel: 'Falar com Corretor',
      whatsappMsg: 'Olá! Gostaria de falar com um corretor da Silva e Gomes.',
      subnote: 'Atendimento rápido em Belém',
    };
    setDraft({ ...draft, promoSlides: [...draft.promoSlides, newPromo] });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80">
        <button
          type="button"
          onClick={() => {
            setSubTab('imoveis');
            setEditingProperty(null);
          }}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'imoveis' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4 text-amber-400" />
          Imóveis & Fotos ({properties.length})
        </button>

        <button
          type="button"
          onClick={() => {
            setSubTab('servicos');
            setEditingService(null);
          }}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'servicos' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4 text-amber-400" />
          Serviços Imobiliários ({imobServices.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('destaques')}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'destaques' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" />
          Slides, Banners & Textos
        </button>
      </div>

      {/* SUB-TAB 1: PROPERTIES */}
      {subTab === 'imoveis' && (
        <div className="space-y-6">
          {!editingProperty ? (
            <>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Catálogo de Imóveis</h3>
                  <p className="text-xs text-slate-500">
                    Adicione imóveis, otimize fotos e altere valores em R$ com salvamento automático na Vercel.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNewProperty}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-400" /> Cadastrar Novo Imóvel
                </button>
              </div>

              <div className="space-y-3">
                {properties.map(property => (
                  <div
                    key={property.id}
                    className="bg-slate-50 hover:bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={property.imageUrls[0]}
                        alt={property.title}
                        className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-xs"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#0d3d34] bg-emerald-100/80 px-2.5 py-0.5 rounded-lg">
                            {property.code}
                          </span>
                          <span className="text-xs font-bold text-slate-500 uppercase">
                            {property.status} • {property.type}
                          </span>
                          <span className="text-[11px] text-slate-400">({property.imageUrls.length} fotos)</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mt-1">{property.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{property.location}</p>
                        <p className="text-xs font-extrabold text-[#0d3d34] mt-1">{formatBRL(property.price, true)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProperty(property);
                          setIsAddingProperty(false);
                          setConfirmDeletePropId(null);
                          setUploadFeedback(null);
                        }}
                        className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-amber-300" /> Editar & Fotos
                      </button>

                      {confirmDeletePropId === property.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateProperties(properties.filter(p => p.id !== property.id));
                              setConfirmDeletePropId(null);
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Confirmar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeletePropId(null)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-2.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeletePropId(property.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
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
            <form onSubmit={handleSaveProperty} className="bg-slate-50 p-5 sm:p-7 rounded-3xl border border-slate-200 space-y-7">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">
                    {isAddingProperty ? 'Cadastrar Novo Imóvel' : `Editar Imóvel: ${editingProperty.code}`}
                  </h3>
                  <p className="text-xs text-slate-500">Preencha os dados e faça upload de fotos otimizadas.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="text-slate-600 hover:text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-200 cursor-pointer"
                >
                  ← Voltar
                </button>
              </div>

              {/* Photo Upload Box */}
              <div className="bg-white p-5 rounded-3xl border border-emerald-950/10 shadow-xs space-y-5">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d3d34] uppercase">
                      <UploadCloud className="w-4 h-4 text-amber-600" /> Fotos do Imóvel (WebP Leve)
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">Envie fotos do celular ou computador ou cole um link abaixo.</p>
                  </div>
                  <span className="text-xs font-bold bg-emerald-50 text-[#0d3d34] border border-emerald-200 px-3 py-1 rounded-full self-start">
                    {editingProperty.imageUrls.length} foto(s)
                  </span>
                </div>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#0d3d34]/30 hover:border-[#0d3d34] bg-emerald-50/30 hover:bg-emerald-50/70 rounded-2xl p-6 text-center cursor-pointer transition-all"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={e => handleFilesSelected(e.target.files)}
                    multiple
                    accept="image/png, image/jpeg, image/jpg, image/webp, image/heic"
                    className="hidden"
                  />
                  <div className="w-12 h-12 bg-white text-[#0d3d34] rounded-2xl flex items-center justify-center mx-auto mb-2.5 shadow-sm border border-emerald-900/10">
                    {isUploading ? <Loader2 className="w-6 h-6 animate-spin text-amber-600" /> : <UploadCloud className="w-6 h-6" />}
                  </div>
                  <p className="text-sm font-bold text-slate-800">
                    {isUploading ? 'Convertendo e compactando imagens...' : 'Clique para selecionar 1 ou várias fotos'}
                  </p>
                </div>

                {uploadFeedback && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{uploadFeedback}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Ou cole uma URL externa / código base64..."
                    value={urlInput}
                    onChange={e => setUrlInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!urlInput.trim()) return;
                      setEditingProperty({ ...editingProperty, imageUrls: [...editingProperty.imageUrls, urlInput.trim()] });
                      setUrlInput('');
                    }}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                  >
                    + Adicionar Link
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {editingProperty.imageUrls.map((imgUrl, index) => {
                    const isCover = index === 0;
                    return (
                      <div
                        key={index}
                        className={`bg-slate-50 rounded-2xl overflow-hidden border-2 p-2.5 flex flex-col justify-between ${
                          isCover ? 'border-amber-500 bg-amber-50/20' : 'border-slate-200'
                        }`}
                      >
                        <div className="relative h-36 rounded-xl overflow-hidden bg-slate-900 mb-2">
                          <img src={imgUrl} alt={`Foto ${index + 1}`} className="w-full h-full object-cover" />
                          {isCover && (
                            <span className="absolute top-2 left-2 bg-amber-500 text-[#0d3d34] px-2 py-0.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" /> CAPA
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {!isCover && (
                            <button
                              type="button"
                              onClick={() => {
                                const urls = [...editingProperty.imageUrls];
                                const [sel] = urls.splice(index, 1);
                                urls.unshift(sel);
                                setEditingProperty({ ...editingProperty, imageUrls: urls });
                              }}
                              className="py-1.5 px-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Star className="w-3 h-3" /> Capa
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(imgUrl);
                              setCopiedIndex(index);
                              setTimeout(() => setCopiedIndex(null), 2500);
                            }}
                            className="py-1.5 px-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            {copiedIndex === index ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            {copiedIndex === index ? 'Copiado' : 'Copiar'}
                          </button>
                          <div className="flex gap-1">
                            {index > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const urls = [...editingProperty.imageUrls];
                                  const [m] = urls.splice(index, 1);
                                  urls.splice(index - 1, 0, m);
                                  setEditingProperty({ ...editingProperty, imageUrls: urls });
                                }}
                                className="flex-1 py-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg flex items-center justify-center cursor-pointer"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                            )}
                            {index < editingProperty.imageUrls.length - 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const urls = [...editingProperty.imageUrls];
                                  const [m] = urls.splice(index, 1);
                                  urls.splice(index + 1, 0, m);
                                  setEditingProperty({ ...editingProperty, imageUrls: urls });
                                }}
                                className="flex-1 py-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg flex items-center justify-center cursor-pointer"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingProperty.imageUrls.length <= 1) {
                                setUploadFeedback('O imóvel precisa ter pelo menos 1 foto.');
                                return;
                              }
                              setEditingProperty({
                                ...editingProperty,
                                imageUrls: editingProperty.imageUrls.filter((_, idx) => idx !== index),
                              });
                            }}
                            className="py-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Remover
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Código</label>
                  <input
                    type="text"
                    required
                    value={editingProperty.code}
                    onChange={e => setEditingProperty({ ...editingProperty, code: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tipo</label>
                  <select
                    value={editingProperty.type}
                    onChange={e => setEditingProperty({ ...editingProperty, type: e.target.value as Property['type'] })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  >
                    <option value="Casa">Casa</option>
                    <option value="Apartamento">Apartamento</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Terreno">Terreno</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Finalidade</label>
                  <select
                    value={editingProperty.status}
                    onChange={e => setEditingProperty({ ...editingProperty, status: e.target.value as Property['status'] })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  >
                    <option value="Venda">Venda</option>
                    <option value="Aluguel">Aluguel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título do Anúncio</label>
                <input
                  type="text"
                  required
                  value={editingProperty.title}
                  onChange={e => setEditingProperty({ ...editingProperty, title: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Preço (Máscara R$)</label>
                  <CurrencyInput
                    required
                    value={editingProperty.price}
                    onChange={price => setEditingProperty({ ...editingProperty, price })}
                    className="w-full p-3 bg-white border border-emerald-900/25 rounded-xl text-sm font-extrabold text-[#0d3d34] focus:outline-none focus:ring-2 focus:ring-[#0d3d34]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Localização (Bairro, Cidade)</label>
                  <input
                    type="text"
                    required
                    value={editingProperty.location}
                    onChange={e => setEditingProperty({ ...editingProperty, location: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Quartos</label>
                  <input
                    type="number"
                    value={editingProperty.bedrooms}
                    onChange={e => setEditingProperty({ ...editingProperty, bedrooms: Number(e.target.value) })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Banheiros</label>
                  <input
                    type="number"
                    value={editingProperty.bathrooms}
                    onChange={e => setEditingProperty({ ...editingProperty, bathrooms: Number(e.target.value) })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Área (m²)</label>
                  <input
                    type="number"
                    value={editingProperty.area}
                    onChange={e => setEditingProperty({ ...editingProperty, area: Number(e.target.value) })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Descrição Completa</label>
                <textarea
                  rows={4}
                  value={editingProperty.description}
                  onChange={e => setEditingProperty({ ...editingProperty, description: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="px-5 py-3 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-[#0d3d34] hover:bg-[#134e48] text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Save className="w-4 h-4 text-amber-400" /> Salvar Imóvel na Vercel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* SUB-TAB 2: IMOBILIÁRIA SERVICES */}
      {subTab === 'servicos' && (
        <div className="space-y-6">
          {!editingService ? (
            <>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Serviços Imobiliários</h3>
                  <p className="text-xs text-slate-500">Gerencie os cartões de serviços exibidos na área de Imobiliária.</p>
                </div>
                <button
                  type="button"
                  onClick={handleNewService}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm self-start cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-400" /> Novo Serviço Imobiliário
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {imobServices.map(service => (
                  <div key={service.id} className="bg-slate-50 hover:bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase bg-emerald-100 text-[#0d3d34] border border-emerald-200">
                          Imobiliária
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
                  {isAddingService ? 'Novo Serviço Imobiliário' : `Editar: ${editingService.title}`}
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
                    <option value="Home">Casa / Residencial</option>
                    <option value="Key">Chave / Locação</option>
                    <option value="FileText">Documento / Laudo</option>
                    <option value="Building2">Prédio / Comercial</option>
                    <option value="Users">Atendimento</option>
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
                    placeholder="Ex: Suporte em financiamento"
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
                  <Save className="w-4 h-4 text-amber-400" /> Salvar Serviço na Vercel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* SUB-TAB 3: HERO SLIDES, PROMOS & TEXTS */}
      {subTab === 'destaques' && (
        <form
          onSubmit={e => {
            e.preventDefault();
            onSaveContent(draft, 'Conteúdos da Imobiliária salvos com sucesso na Vercel!');
          }}
          className="space-y-8"
        >
          {/* Textos da Página */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" /> Textos da Área Imobiliária
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Selo CRECI / Hero</label>
                <input
                  type="text"
                  value={draft.creciBadge}
                  onChange={e => setDraft({ ...draft, creciBadge: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Etiqueta Seção Serviços</label>
                <input
                  type="text"
                  value={draft.servicesBadge}
                  onChange={e => setDraft({ ...draft, servicesBadge: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Seção Serviços</label>
              <input
                type="text"
                value={draft.servicesHeading}
                onChange={e => setDraft({ ...draft, servicesHeading: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subtítulo Seção Serviços</label>
              <textarea
                rows={2}
                value={draft.servicesSubheading}
                onChange={e => setDraft({ ...draft, servicesSubheading: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Seção Sobre (Imobiliária)</label>
              <input
                type="text"
                value={draft.aboutHeading}
                onChange={e => setDraft({ ...draft, aboutHeading: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tag Card Lateral (Proprietários)</label>
                <input
                  type="text"
                  value={draft.sidebarTag}
                  onChange={e => setDraft({ ...draft, sidebarTag: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Card Lateral</label>
                <input
                  type="text"
                  value={draft.sidebarTitle}
                  onChange={e => setDraft({ ...draft, sidebarTitle: e.target.value })}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Texto Card Lateral</label>
              <textarea
                rows={2}
                value={draft.sidebarText}
                onChange={e => setDraft({ ...draft, sidebarText: e.target.value })}
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
              />
            </div>
          </div>

          {/* Hero Slides Imobiliária */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-amber-600" /> Slides Principais da Capa (Hero)
                </h3>
                <p className="text-xs text-slate-500">Imóveis exibidos no carrossel principal ao abrir a área Imobiliária.</p>
              </div>
              <button
                type="button"
                onClick={addHeroSlide}
                className="bg-[#0d3d34] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Adicionar Slide
              </button>
            </div>

            <div className="space-y-4">
              {draft.heroSlides.map((slide, idx) => (
                <div key={slide.id || idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase text-[#0d3d34] bg-emerald-50 px-2.5 py-1 rounded-lg">
                      Slide #{idx + 1}
                    </span>
                    {draft.heroSlides.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, heroSlides: draft.heroSlides.filter((_, i) => i !== idx) })
                        }
                        className="text-red-600 hover:bg-red-50 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remover
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Etiqueta (Tag)</label>
                      <input
                        type="text"
                        value={slide.tag}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, tag: e.target.value };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Status</label>
                      <select
                        value={slide.status}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, status: e.target.value };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                      >
                        <option value="Venda">Venda</option>
                        <option value="Aluguel">Aluguel</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Valor (R$)</label>
                      <CurrencyInput
                        value={slide.price}
                        onChange={price => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, price };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-emerald-900/20 rounded-xl text-xs font-extrabold text-[#0d3d34]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Título</label>
                      <input
                        type="text"
                        value={slide.title}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, title: e.target.value };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Localização</label>
                      <input
                        type="text"
                        value={slide.location}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, location: e.target.value };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Quartos</label>
                      <input
                        type="number"
                        value={slide.beds}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, beds: Number(e.target.value) };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Banheiros</label>
                      <input
                        type="number"
                        value={slide.baths}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, baths: Number(e.target.value) };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Área (m²)</label>
                      <input
                        type="number"
                        value={slide.area}
                        onChange={e => {
                          const next = [...draft.heroSlides];
                          next[idx] = { ...slide, area: Number(e.target.value) };
                          setDraft({ ...draft, heroSlides: next });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2 border-t border-slate-100">
                    <img src={slide.image} alt={slide.title} className="w-20 h-14 object-cover rounded-xl border border-slate-200 shrink-0" />
                    <input
                      type="text"
                      value={slide.image}
                      onChange={e => {
                        const next = [...draft.heroSlides];
                        next[idx] = { ...slide, image: e.target.value };
                        setDraft({ ...draft, heroSlides: next });
                      }}
                      placeholder="URL ou código WebP da imagem"
                      className="flex-1 w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                    <label className="px-3.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#0d3d34] border border-emerald-200 rounded-xl text-xs font-bold cursor-pointer shrink-0">
                      {uploadingSlideIdx === idx ? 'Enviando...' : 'Trocar Foto'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => syncSlideImageUpload(idx, e.target.files)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Banners Promocionais */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">Banners Laterais (Promo)</h3>
                <p className="text-xs text-slate-500">Cartões de chamada rápida ao WhatsApp exibidos ao lado da capa.</p>
              </div>
              <button
                type="button"
                onClick={addPromoSlide}
                className="bg-[#0d3d34] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-amber-400" /> Adicionar Banner
              </button>
            </div>

            {draft.promoSlides.map((promo, idx) => (
              <div key={promo.id || idx} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Etiqueta superior"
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
                    placeholder="Texto do Botão (CTA)"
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
                  placeholder="Título do Banner"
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
                  placeholder="Descrição"
                  value={promo.description}
                  onChange={e => {
                    const next = [...draft.promoSlides];
                    next[idx] = { ...promo, description: e.target.value };
                    setDraft({ ...draft, promoSlides: next });
                  }}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nota abaixo do botão"
                    value={promo.subnote}
                    onChange={e => {
                      const next = [...draft.promoSlides];
                      next[idx] = { ...promo, subnote: e.target.value };
                      setDraft({ ...draft, promoSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Mensagem pré-preenchida do WhatsApp"
                    value={promo.whatsappMsg}
                    onChange={e => {
                      const next = [...draft.promoSlides];
                      next[idx] = { ...promo, whatsappMsg: e.target.value };
                      setDraft({ ...draft, promoSlides: next });
                    }}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm py-3 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-400" /> Salvar Alterações da Imobiliária na Vercel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
