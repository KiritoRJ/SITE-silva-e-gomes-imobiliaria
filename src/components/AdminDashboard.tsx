import { useEffect, useState, useRef } from 'react';
import { 
  X, Building2, Calculator, Settings as SettingsIcon, Lock, Download, Upload, 
  Plus, Trash2, Edit2, Save, CheckCircle2, UploadCloud, Copy, Check, Star, 
  ArrowUp, ArrowDown, Image as ImageIcon, Loader2, Sparkles, AlertCircle, Cloud 
} from 'lucide-react';
import { Property, ServiceItem, SiteSettings } from '../types';
import { changeAdminPassword, exportAllDataJson, importAllDataJson } from '../utils/storage';
import { compressImageFile } from '../utils/imageCompressor';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  services: ServiceItem[];
  settings: SiteSettings;
  cloudEnabled?: boolean;
  adminToken?: string | null;
  cloudSyncNotice?: { type: 'success' | 'error'; text: string } | null;
  onUpdateProperties: (props: Property[]) => void;
  onUpdateServices: (servs: ServiceItem[]) => void;
  onUpdateSettings: (setts: SiteSettings) => void;
  onImportAllData?: (data: {
    properties?: Property[];
    services?: ServiceItem[];
    settings?: SiteSettings;
  }) => Promise<boolean>;
}

export default function AdminDashboard({
  isOpen,
  onClose,
  properties,
  services,
  settings,
  cloudEnabled = false,
  adminToken = null,
  cloudSyncNotice = null,
  onUpdateProperties,
  onUpdateServices,
  onUpdateSettings,
  onImportAllData
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'properties' | 'services' | 'settings' | 'security' | 'backup'>('properties');
  
  // Property Editing State
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [confirmDeletePropertyId, setConfirmDeletePropertyId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [urlInput, setUrlInput] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Service Editing State
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);
  const [newFeatureInput, setNewFeatureInput] = useState('');

  // Settings State
  const [currentSettings, setCurrentSettings] = useState<SiteSettings>(settings);
  const [settingsMessage, setSettingsMessage] = useState<string | null>(null);

  useEffect(() => {
    setCurrentSettings(settings);
  }, [settings]);

  // Password State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passMessage, setPassMessage] = useState('');

  // Backup State
  const [jsonText, setJsonText] = useState('');
  const [backupMessage, setBackupMessage] = useState('');
  const [copiedCodeSuccess, setCopiedCodeSuccess] = useState(false);

  if (!isOpen) return null;

  // Image Upload & Conversion Handlers
  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0 || !editingProperty) return;

    setIsUploading(true);
    setUploadFeedback(null);

    const newCodes: string[] = [];
    let totalOriginalKb = 0;
    let totalCompressedKb = 0;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) continue;

        // Compress and convert to lightweight WebP base64 code
        const result = await compressImageFile(file, 1200, 1200, 0.8);
        newCodes.push(result.dataUrl);
        totalOriginalKb += result.originalSizeKb;
        totalCompressedKb += result.compressedSizeKb;
      }

      if (newCodes.length > 0) {
        const updatedImages = [...editingProperty.imageUrls, ...newCodes];
        setEditingProperty({ ...editingProperty, imageUrls: updatedImages });
        
        const savingsPercent = Math.round(((totalOriginalKb - totalCompressedKb) / (totalOriginalKb || 1)) * 100);
        setUploadFeedback(
          `${newCodes.length} foto(s) convertida(s) com sucesso em formato leve WebP e salva(s) como código! Redução: ${totalOriginalKb} KB → ${totalCompressedKb} KB (${savingsPercent > 0 ? `-${savingsPercent}%` : 'otimizado'}).`
        );
      }
    } catch (err) {
      console.error('Erro na compressão:', err);
      setUploadFeedback('Erro ao converter imagem. Tente novamente.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddUrlImage = () => {
    if (!urlInput.trim() || !editingProperty) return;
    setEditingProperty({
      ...editingProperty,
      imageUrls: [...editingProperty.imageUrls, urlInput.trim()]
    });
    setUrlInput('');
  };

  const handleRemovePhoto = (index: number) => {
    if (!editingProperty) return;
    if (editingProperty.imageUrls.length <= 1) {
      setUploadFeedback('O imóvel precisa ter pelo menos 1 foto.');
      return;
    }
    const filtered = editingProperty.imageUrls.filter((_, idx) => idx !== index);
    setEditingProperty({ ...editingProperty, imageUrls: filtered });
  };

  const handleSetCoverPhoto = (index: number) => {
    if (!editingProperty) return;
    const urls = [...editingProperty.imageUrls];
    const [selected] = urls.splice(index, 1);
    urls.unshift(selected); // Put at index 0 as cover photo
    setEditingProperty({ ...editingProperty, imageUrls: urls });
  };

  const handleMovePhoto = (from: number, to: number) => {
    if (!editingProperty || to < 0 || to >= editingProperty.imageUrls.length) return;
    const urls = [...editingProperty.imageUrls];
    const [moved] = urls.splice(from, 1);
    urls.splice(to, 0, moved);
    setEditingProperty({ ...editingProperty, imageUrls: urls });
  };

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 3000);
  };

  // Property Handlers
  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    if (editingProperty.imageUrls.length === 0) {
      setUploadFeedback('Por favor, adicione pelo menos uma foto ao imóvel.');
      return;
    }

    const exists = properties.some(p => p.id === editingProperty.id);
    let updated: Property[];
    if (exists) {
      updated = properties.map(p => p.id === editingProperty.id ? editingProperty : p);
    } else {
      updated = [editingProperty, ...properties];
    }
    onUpdateProperties(updated);
    setEditingProperty(null);
    setIsAddingProperty(false);
  };

  const handleDeleteProperty = (id: string) => {
    const updated = properties.filter(p => p.id !== id);
    onUpdateProperties(updated);
    setConfirmDeletePropertyId(null);
  };

  const handleNewProperty = () => {
    setEditingProperty({
      id: 'prop-' + Date.now(),
      code: 'SG-' + Math.floor(100 + Math.random() * 900),
      title: 'Novo Imóvel Silva e Gomes',
      type: 'Casa',
      status: 'Venda',
      price: 1200000,
      bedrooms: 3,
      bathrooms: 3,
      area: 250,
      location: 'Umarizal, Belém - PA',
      description: 'Espetacular residência com excelente localização, acabamentos refinados, segurança completa e documentação 100% regularizada pela Silva e Gomes.',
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

    const cleanedService: ServiceItem = {
      ...editingService,
      title: editingService.title.trim(),
      description: editingService.description.trim(),
      features: editingService.features.map(f => f.trim()).filter(Boolean)
    };

    const exists = services.some(s => s.id === cleanedService.id);
    const updated = exists
      ? services.map(s => (s.id === cleanedService.id ? cleanedService : s))
      : [...services, cleanedService];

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
      features: []
    });
    setIsAddingService(true);
    setConfirmDeleteServiceId(null);
    setNewFeatureInput('');
  };

  const handleDeleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    onUpdateServices(updated);
    setConfirmDeleteServiceId(null);
  };

  const handleAddServiceFeature = () => {
    if (!editingService || !newFeatureInput.trim()) return;
    setEditingService({
      ...editingService,
      features: [...editingService.features, newFeatureInput.trim()]
    });
    setNewFeatureInput('');
  };

  const handleRemoveServiceFeature = (index: number) => {
    if (!editingService) return;
    setEditingService({
      ...editingService,
      features: editingService.features.filter((_, idx) => idx !== index)
    });
  };

  // Settings Handlers
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(currentSettings);
    setSettingsMessage('Configurações salvas com sucesso!');
    setTimeout(() => setSettingsMessage(null), 4000);
  };

  // Password Handler (Local preview only when cloudEnabled is false)
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (cloudEnabled) {
      setPassMessage('A senha é gerenciada diretamente pela variável ADMIN_PASSWORD na Vercel.');
      return;
    }
    if (newPassword.length < 4) {
      setPassMessage('A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassMessage('As senhas não coincidem.');
      return;
    }

    changeAdminPassword(newPassword);
    setPassMessage('Senha local alterada com sucesso!');
    setNewPassword('');
    setConfirmPassword('');
  };

  // Backup Handlers
  const handleExport = () => {
    const json = exportAllDataJson();
    setJsonText(json);
  };

  const handleImport = async () => {
    try {
      const parsed = JSON.parse(jsonText) as {
        properties?: Property[];
        services?: ServiceItem[];
        settings?: SiteSettings;
      };
      if (cloudEnabled && onImportAllData) {
        const synced = await onImportAllData(parsed);
        setBackupMessage(
          synced
            ? 'Dados importados e salvos na nuvem com sucesso!'
            : 'Dados aplicados localmente, mas houve falha ao enviar para a nuvem.'
        );
        return;
      }
      const success = importAllDataJson(jsonText);
      if (success) {
        setBackupMessage('Dados importados com sucesso! Atualizando aplicação...');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        setBackupMessage('Erro ao importar JSON. Verifique o formato do texto colado.');
      }
    } catch {
      setBackupMessage('Erro ao importar JSON. Verifique o formato do texto colado.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Header matching logo colors */}
        <div className="bg-[#0d3d34] text-white px-6 sm:px-8 py-5 flex items-center justify-between sticky top-0 z-20 border-b border-emerald-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 text-[#0d3d34] rounded-xl flex items-center justify-center font-bold text-lg shadow-sm">
              SG
            </div>
            <div>
              <h2 className="font-['Playfair_Display'] text-lg font-bold text-white flex items-center gap-2">
                <span>Painel Administrativo Silva & Gomes</span>
                {cloudEnabled && (
                  <span className="inline-flex items-center gap-1 bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider">
                    <Cloud className="w-3 h-3" /> Nuvem Ativa
                  </span>
                )}
              </h2>
              <p className="text-xs text-amber-200/90 font-medium">
                {cloudEnabled
                  ? 'Alterações salvas automaticamente na nuvem para todos os visitantes do site'
                  : 'Gestão de Imóveis, Fotos Leves em Código e Serviços (Modo Local)'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-emerald-900/60 hover:bg-emerald-900 flex items-center justify-center text-amber-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-[#f5f8f6] px-6 py-3 border-b border-slate-200 flex flex-wrap gap-2">
          <button
            onClick={() => { setActiveTab('properties'); setEditingProperty(null); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'properties' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Building2 className="w-4 h-4 text-amber-400" /> Imóveis & Fotos ({properties.length})
          </button>
          <button
            onClick={() => { setActiveTab('services'); setEditingService(null); setIsAddingService(false); setConfirmDeleteServiceId(null); }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'services' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Calculator className="w-4 h-4 text-amber-400" /> Serviços ({services.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'settings' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <SettingsIcon className="w-4 h-4 text-amber-400" /> Configurações do Site
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'security' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Lock className="w-4 h-4 text-amber-400" /> Segurança & Senha
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'backup' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Download className="w-4 h-4 text-amber-400" /> Backup & GitHub
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          {cloudSyncNotice && (
            <div
              className={`mb-6 p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border ${
                cloudSyncNotice.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {cloudSyncNotice.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{cloudSyncNotice.text}</span>
            </div>
          )}
          
          {/* TAB 1: PROPERTIES (CATALOG & PHOTO UPLOAD) */}
          {activeTab === 'properties' && (
            <div className="space-y-6">
              {!editingProperty ? (
                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Catálogo de Imóveis</h3>
                      <p className="text-xs text-slate-500">Adicione novos anúncios, faça upload de fotos leves em código e altere preços instantaneamente.</p>
                    </div>
                    <button
                      onClick={handleNewProperty}
                      className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm self-start sm:self-auto"
                    >
                      <Plus className="w-4 h-4 text-amber-400" /> Cadastrar Novo Imóvel
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {properties.map(property => (
                      <div key={property.id} className="bg-slate-50 hover:bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                          <img 
                            src={property.imageUrls[0]} 
                            alt={property.title} 
                            className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-xs" 
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#0d3d34] bg-emerald-100/80 px-2.5 py-0.5 rounded-lg">{property.code}</span>
                              <span className="text-xs font-bold text-slate-500 uppercase">{property.status} • {property.type}</span>
                              <span className="text-[11px] text-slate-400">({property.imageUrls.length} fotos)</span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm mt-1">{property.title}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">{property.location}</p>
                            <p className="text-xs font-extrabold text-[#0d3d34] mt-1">
                              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(property.price)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                          <button
                            onClick={() => { setEditingProperty(property); setIsAddingProperty(false); setConfirmDeletePropertyId(null); setUploadFeedback(null); }}
                            className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-amber-300" /> Editar & Fotos
                          </button>

                          {confirmDeletePropertyId === property.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleDeleteProperty(property.id)}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                              >
                                Confirmar
                              </button>
                              <button
                                onClick={() => setConfirmDeletePropertyId(null)}
                                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-2.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeletePropertyId(property.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Excluir
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* EDIT OR ADD PROPERTY FORM WITH PHOTO UPLOAD */
                <form onSubmit={handleSaveProperty} className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-8">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">
                        {isAddingProperty ? 'Cadastrar Novo Anúncio' : `Editar Imóvel: ${editingProperty.code}`}
                      </h3>
                      <p className="text-xs text-slate-500">Altere dados, valores e faça upload das fotos convertidas em formato leve.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingProperty(null)}
                      className="text-slate-600 hover:text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-200"
                    >
                      ← Voltar à lista
                    </button>
                  </div>

                  {/* ============================================================ */}
                  {/* PHOTO UPLOAD & CODE CONVERTER SECTION (MAIN USER REQUEST) */}
                  {/* ============================================================ */}
                  <div className="bg-white p-6 rounded-3xl border-2 border-emerald-950/10 shadow-sm space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d3d34] uppercase tracking-wider mb-1">
                          <UploadCloud className="w-4 h-4 text-amber-600" /> Upload e Gestão de Fotos do Imóvel
                        </div>
                        <h4 className="text-base font-bold text-slate-900">Fotos Salvas como Código Leve (WebP)</h4>
                        <p className="text-xs text-slate-500">
                          Faça upload direto do computador ou celular. As fotos são automaticamente redimensionadas e convertidas para código leve em base64.
                        </p>
                      </div>

                      <span className="text-xs font-bold bg-emerald-50 text-[#0d3d34] border border-emerald-200 px-3 py-1 rounded-full self-start">
                        {editingProperty.imageUrls.length} foto(s) no anúncio
                      </span>
                    </div>

                    {/* Upload Drag & Drop Area */}
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#0d3d34]/30 hover:border-[#0d3d34] bg-emerald-50/30 hover:bg-emerald-50/70 rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all group"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={(e) => handleFilesSelected(e.target.files)}
                        multiple 
                        accept="image/png, image/jpeg, image/jpg, image/webp, image/heic"
                        className="hidden" 
                      />

                      <div className="w-14 h-14 bg-white text-[#0d3d34] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm border border-emerald-900/10 group-hover:scale-110 transition-transform">
                        {isUploading ? (
                          <Loader2 className="w-7 h-7 animate-spin text-amber-600" />
                        ) : (
                          <UploadCloud className="w-7 h-7 text-[#0d3d34]" />
                        )}
                      </div>

                      <p className="text-sm font-bold text-slate-800">
                        {isUploading ? 'Convertendo e compactando imagens...' : 'Clique para selecionar fotos ou arraste arquivos aqui'}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Formatos aceitos: JPG, PNG, WebP (selecione 1 ou várias fotos de uma vez).
                      </p>
                    </div>

                    {/* Upload Feedback */}
                    {uploadFeedback && (
                      <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>{uploadFeedback}</span>
                      </div>
                    )}

                    {/* URL or Direct Code Option */}
                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        placeholder="Ou cole uma URL externa / código base64..."
                        value={urlInput}
                        onChange={e => setUrlInput(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddUrlImage}
                        className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shrink-0 transition-colors"
                      >
                        + Adicionar por Link
                      </button>
                    </div>

                    {/* Current Photos Gallery Grid */}
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-700 uppercase">
                        Galeria de Fotos do Anúncio (a 1ª foto é a Capa):
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {editingProperty.imageUrls.map((imgUrl, index) => {
                          const isBase64 = imgUrl.startsWith('data:image/');
                          const isCover = index === 0;

                          return (
                            <div 
                              key={index} 
                              className={`relative bg-slate-50 rounded-2xl overflow-hidden border-2 transition-all p-2.5 flex flex-col justify-between ${isCover ? 'border-amber-500 shadow-md bg-amber-50/20' : 'border-slate-200'}`}
                            >
                              <div className="relative h-40 rounded-xl overflow-hidden bg-slate-900 mb-2">
                                <img src={imgUrl} alt={`Foto ${index + 1}`} className="w-full h-full object-cover" />
                                
                                {isCover && (
                                  <div className="absolute top-2 left-2 bg-amber-500 text-[#0d3d34] px-2.5 py-1 rounded-lg text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                                    <Star className="w-3 h-3 fill-current" /> FOTO DE CAPA
                                  </div>
                                )}

                                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-mono">
                                  #{index + 1}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-[11px] text-slate-500">
                                  <span className="font-semibold truncate max-w-[140px]">
                                    {isBase64 ? 'Código Leve (Base64 WebP)' : 'Link / Arquivo Local'}
                                  </span>
                                  {isBase64 && (
                                    <span className="text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5 rounded text-[10px]">
                                      Otimizada
                                    </span>
                                  )}
                                </div>

                                <div className="grid grid-cols-2 gap-1.5 pt-1">
                                  {!isCover && (
                                    <button
                                      type="button"
                                      onClick={() => handleSetCoverPhoto(index)}
                                      className="py-1.5 px-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors"
                                    >
                                      <Star className="w-3 h-3" /> Definir Capa
                                    </button>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => handleCopyCode(imgUrl, index)}
                                    title="Copiar código da foto"
                                    className="py-1.5 px-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors col-span-1"
                                  >
                                    {copiedIndex === index ? (
                                      <>
                                        <Check className="w-3 h-3 text-emerald-600" />
                                        <span>Copiado!</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        <span>Copiar Código</span>
                                      </>
                                    )}
                                  </button>

                                  <div className="flex gap-1 col-span-1">
                                    {index > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => handleMovePhoto(index, index - 1)}
                                        title="Mover para esquerda/cima"
                                        className="flex-1 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-[10px] flex items-center justify-center"
                                      >
                                        <ArrowUp className="w-3 h-3" />
                                      </button>
                                    )}
                                    {index < editingProperty.imageUrls.length - 1 && (
                                      <button
                                        type="button"
                                        onClick={() => handleMovePhoto(index, index + 1)}
                                        title="Mover para direita/baixo"
                                        className="flex-1 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-[10px] flex items-center justify-center"
                                      >
                                        <ArrowDown className="w-3 h-3" />
                                      </button>
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => handleRemovePhoto(index)}
                                    className="py-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors col-span-1"
                                  >
                                    <Trash2 className="w-3 h-3" /> Remover
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* General Info Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Código do Imóvel</label>
                      <input
                        type="text"
                        required
                        value={editingProperty.code}
                        onChange={e => setEditingProperty({ ...editingProperty, code: e.target.value })}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tipo de Imóvel</label>
                      <select
                        value={editingProperty.type}
                        onChange={e => setEditingProperty({ ...editingProperty, type: e.target.value as any })}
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
                        onChange={e => setEditingProperty({ ...editingProperty, status: e.target.value as any })}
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
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Preço (R$)</label>
                      <input
                        type="number"
                        required
                        value={editingProperty.price}
                        onChange={e => setEditingProperty({ ...editingProperty, price: Number(e.target.value) })}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-[#0d3d34]"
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
                      className="px-5 py-3 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-2xl bg-[#0d3d34] hover:bg-[#134e48] text-white font-bold text-xs flex items-center gap-2 shadow-md"
                    >
                      <Save className="w-4 h-4 text-amber-400" /> Salvar Anúncio do Imóvel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              {!editingService ? (
                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Serviços Oferecidos</h3>
                      <p className="text-xs text-slate-500">Adicione novos serviços, edite títulos, descrições e diferenciais ou exclua itens existentes.</p>
                    </div>
                    <button
                      onClick={handleNewService}
                      className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm self-start sm:self-auto cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-amber-400" /> Cadastrar Novo Serviço
                    </button>
                  </div>

                  {services.length === 0 ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                      <p className="text-sm font-bold text-slate-700">Nenhum serviço cadastrado ainda.</p>
                      <button
                        onClick={handleNewService}
                        className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-amber-400" /> Adicionar Primeiro Serviço
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {services.map(service => (
                        <div key={service.id} className="bg-slate-50 hover:bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4 transition-all">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase ${service.category === 'contabilidade' ? 'bg-amber-100 text-amber-900 border border-amber-200' : 'bg-emerald-100 text-[#0d3d34] border border-emerald-200'}`}>
                                {service.category === 'contabilidade' ? 'Contabilidade' : 'Imobiliária'}
                              </span>
                              <span className="text-[11px] text-slate-400 font-medium">
                                {service.features.length} diferencial(is)
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-base">{service.title}</h4>
                            <p className="text-xs text-slate-600 mt-1 line-clamp-2">{service.description}</p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/80">
                            <button
                              onClick={() => { setEditingService(service); setIsAddingService(false); setConfirmDeleteServiceId(null); setNewFeatureInput(''); }}
                              className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                            >
                              <Edit2 className="w-3.5 h-3.5 text-amber-300" /> Editar Serviço
                            </button>

                            {confirmDeleteServiceId === service.id ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleDeleteService(service.id)}
                                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                                >
                                  Confirmar
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteServiceId(null)}
                                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-2.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteServiceId(service.id)}
                                className="bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Excluir
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSaveService} className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900">
                        {isAddingService ? 'Cadastrar Novo Serviço' : `Editar Serviço: ${editingService.title}`}
                      </h3>
                      <p className="text-xs text-slate-500">Defina a categoria, ícone, descrição e os principais diferenciais do serviço.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setEditingService(null); setIsAddingService(false); }}
                      className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg bg-slate-200 cursor-pointer"
                    >
                      ← Voltar à lista
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Categoria</label>
                      <select
                        value={editingService.category}
                        onChange={e => setEditingService({ ...editingService, category: e.target.value as ServiceItem['category'] })}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                      >
                        <option value="imobiliaria">Imobiliária</option>
                        <option value="contabilidade">Contabilidade</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ícone do Card</label>
                      <select
                        value={editingService.iconName}
                        onChange={e => setEditingService({ ...editingService, iconName: e.target.value })}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                      >
                        <option value="Home">Casa / Residencial</option>
                        <option value="Key">Chave / Compra & Locação</option>
                        <option value="FileText">Documento / Regularização</option>
                        <option value="Building2">Prédio / Imóvel & Empresa</option>
                        <option value="Calculator">Calculadora / Contábil & Fiscal</option>
                        <option value="Users">Pessoas / Trabalhista & Gestão</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título do Serviço</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Assessoria Jurídica Imobiliária"
                      value={editingService.title}
                      onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Descrição</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Descreva os benefícios e como o serviço funciona para o cliente..."
                      value={editingService.description}
                      onChange={e => setEditingService({ ...editingService, description: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Diferenciais / Itens Inclusos</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: Análise documental completa"
                        value={newFeatureInput}
                        onChange={e => setNewFeatureInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddServiceFeature();
                          }
                        }}
                        className="flex-1 p-3 bg-white border border-slate-200 rounded-xl text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddServiceFeature}
                        className="px-4 py-3 bg-[#0d3d34] hover:bg-[#134e48] text-white rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-amber-400" /> Adicionar
                      </button>
                    </div>

                    {editingService.features.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {editingService.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
                            <span className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                              {feat}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveServiceFeature(idx)}
                              className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                              title="Remover item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => { setEditingService(null); setIsAddingService(false); }}
                      className="px-5 py-3 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-2xl bg-[#0d3d34] hover:bg-[#134e48] text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <Save className="w-4 h-4 text-amber-400" /> {isAddingService ? 'Cadastrar Serviço' : 'Salvar Serviço'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-2xl">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Configurações Gerais do Site</h3>
                <p className="text-xs text-slate-500">Altere telefones de WhatsApp, endereço, e-mail e textos principais.</p>
              </div>

              {settingsMessage && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {settingsMessage}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Título Hero</label>
                <input
                  type="text"
                  value={currentSettings.heroTitle}
                  onChange={e => setCurrentSettings({ ...currentSettings, heroTitle: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subtítulo Hero</label>
                <textarea
                  rows={2}
                  value={currentSettings.heroSubtitle}
                  onChange={e => setCurrentSettings({ ...currentSettings, heroSubtitle: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp 1 (Principal)</label>
                  <input
                    type="text"
                    value={currentSettings.phones[0]}
                    onChange={e => {
                      const phones = [...currentSettings.phones];
                      phones[0] = e.target.value;
                      setCurrentSettings({ ...currentSettings, phones });
                    }}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp 2</label>
                  <input
                    type="text"
                    value={currentSettings.phones[1]}
                    onChange={e => {
                      const phones = [...currentSettings.phones];
                      phones[1] = e.target.value;
                      setCurrentSettings({ ...currentSettings, phones });
                    }}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Endereço do Escritório</label>
                <input
                  type="text"
                  value={currentSettings.address}
                  onChange={e => setCurrentSettings({ ...currentSettings, address: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Texto "Sobre Nós"</label>
                <textarea
                  rows={4}
                  value={currentSettings.aboutText}
                  onChange={e => setCurrentSettings({ ...currentSettings, aboutText: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 shadow-md"
              >
                <Save className="w-4 h-4 text-amber-400" /> Salvar Configurações
              </button>
            </form>
          )}

          {/* TAB 4: SECURITY / CHANGE PASSWORD */}
          {activeTab === 'security' && (
            cloudEnabled ? (
              <div className="space-y-4 max-w-xl bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6">
                <div className="flex items-center gap-2.5 text-[#0d3d34]">
                  <Lock className="w-5 h-5 text-amber-600 shrink-0" />
                  <h3 className="font-['Playfair_Display'] text-xl font-bold">Senha Protegida na Vercel</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  A senha administrativa é validada diretamente pela variável <strong className="font-mono text-[#0d3d34]">ADMIN_PASSWORD</strong> configurada nas Environment Variables da Vercel.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Para alterar a senha de acesso, acesse o painel da Vercel em <strong>Settings → Environment Variables</strong>, edite o valor de <strong className="font-mono">ADMIN_PASSWORD</strong> e faça um novo <strong>Redeploy</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleChangePassword} className="space-y-6 max-w-md">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Segurança & Senha Local</h3>
                  <p className="text-xs text-slate-500">Altere a senha local para testes fora da Vercel.</p>
                </div>

                {passMessage && (
                  <div className={`p-4 rounded-2xl text-xs font-semibold ${passMessage.includes('sucesso') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {passMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nova Senha</label>
                  <input
                    type="password"
                    required
                    placeholder="Mínimo 4 caracteres"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Confirme a Nova Senha</label>
                  <input
                    type="password"
                    required
                    placeholder="Repita a nova senha"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-amber-400" /> Atualizar Senha
                </button>
              </form>
            )
          )}

          {/* TAB 5: BACKUP & GITHUB DEPLOYMENT EXPORT */}
          {activeTab === 'backup' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Backup e Exportação para GitHub / Vercel</h3>
                <p className="text-xs text-slate-500">
                  Como o site não depende de banco de dados, todas as fotos convertidas e informações podem ser exportadas em código JSON para serem salvas diretamente no repositório GitHub ou restauradas no navegador.
                </p>
              </div>

              {backupMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {backupMessage}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleExport}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
                >
                  <Download className="w-4 h-4 text-amber-400" /> Gerar Código JSON com Fotos
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Código JSON dos Dados</label>
                <textarea
                  rows={8}
                  placeholder="Clique em 'Gerar Código JSON' acima ou cole um JSON aqui para restaurar..."
                  value={jsonText}
                  onChange={e => setJsonText(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                />
              </div>

              {jsonText && (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(jsonText);
                      setCopiedCodeSuccess(true);
                      setTimeout(() => setCopiedCodeSuccess(false), 3000);
                    }}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
                  >
                    {copiedCodeSuccess ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedCodeSuccess ? 'Código Copiado!' : 'Copiar Código JSON'}
                  </button>

                  <button
                    type="button"
                    onClick={handleImport}
                    className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md"
                  >
                    <Upload className="w-4 h-4 text-amber-400" /> Restaurar / Aplicar no Site
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
