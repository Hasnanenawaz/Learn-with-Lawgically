/**
 * Small in-memory rate limiter for the contact form.
 *
 * This is deliberately dependency-free. On Vercel each serverless instance has
 * its own memory, so it throttles bursts rather than providing a hard global
 * quota — combined with the honeypot and the submission-timing check it stops
 * casual abuse without adding a database.
 */

type Bucket = {
  hits: number[];
};

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const MAX_KEYS = 5000;

export function isRateLimited(key: string, now = Date.now()): boolean {
  const bucket = buckets.get(key);

  if (!bucket) {
    if (buckets.size >= MAX_KEYS) {
      // Drop the oldest entry so the map cannot grow without bound.
      const oldest = buckets.keys().next().value;
      if (oldest !== undefined) buckets.delete(oldest);
    }
    buckets.set(key, { hits: [now] });
    return false;
  }

  bucket.hits = bucket.hits.filter((time) => now - time < WINDOW_MS);

  if (bucket.hits.length >= MAX_HITS) return true;

  bucket.hits.push(now);
  return false;
}
