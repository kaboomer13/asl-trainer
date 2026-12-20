// Helpers shared by the progress-sync API. Data lives in the KV namespace
// bound to this Pages project as PROGRESS.

export const MAX_NAME_LENGTH = 40;
export const MAX_WORDS = 3000;
export const MAX_BODY_BYTES = 256 * 1024;
const PROGRESS_KEYS = /^(default|top1000)(_reverse)?$/;

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export function error(message, status = 400) {
  return json({ error: message }, status);
}

export function cleanName(name) {
  if (typeof name !== "string") return null;
  const trimmed = name.trim();
  if (!trimmed || trimmed.length > MAX_NAME_LENGTH) return null;
  return trimmed;
}

export function validProgressKey(key) {
  return typeof key === "string" && PROGRESS_KEYS.test(key);
}

// KV keys encode the learner name so names containing ":" stay separate.
export function progressPrefix(learner) {
  return `progress:${encodeURIComponent(learner)}:`;
}

export async function readBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function requireKV(env) {
  return env.PROGRESS ? null : error("Progress storage is not configured", 503);
}
