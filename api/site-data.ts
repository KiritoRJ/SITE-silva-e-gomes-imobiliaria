import {
  isRedisConfigured,
  redisCommand,
  redisPipeline,
  verifyBearerSession,
} from './_lib/redis.js';

const PROPERTIES_KEY = 'sg:properties';
const SERVICES_KEY = 'sg:services';
const SETTINGS_KEY = 'sg:settings';

const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

const safeParse = <T>(raw: string | null): T | null => {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
};

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'GET') {
      if (!isRedisConfigured()) {
        return jsonResponse({ cloudEnabled: false });
      }

      try {
        const results = await redisCommand<(string | null)[]>([
          'MGET',
          PROPERTIES_KEY,
          SERVICES_KEY,
          SETTINGS_KEY,
        ]);

        const [rawProps, rawServices, rawSettings] = Array.isArray(results) ? results : [null, null, null];

        return jsonResponse({
          cloudEnabled: true,
          properties: safeParse(rawProps),
          services: safeParse(rawServices),
          settings: safeParse(rawSettings),
        });
      } catch (err) {
        console.error('Failed to read site data from Redis:', err);
        return jsonResponse({ error: 'Erro ao carregar dados do banco em nuvem.' }, 500);
      }
    }

    if (request.method === 'POST') {
      if (!isRedisConfigured()) {
        return jsonResponse({ error: 'Banco em nuvem não configurado.' }, 503);
      }

      try {
        const authorized = await verifyBearerSession(request);
        if (!authorized) {
          return jsonResponse({ error: 'Sessão administrativa inválida ou expirada. Entre novamente.' }, 401);
        }

        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          return jsonResponse({ error: 'JSON inválido.' }, 400);
        }

        const commands: (string | number)[][] = [];

        if ('properties' in body) {
          if (!Array.isArray(body.properties)) {
            return jsonResponse({ error: 'Lista de imóveis inválida.' }, 400);
          }
          commands.push(['SET', PROPERTIES_KEY, JSON.stringify(body.properties)]);
        }

        if ('services' in body) {
          if (!Array.isArray(body.services)) {
            return jsonResponse({ error: 'Lista de serviços inválida.' }, 400);
          }
          commands.push(['SET', SERVICES_KEY, JSON.stringify(body.services)]);
        }

        if ('settings' in body) {
          if (!body.settings || typeof body.settings !== 'object' || Array.isArray(body.settings)) {
            return jsonResponse({ error: 'Configurações inválidas.' }, 400);
          }
          commands.push(['SET', SETTINGS_KEY, JSON.stringify(body.settings)]);
        }

        if (commands.length === 0) {
          return jsonResponse({ error: 'Nenhum dado enviado para atualização.' }, 400);
        }

        await redisPipeline(commands);
        return jsonResponse({ ok: true });
      } catch (err) {
        console.error('Failed to save site data to Redis:', err);
        return jsonResponse({ error: 'Erro ao salvar dados no banco em nuvem.' }, 500);
      }
    }

    return jsonResponse({ error: 'Método não permitido.' }, 405);
  },
};
