// GET /api/progress?learner=NAME&key=LIST  -> { counts, missed, updatedAt }
// PUT /api/progress { learner, key, counts, missed, updatedAt }
// The newest copy wins: an older update never overwrites a newer one.
import {
  json, error, cleanName, validProgressKey, progressPrefix, readBody,
  requireKV, MAX_WORDS,
} from "../_shared.js";

const EMPTY = { counts: {}, missed: [], updatedAt: 0 };

export async function onRequestGet({ request, env }) {
  const missingKV = requireKV(env);
  if (missingKV) return missingKV;
  const url = new URL(request.url);
  const learner = cleanName(url.searchParams.get("learner"));
  const key = url.searchParams.get("key");
  if (!learner || !validProgressKey(key)) return error("Bad learner or key");
  const stored = await env.PROGRESS.get(progressPrefix(learner) + key, "json");
  return json(stored || EMPTY);
}

export async function onRequestPut({ request, env }) {
  const missingKV = requireKV(env);
  if (missingKV) return missingKV;
  const body = await readBody(request);
  if (!body) return error("Bad or oversized request body");

  const learner = cleanName(body.learner);
  if (!learner || !validProgressKey(body.key)) return error("Bad learner or key");

  const { counts, missed, updatedAt } = body;
  if (!counts || typeof counts !== "object" || Array.isArray(counts)) {
    return error("counts must be an object");
  }
  const entries = Object.entries(counts);
  if (
    entries.length > MAX_WORDS ||
    !entries.every(([w, c]) => w.length <= 100 && Number.isInteger(c) && c >= 0 && c < 1000)
  ) {
    return error("Bad counts");
  }
  if (
    !Array.isArray(missed) ||
    missed.length > MAX_WORDS ||
    !missed.every((w) => typeof w === "string" && w.length <= 100)
  ) {
    return error("Bad missed list");
  }
  if (!Number.isFinite(updatedAt) || updatedAt <= 0) return error("Bad updatedAt");

  const kvKey = progressPrefix(learner) + body.key;
  const existing = await env.PROGRESS.get(kvKey, "json");
  if (existing && existing.updatedAt > updatedAt) {
    return json(existing); // a newer copy is already saved
  }
  const record = { counts, missed, updatedAt };
  await env.PROGRESS.put(kvKey, JSON.stringify(record));
  return json(record);
}
