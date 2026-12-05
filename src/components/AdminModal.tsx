import { useEffect, useState } from 'react';
import { X, ShieldCheck, Lock, User, AlertCircle, Loader2, Cloud } from 'lucide-react';
import { hasLocalAdminPassword, verifyAdminPassword } from '../utils/storage';
import { cloudAdminLogin, fetchAdminAuthStatus } from '../utils/cloudSync';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (token?: string) => void;
}

export default function AdminModal({ isOpen, onClose, onLoginSuccess }: AdminModalProps) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [cloudEnabled, setCloudEnabled] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setErrorMessage(null);
    setPassword('');
    setCheckingStatus(true);

    fetchAdminAuthStatus().then(status => {
      if (cancelled) return;
      setCloudEnabled(status.cloudEnabled);
      setAdminConfigured(status.adminConfigured);
      if (status.serverError) {
        setErrorMessage(status.serverError);
      } else if (status.cloudEnabled && !status.adminConfigured) {
        setErrorMessage(
          'A variável ADMIN_PASSWORD não está configurada para este ambiente na Vercel. Verifique Settings → Environment Variables.'
        );
      }
      setCheckingStatus(false);
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!cloudEnabled) {
      if (hasLocalAdminPassword() && username === 'admin' && verifyAdminPassword(password)) {
        setPassword('');
        onLoginSuccess();
        onClose();
      } else {
        setErrorMessage(
          'A senha administrativa é validada diretamente pelo servidor da Vercel (variável ADMIN_PASSWORD). Publique na Vercel para entrar.'
        );
      }
      return;
    }

    if (!adminConfigured) {
      setErrorMessage(
        'A variável ADMIN_PASSWORD não está configurada para este ambiente na Vercel.'
      );
      return;
    }

    setLoading(true);
    const res = await cloudAdminLogin(username, password);
    setLoading(false);

    if (res.ok && res.token) {
      setPassword('');
      onLoginSuccess(res.token);
      onClose();
    } else {
      setErrorMessage(res.error || 'Usuário ou senha inválidos.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[#0d3d34] text-amber-300 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
            <ShieldCheck className="w-7 h-7 text-amber-400" />
          </div>
          <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#0d3d34]">
            Acesso Administrativo
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Painel de gestão da Silva e Gomes para imóveis, fotos e serviços.
          </p>

          {cloudEnabled && (
            <div className="mt-3 bg-emerald-50 border border-emerald-200 py-1.5 px-3 rounded-xl text-[11px] text-[#0d3d34] font-semibold inline-flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5 text-emerald-700" />
              Modo Nuvem Ativo (Vercel / Upstash Redis)
            </div>
          )}
        </div>

        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-2xl flex items-center gap-2.5 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {checkingStatus ? (
          <div className="py-10 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-[#0d3d34]" />
            <span>Verificando conexão com o servidor...</span>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Usuário</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="password"
                  required
                  placeholder="Digite a senha da Vercel..."
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0d3d34] hover:bg-[#134e48] disabled:opacity-60 text-white py-4 rounded-2xl font-bold text-sm transition-all shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Entrar no Painel Admin
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
