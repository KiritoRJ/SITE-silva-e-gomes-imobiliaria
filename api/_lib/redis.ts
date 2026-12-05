import crypto from 'node:crypto';

const getRedisConfig = () => {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  return { url, token };
};

export const isRedisConfigured = (): boolean => {
  const { url, token } = getRedisConfig();
  return Boolean(url && token);
};

export async function redisCommand<T = unknown>(command: (string | number)[]): Promise<T> {
  const { url, token } = getRedisConfig();
  if (!url || !token) {
    throw new Error('Upstash Redis environment variables are not configured.');
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Redis command failed (${response.status}): ${text}`);
  }

  const json = (await response.json()) as { result?: T; error?: string };
  if (json.error) {
    throw new Error(json.error);
  }
  return json.result as T;
}

export async function redisPipeline<T = unknown[]>(commands: (string | number)[][]): Promise<T> {
  const { url, token } = getRedisConfig();
  if (!url || !token) {
    throw new Error('Upstash Redis environment variables are not configured.');
  }

  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Redis pipeline failed (${response.status}): ${text}`);
  }

  const json = (await response.json()) as Array<{ result?: unknown; error?: string }>;
  return json.map(item => {
    if (item.error) throw new Error(item.error);
    return item.result;
  }) as T;
}

export const hashPassword = (password: string): string => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
};

export const verifyPasswordHash = (password: string, stored: string): boolean => {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;

  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
};

export const safeCompareSecret = (input: string, expected: string): boolean => {
  const inputDigest = crypto.createHash('sha256').update(input).digest();
  const expectedDigest = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(inputDigest, expectedDigest);
};

export const generateSessionToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

export const extractBearerToken = (request: Request): string | null => {
  const auth = request.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  return token;
};

export const verifyBearerSession = async (request: Request): Promise<boolean> => {
  if (!isRedisConfigured()) return false;
  const token = extractBearerToken(request);
  if (!token) return false;

  const sessionVal = await redisCommand<string | null>(['GET', `sg:session:${token}`]);
  return sessionVal === '1';
};
