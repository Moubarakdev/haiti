import { NextResponse } from 'next/server';
import { getRedis } from '@/lib/redis';

export async function GET() {
  const checks: Record<string, string> = { status: 'ok' };

  try {
    const redis = await getRedis();
    await redis.ping();
    checks.redis = 'ok';
  } catch {
    checks.redis = 'unavailable';
  }

  const allOk = Object.values(checks).every((v) => v === 'ok' || v === 'unavailable');
  return NextResponse.json(checks, { status: allOk ? 200 : 503 });
}
