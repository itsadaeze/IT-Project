type RateBucket = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const buckets = new Map<string, RateBucket>();

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "unknown";
  const userAgent = request.headers.get("user-agent") ?? "unknown";
  return `${forwardedFor}:${userAgent}`;
}

export function isRateLimited(request: Request): boolean {
  const now = Date.now();
  const key = getClientKey(request);
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (bucket.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  bucket.count += 1;
  buckets.set(key, bucket);
  return false;
}
