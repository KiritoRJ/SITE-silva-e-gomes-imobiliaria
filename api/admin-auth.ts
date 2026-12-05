import {
  extractBearerToken,
  generateSessionToken,
  hashPassword,
  isRedisConfigured,
  redisCommand,
  safeCompareSecret,
  verifyBearerSession,
  verifyPasswordHash,
} from './_lib/redis';

const ADMIN_PASS_HASH_KEY = 'sg:admin_pass_hash';
const SESSION_TTL_SECONDS = 86400; // 24 hours

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

export async function GET(): Promise<Response> {
  if (!isRedisConfigured()) {
    return jsonResponse({ cloudEnabled: false, setupRequired: false });
  }

  try {
    const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
    if (envPassword) {
      return jsonResponse({ cloudEnabled: true, setupRequired: false, envManagedPassword: true });
    }

    const storedHash = await redisCommand<string | null>(['GET', ADMIN_PASS_HASH_KEY]);
    return jsonResponse({
      cloudEnabled: true,
      setupRequired: !storedHash,
      envManagedPassword: false,
    });
  } catch (err) {
    console.error('Auth status check failed:', err);
    return jsonResponse({ error: 'Erro ao verificar autenticação no servidor.' }, 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!isRedisConfigured()) {
    return jsonResponse({ error: 'Banco em nuvem Upstash Redis ainda não configurado.' }, 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Requisição inválida.' }, 400);
  }

  const action = typeof body.action === 'string' ? body.action : '';

  try {
    if (action === 'setup') {
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      if (envPassword) {
        return jsonResponse({ error: 'A senha já está configurada no servidor.' }, 409);
      }

      const username = typeof body.username === 'string' ? body.username.trim() : '';
      const password = typeof body.password === 'string' ? body.password : '';

      if (username !== 'admin') {
        return jsonResponse({ error: 'Usuário administrativo deve ser "admin".' }, 400);
      }
      if (password.length < 4 || password.length > 128) {
        return jsonResponse({ error: 'A senha deve ter entre 4 e 128 caracteres.' }, 400);
      }

      const hash = hashPassword(password);
      const setResult = await redisCommand<string | null>([
        'SET',
        ADMIN_PASS_HASH_KEY,
        hash,
        'NX',
      ]);

      if (setResult !== 'OK') {
        return jsonResponse({ error: 'A senha administrativa já foi definida anteriormente.' }, 409);
      }

      const token = generateSessionToken();
      await redisCommand(['SET', `sg:session:${token}`, '1', 'EX', SESSION_TTL_SECONDS]);
      return jsonResponse({ ok: true, token });
    }

    if (action === 'login') {
      const username = typeof body.username === 'string' ? body.username.trim() : '';
      const password = typeof body.password === 'string' ? body.password : '';

      if (username !== 'admin' || !password) {
        return jsonResponse({ error: 'Usuário ou senha inválidos.' }, 401);
      }

      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      let isValid = false;

      if (envPassword) {
        isValid = safeCompareSecret(password, envPassword);
      } else {
        const storedHash = await redisCommand<string | null>(['GET', ADMIN_PASS_HASH_KEY]);
        if (!storedHash) {
          return jsonResponse({ error: 'Configure a senha inicial do administrador primeiro.', setupRequired: true }, 400);
        }
        isValid = verifyPasswordHash(password, storedHash);
      }

      if (!isValid) {
        return jsonResponse({ error: 'Usuário ou senha inválidos.' }, 401);
      }

      const token = generateSessionToken();
      await redisCommand(['SET', `sg:session:${token}`, '1', 'EX', SESSION_TTL_SECONDS]);
      return jsonResponse({ ok: true, token });
    }

    if (action === 'change-password') {
      const authorized = await verifyBearerSession(request);
      if (!authorized) {
        return jsonResponse({ error: 'Sessão expirada ou não autorizada.' }, 401);
      }

      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      if (envPassword) {
        return jsonResponse(
          { error: 'A senha está configurada na variável ADMIN_PASSWORD da Vercel. Altere-a por lá.' },
          400
        );
      }

      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
      if (newPassword.length < 4 || newPassword.length > 128) {
        return jsonResponse({ error: 'A nova senha deve ter entre 4 e 128 caracteres.' }, 400);
      }

      const newHash = hashPassword(newPassword);
      await redisCommand(['SET', ADMIN_PASS_HASH_KEY, newHash]);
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
    return jsonResponse({ error: 'Erro interno na autenticação.' }, 500);
  }
}
