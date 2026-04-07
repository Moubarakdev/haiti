import { createClient } from 'redis';

const globalForRedis = globalThis as unknown as {
  redis: ReturnType<typeof createClient> | undefined;
};

function createRedisClient() {
  const client = createClient({
    url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    socket: { reconnectStrategy: (retries) => Math.min(retries * 100, 3000) },
  });
  client.on('error', (err) => console.error('[Redis] error:', err));
  return client;
}

export async function getRedis() {
  if (!globalForRedis.redis) {
    globalForRedis.redis = createRedisClient();
  }
  if (!globalForRedis.redis.isOpen) {
    await globalForRedis.redis.connect();
  }
  return globalForRedis.redis;
}

const RATE_LIMIT = 5;
const RATE_WINDOW_S = 60;
const NARRATION_TTL_S = 86_400; // 24h

export async function checkRateLimit(ip: string): Promise<boolean> {
  try {
    const redis = await getRedis();
    const key = `rl:narrate:${ip}`;
    const count = await redis.incr(key);
    if (count === 1) await redis.expire(key, RATE_WINDOW_S);
    return count > RATE_LIMIT;
  } catch {
    // Redis indisponible → on laisse passer (fail open)
    return false;
  }
}

export async function getCachedNarration(countryCode: string): Promise<string | null> {
  try {
    const redis = await getRedis();
    return redis.get(`narration:${countryCode}`);
  } catch {
    return null;
  }
}

export async function setCachedNarration(countryCode: string, payload: string): Promise<void> {
  try {
    const redis = await getRedis();
    await redis.setEx(`narration:${countryCode}`, NARRATION_TTL_S, payload);
  } catch {
    // cache write failure is non-fatal
  }
}
