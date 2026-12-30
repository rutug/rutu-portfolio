// Counts attempts in this server's memory. Each serverless instance counts on its own, so this slows
// guessing down but is not a hard limit: add a rate-limit rule at the host (e.g. Vercel Firewall) too.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_KEYS = 5000;
const attempts = new Map();

/** Records an attempt for `key`. Returns 0 when allowed, otherwise the seconds to wait. */
export function hit(key, max) {
  const now = Date.now();
  let entry = attempts.get(key);

  if (!entry || entry.resetAt <= now) {
    if (attempts.size >= MAX_KEYS) {
      for (const [k, v] of attempts) if (v.resetAt <= now) attempts.delete(k);
      if (attempts.size >= MAX_KEYS) attempts.delete(attempts.keys().next().value);
    }
    entry = { count: 0, resetAt: now + WINDOW_MS };
    attempts.set(key, entry);
  }

  entry.count += 1;
  return entry.count > max ? Math.ceil((entry.resetAt - now) / 1000) : 0;
}

export function clear(key) {
  attempts.delete(key);
}
