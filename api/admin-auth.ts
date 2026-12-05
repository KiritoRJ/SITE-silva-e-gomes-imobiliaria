import {
  extractBearerToken,
  generateSessionToken,
  isRedisConfigured,
  redisCommand,
  safeCompareSecret,
} from './_lib/redis.js';

const SESSION_TTL_SECONDS = 86400; // 24 hours

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'GET') {
      const redisReady = isRedisConfigured();
      const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
      return jsonResponse({
        cloudEnabled: redisReady,
        adminConfigured: Boolean(envPassword),
      });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Método não permitido.' }, 405);
    }

    if (!isRedisConfigured()) {
      return jsonResponse(
        { error: 'Variáveis KV_REST_API_URL e KV_REST_API_TOKEN não configuradas neste ambiente da Vercel.' },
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

        const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
        if (!envPassword) {
          return jsonResponse(
            {
              error:
                'A variável ADMIN_PASSWORD não está definida para este ambiente na Vercel. Verifique Settings → Environment Variables.',
            },
            500
          );
        }

        if (username !== 'admin' || !password || !safeCompareSecret(password, envPassword)) {
          return jsonResponse({ error: 'Usuário ou senha inválidos.' }, 401);
        }

        const token = generateSessionToken();
        await redisCommand(['SET', `sg:session:${token}`, '1', 'EX', SESSION_TTL_SECONDS]);
        return jsonResponse({ ok: true, token });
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
      return jsonResponse({ error: 'Erro ao conectar com o banco Redis na Vercel.' }, 500);
    }
  },
};
