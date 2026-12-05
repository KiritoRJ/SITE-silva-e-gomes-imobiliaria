import {
  extractBearerToken,
  generateSessionToken,
  hashPassword,
  isRedisConfigured,
  redisCommand,
  safeCompareSecret,
  verifyBearerSession,
  verifyPasswordHash,
} from './_lib/redis.js';

const SESSION_TTL_SECONDS = 86400; // 24 hours
const ADMIN_PASSWORD_HASH_KEY = 'sg:admin_password_hash';

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

async function verifyAdminCredential(password: string): Promise<{ ok: boolean; configured: boolean }> {
  const storedHash = await redisCommand<string | null>(['GET', ADMIN_PASSWORD_HASH_KEY]);
  if (storedHash) {
    return { ok: verifyPasswordHash(password, storedHash), configured: true };
  }

  const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
  if (!envPassword) {
    return { ok: false, configured: false };
  }

  return { ok: safeCompareSecret(password, envPassword), configured: true };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'GET') {
      const redisReady = isRedisConfigured();
      let hasCustomHash = false;
      if (redisReady) {
        try {
          hasCustomHash = Boolean(await redisCommand<string | null>(['GET', ADMIN_PASSWORD_HASH_KEY]));
        } catch {
          hasCustomHash = false;
        }
      }
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      return jsonResponse({
        cloudEnabled: redisReady,
        adminConfigured: hasCustomHash || Boolean(envPassword),
      });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Método não permitido.' }, 405);
    }

    if (!isRedisConfigured()) {
      return jsonResponse(
        { error: 'Armazenamento em nuvem não configurado neste ambiente.' },
        503
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: 'Requisição inválida.' }, 400);
    }

    const action = typeof body.action === 'string' ? body.action : '';

    try {
      if (action === 'login') {
        const username = typeof body.username === 'string' ? body.username.trim() : '';
        const password = typeof body.password === 'string' ? body.password : '';

        const auth = await verifyAdminCredential(password);
        if (!auth.configured) {
          return jsonResponse(
            { error: 'Nenhuma senha administrativa foi configurada no servidor.' },
            500
          );
        }

        if (username !== 'admin' || !password || !auth.ok) {
          return jsonResponse({ error: 'Usuário ou senha inválidos.' }, 401);
        }

        const token = generateSessionToken();
        await redisCommand(['SET', `sg:session:${token}`, '1', 'EX', SESSION_TTL_SECONDS]);
        return jsonResponse({ ok: true, token });
      }

      if (action === 'change_password') {
        const authorized = await verifyBearerSession(request);
        if (!authorized) {
          return jsonResponse({ error: 'Sessão inválida ou expirada. Faça login novamente.' }, 401);
        }

        const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
        const newPassword = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';

        if (!currentPassword) {
          return jsonResponse({ error: 'Informe a senha atual.' }, 400);
        }

        if (newPassword.length < 4) {
          return jsonResponse({ error: 'A nova senha deve ter pelo menos 4 caracteres.' }, 400);
        }

        const auth = await verifyAdminCredential(currentPassword);
        if (!auth.ok) {
          return jsonResponse({ error: 'A senha atual está incorreta.' }, 401);
        }

        const newHash = hashPassword(newPassword);
        await redisCommand(['SET', ADMIN_PASSWORD_HASH_KEY, newHash]);
        return jsonResponse({ ok: true });
      }

      if (action === 'logout') {
        const token = extractBearerToken(request);
        if (token) {
          await redisCommand(['DEL', `sg:session:${token}`]);
        }
        return jsonResponse({ ok: true });
      }

      return jsonResponse({ error: 'Ação não suportada.' }, 400);
    } catch (err) {
      console.error('Admin auth error:', err);
      return jsonResponse({ error: 'Erro interno ao processar autenticação.' }, 500);
    }
  },
};
