import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Download,
  Globe,
  Loader2,
  Lock,
  Save,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  ContabilidadeContent,
  ImobiliariaContent,
  PortalContent,
  Property,
  ServiceItem,
  SiteSettings,
} from '../types';
import { initialSettings } from '../data/initialData';
import {
  changeAdminPassword,
  exportAllDataJson,
  hasLocalAdminPassword,
  importAllDataJson,
  verifyAdminPassword,
} from '../utils/storage';
import { cloudChangePassword } from '../utils/cloudSync';
import { compressImageFile } from '../utils/imageCompressor';
import ImobiliariaAdminSection from './admin/ImobiliariaAdminSection';
import ContabilidadeAdminSection from './admin/ContabilidadeAdminSection';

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

type MainAdminTab = 'portal' | 'imobiliaria' | 'contabilidade' | 'security';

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
  onImportAllData,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<MainAdminTab>('portal');
  const [currentSettings, setCurrentSettings] = useState<SiteSettings>(settings);
  const [localToast, setLocalToast] = useState<string | null>(null);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  // Security & Backup state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [passNotice, setPassNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [jsonText, setJsonText] = useState('');
  const [backupMessage, setBackupMessage] = useState('');
  const [copiedCodeSuccess, setCopiedCodeSuccess] = useState(false);

  useEffect(() => {
    setCurrentSettings(settings);
  }, [settings]);

  if (!isOpen) return null;

  const portal: PortalContent = currentSettings.portal ?? initialSettings.portal!;
  const imobiliariaContent: ImobiliariaContent =
    currentSettings.imobiliariaContent ?? initialSettings.imobiliariaContent!;
  const contabilidadeContent: ContabilidadeContent =
    currentSettings.contabilidadeContent ?? initialSettings.contabilidadeContent!;

  const showToast = (msg: string) => {
    setLocalToast(msg);
    setTimeout(() => setLocalToast(null), 4000);
  };

  const handleSavePortalAndGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(currentSettings);
    showToast('Dados do Portal e da Empresa salvos com sucesso!');
  };

  const handleSaveImobiliaria = (nextImob: ImobiliariaContent, msg?: string) => {
    const updated: SiteSettings = { ...currentSettings, imobiliariaContent: nextImob };
    setCurrentSettings(updated);
    onUpdateSettings(updated);
    if (msg) showToast(msg);
  };

  const handleSaveContabilidade = (nextContab: ContabilidadeContent, msg?: string) => {
    const updated: SiteSettings = { ...currentSettings, contabilidadeContent: nextContab };
    setCurrentSettings(updated);
    onUpdateSettings(updated);
    if (msg) showToast(msg);
  };

  const handleLogoUpload = async (files: FileList | null) => {
    if (!files || !files[0]) return;
    setIsUploadingLogo(true);
    try {
      const res = await compressImageFile(files[0], 600, 600, 0.85);
      setCurrentSettings({ ...currentSettings, logoUrl: res.dataUrl });
    } catch {
      // ignore invalid file
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassNotice(null);

    if (newPassword.trim().length < 4) {
      setPassNotice({ type: 'error', text: 'A nova senha deve ter pelo menos 4 caracteres.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassNotice({ type: 'error', text: 'A confirmação da nova senha não coincide.' });
      return;
    }

    if (cloudEnabled) {
      if (!adminToken) {
        setPassNotice({ type: 'error', text: 'Sessão expirada. Entre novamente para alterar a senha.' });
        return;
      }
      setChangingPassword(true);
      const result = await cloudChangePassword(adminToken, currentPassword, newPassword.trim());
      setChangingPassword(false);

      if (result.ok) {
        setPassNotice({
          type: 'success',
          text: 'Senha de acesso alterada com sucesso! Use a nova senha no próximo login.',
        });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPassNotice({ type: 'error', text: result.error || 'Não foi possível alterar a senha.' });
      }
      return;
    }

    if (hasLocalAdminPassword() && !verifyAdminPassword(currentPassword)) {
      setPassNotice({ type: 'error', text: 'A senha atual está incorreta.' });
      return;
    }

    changeAdminPassword(newPassword.trim());
    setPassNotice({ type: 'success', text: 'Senha de acesso alterada com sucesso!' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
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
            ? 'Dados importados e salvos com sucesso!'
            : 'Dados aplicados localmente, mas houve falha ao enviar para o servidor.'
        );
        return;
      }
      const success = importAllDataJson(jsonText);
      if (success) {
        setBackupMessage('Dados importados! Atualizando site...');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        setBackupMessage('JSON inválido. Verifique o conteúdo.');
      }
    } catch {
      setBackupMessage('JSON inválido. Verifique o conteúdo.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[94vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        {/* Top Header */}
        <div className="bg-[#0d3d34] text-white px-4 sm:px-7 py-4 flex items-center justify-between shrink-0 border-b border-emerald-900/60">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-amber-400 text-[#0d3d34] rounded-xl flex items-center justify-center font-extrabold text-base shadow-sm shrink-0">
              SG
            </div>
            <div className="min-w-0">
              <h2 className="font-['Playfair_Display'] text-base sm:text-lg font-bold text-white flex items-center gap-2 truncate">
                <span className="truncate">Painel Administrativo</span>
                {cloudEnabled && (
                  <span className="inline-flex items-center gap-1 bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider shrink-0">
                    <Cloud className="w-3 h-3" /> Online
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-amber-200/90 font-medium truncate">
                Edite textos, serviços, imóveis, valores em R$ e fotos com atualização em tempo real
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="w-9 h-9 rounded-full bg-emerald-900/70 hover:bg-emerald-900 flex items-center justify-center text-amber-300 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Section Selector */}
        <div className="bg-[#f5f8f6] px-4 sm:px-7 py-2.5 border-b border-slate-200 flex gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('portal')}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'portal'
                ? 'bg-[#0d3d34] text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            <Globe className="w-4 h-4 text-amber-400" />
            Início & Empresa
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('imobiliaria')}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'imobiliaria'
                ? 'bg-[#0d3d34] text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4 text-amber-400" />
            Área Imobiliária ({properties.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('contabilidade')}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'contabilidade'
                ? 'bg-[#0d3d34] text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            <Calculator className="w-4 h-4 text-amber-400" />
            Área Contabilidade
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'security'
                ? 'bg-[#0d3d34] text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            <Lock className="w-4 h-4 text-amber-400" />
            Segurança & Backup
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-7 flex-1 overflow-y-auto space-y-5">
          {/* Cloud & Save Notifications */}
          {(cloudSyncNotice || localToast) && (
            <div className="space-y-2">
              {cloudSyncNotice && (
                <div
                  className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border ${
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
              {localToast && (
                <div className="p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border bg-amber-50 border-amber-200 text-amber-950">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{localToast}</span>
                </div>
              )}
            </div>
          )}

          {/* TAB 1: PORTAL DE ENTRADA & DADOS GERAIS */}
          {activeTab === 'portal' && (
            <form onSubmit={handleSavePortalAndGeneral} className="space-y-6">
              {/* Portal Selector Box */}
              <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-600" /> Tela Inicial (Escolha de Área)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Slogan principal e textos dos dois botões iniciais (Imobiliária e Contabilidade).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Etiqueta Superior</label>
                    <input
                      type="text"
                      value={portal.kicker}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, kicker: e.target.value },
                        })
                      }
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Slogan (Linha 1)</label>
                    <input
                      type="text"
                      value={portal.sloganPrefix}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, sloganPrefix: e.target.value },
                        })
                      }
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Slogan Destaque (Dourado)</label>
                    <input
                      type="text"
                      value={portal.sloganHighlight}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, sloganHighlight: e.target.value },
                        })
                      }
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-amber-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                    <span className="text-[11px] font-extrabold uppercase text-[#0d3d34]">Botão 01 — Imobiliária</span>
                    <input
                      type="text"
                      placeholder="Título"
                      value={portal.imobiliariaTitle}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, imobiliariaTitle: e.target.value },
                        })
                      }
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                    />
                    <input
                      type="text"
                      placeholder="Subtítulo curto"
                      value={portal.imobiliariaSubtitle}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, imobiliariaSubtitle: e.target.value },
                        })
                      }
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2.5">
                    <span className="text-[11px] font-extrabold uppercase text-amber-700">Botão 02 — Contabilidade</span>
                    <input
                      type="text"
                      placeholder="Título"
                      value={portal.contabilidadeTitle}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, contabilidadeTitle: e.target.value },
                        })
                      }
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                    />
                    <input
                      type="text"
                      placeholder="Subtítulo curto"
                      value={portal.contabilidadeSubtitle}
                      onChange={e =>
                        setCurrentSettings({
                          ...currentSettings,
                          portal: { ...portal, contabilidadeSubtitle: e.target.value },
                        })
                      }
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Company Info */}
              <div className="bg-slate-50 p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4">
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-slate-900">Dados Gerais & Contatos</h3>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                  {currentSettings.logoUrl && (
                    <img
                      src={currentSettings.logoUrl}
                      alt={currentSettings.companyName}
                      className="w-16 h-16 rounded-xl object-contain border border-slate-200 bg-white p-1 shrink-0"
                    />
                  )}
                  <div className="flex-1 w-full space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase">Logotipo (URL ou Upload)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={currentSettings.logoUrl}
                        onChange={e => setCurrentSettings({ ...currentSettings, logoUrl: e.target.value })}
                        className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                      <label className="px-3.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#0d3d34] border border-emerald-200 rounded-xl text-xs font-bold cursor-pointer shrink-0">
                        {isUploadingLogo ? 'Enviando...' : 'Subir Logo'}
                        <input type="file" accept="image/*" onChange={e => handleLogoUpload(e.target.files)} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nome da Empresa</label>
                    <input
                      type="text"
                      value={currentSettings.companyName}
                      onChange={e => setCurrentSettings({ ...currentSettings, companyName: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subtítulo Institucional</label>
                    <input
                      type="text"
                      value={currentSettings.tagline}
                      onChange={e => setCurrentSettings({ ...currentSettings, tagline: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp 1 (Principal)</label>
                    <input
                      type="text"
                      value={currentSettings.phones[0] || ''}
                      onChange={e => {
                        const phones = [...currentSettings.phones];
                        phones[0] = e.target.value;
                        setCurrentSettings({ ...currentSettings, phones });
                      }}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp 2</label>
                    <input
                      type="text"
                      value={currentSettings.phones[1] || ''}
                      onChange={e => {
                        const phones = [...currentSettings.phones];
                        phones[1] = e.target.value;
                        setCurrentSettings({ ...currentSettings, phones });
                      }}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">E-mail Comercial</label>
                    <input
                      type="email"
                      value={currentSettings.email}
                      onChange={e => setCurrentSettings({ ...currentSettings, email: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Endereço Sede (Belém)</label>
                  <input
                    type="text"
                    value={currentSettings.address}
                    onChange={e => setCurrentSettings({ ...currentSettings, address: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Texto Institucional "Sobre Nós"</label>
                  <textarea
                    rows={3}
                    value={currentSettings.aboutText}
                    onChange={e => setCurrentSettings({ ...currentSettings, aboutText: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-6 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Save className="w-4 h-4 text-amber-400" /> Salvar Portal & Empresa
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: ÁREA IMOBILIÁRIA */}
          {activeTab === 'imobiliaria' && (
            <ImobiliariaAdminSection
              properties={properties}
              services={services}
              content={imobiliariaContent}
              onUpdateProperties={onUpdateProperties}
              onUpdateServices={onUpdateServices}
              onSaveContent={handleSaveImobiliaria}
            />
          )}

          {/* TAB 3: ÁREA CONTABILIDADE */}
          {activeTab === 'contabilidade' && (
            <ContabilidadeAdminSection
              services={services}
              content={contabilidadeContent}
              onUpdateServices={onUpdateServices}
              onSaveContent={handleSaveContabilidade}
            />
          )}

          {/* TAB 4: SEGURANÇA & BACKUP */}
          {activeTab === 'security' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Security Panel */}
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                <div className="flex items-center gap-2 text-[#0d3d34]">
                  <Lock className="w-5 h-5 text-amber-600" />
                  <h3 className="font-['Playfair_Display'] text-xl font-bold">Alterar Senha de Acesso</h3>
                </div>
                <p className="text-xs text-slate-500">
                  Atualize a senha utilizada para acessar o painel administrativo do site.
                </p>

                <form onSubmit={handleChangePassword} className="space-y-4">
                  {passNotice && (
                    <div
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                        passNotice.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-800'
                      }`}
                    >
                      {passNotice.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                      <span>{passNotice.text}</span>
                    </div>
                  )}

                  {(cloudEnabled || hasLocalAdminPassword()) && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Senha Atual</label>
                      <input
                        type="password"
                        required
                        placeholder="Digite a senha atual"
                        value={currentPassword}
                        onChange={e => setCurrentPassword(e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                      />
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
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Confirmar Nova Senha</label>
                    <input
                      type="password"
                      required
                      placeholder="Repita a nova senha"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={changingPassword}
                    className="bg-[#0d3d34] hover:bg-[#134e48] disabled:opacity-60 text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    {changingPassword ? (
                      <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                    ) : (
                      <Lock className="w-4 h-4 text-amber-400" />
                    )}
                    Salvar Nova Senha
                  </button>
                </form>
              </div>

              {/* Backup JSON Panel */}
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                <div className="flex items-center gap-2 text-[#0d3d34]">
                  <Download className="w-5 h-5 text-amber-600" />
                  <h3 className="font-['Playfair_Display'] text-xl font-bold">Backup & Restauração (JSON)</h3>
                </div>
                <p className="text-xs text-slate-500">
                  Exporte todas as informações, imóveis, fotos e textos contábeis em JSON ou restaure um backup salvo.
                </p>

                {backupMessage && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {backupMessage}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setJsonText(exportAllDataJson())}
                  className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-400" /> Gerar Backup JSON Completo
                </button>

                <textarea
                  rows={6}
                  placeholder="Clique acima para gerar o JSON ou cole um backup aqui..."
                  value={jsonText}
                  onChange={e => setJsonText(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl font-mono text-xs"
                />

                {jsonText && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(jsonText);
                        setCopiedCodeSuccess(true);
                        setTimeout(() => setCopiedCodeSuccess(false), 2500);
                      }}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedCodeSuccess ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copiedCodeSuccess ? 'Copiado!' : 'Copiar JSON'}
                    </button>
                    <button
                      type="button"
                      onClick={handleImport}
                      className="bg-[#0d3d34] hover:bg-[#134e48] text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-amber-400" /> Restaurar Backup
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
