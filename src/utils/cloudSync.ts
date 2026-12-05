import { Property, ServiceItem, SiteSettings } from '../types';

export interface CloudSiteDataResponse {
  cloudEnabled: boolean;
  properties?: Property[] | null;
  services?: ServiceItem[] | null;
  settings?: SiteSettings | null;
}

export interface AdminAuthStatus {
  cloudEnabled: boolean;
  setupRequired: boolean;
  envManagedPassword?: boolean;
}

const isJsonResponse = (res: Response): boolean => {
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json');
};

export async function fetchCloudSiteData(): Promise<CloudSiteDataResponse> {
  try {
    const res = await fetch('/api/site-data', { cache: 'no-store' });
    if (!res.ok || !isJsonResponse(res)) {
      return { cloudEnabled: false };
    }
    const data = (await res.json()) as CloudSiteDataResponse;
    return data && data.cloudEnabled ? data : { cloudEnabled: false };
  } catch {
    return { cloudEnabled: false };
  }
}

export async function saveCloudSiteData(
  token: string,
  payload: {
    properties?: Property[];
    services?: ServiceItem[];
    settings?: SiteSettings;
  }
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/site-data', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!isJsonResponse(res)) {
      return { ok: false, error: 'Resposta inválida do servidor.' };
    }

    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || 'Erro ao salvar alterações na nuvem.' };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: 'Falha de conexão ao salvar alterações na nuvem.' };
  }
}

export async function fetchAdminAuthStatus(): Promise<AdminAuthStatus> {
  try {
    const res = await fetch('/api/admin-auth', { cache: 'no-store' });
    if (!res.ok || !isJsonResponse(res)) {
      return { cloudEnabled: false, setupRequired: false };
    }
    return (await res.json()) as AdminAuthStatus;
  } catch {
    return { cloudEnabled: false, setupRequired: false };
  }
}

export async function cloudAdminSetup(
  username: string,
  password: string
): Promise<{ ok: boolean; token?: string; error?: string }> {
  try {
    const res = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'setup', username, password }),
    });
    const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
    if (!res.ok || !data.ok || !data.token) {
      return { ok: false, error: data.error || 'Não foi possível configurar a senha.' };
    }
    return { ok: true, token: data.token };
  } catch {
    return { ok: false, error: 'Erro de conexão com o servidor.' };
  }
}

export async function cloudAdminLogin(
  username: string,
  password: string
): Promise<{ ok: boolean; token?: string; error?: string; setupRequired?: boolean }> {
  try {
    const res = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', username, password }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      token?: string;
      error?: string;
      setupRequired?: boolean;
    };
    if (!res.ok || !data.ok || !data.token) {
      return {
        ok: false,
        error: data.error || 'Usuário ou senha inválidos.',
        setupRequired: data.setupRequired,
      };
    }
    return { ok: true, token: data.token };
  } catch {
    return { ok: false, error: 'Erro de conexão com o servidor.' };
  }
}

export async function cloudAdminChangePassword(
  token: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ action: 'change-password', newPassword }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || 'Erro ao alterar senha.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Erro de conexão com o servidor.' };
  }
}

export async function cloudAdminLogout(token: string): Promise<void> {
  try {
    await fetch('/api/admin-auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ action: 'logout' }),
    });
  } catch {
    // Ignore logout network failure
  }
}
