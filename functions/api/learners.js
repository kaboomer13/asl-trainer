// GET    /api/learners            -> { learners: [names] }
// POST   /api/learners { name }   adds a learner
// DELETE /api/learners?name=NAME  removes a learner and all their progress
import { json, error, cleanName, progressPrefix, readBody, requireKV } from "../_shared.js";

const LEARNERS_KEY = "learners";
const MAX_LEARNERS = 200;

async function getLearners(env) {
  return (await env.PROGRESS.get(LEARNERS_KEY, "json")) || [];
}

export async function onRequestGet({ env }) {
  const missingKV = requireKV(env);
  if (missingKV) return missingKV;
  return json({ learners: await getLearners(env) });
}

export async function onRequestPost({ request, env }) {
  const missingKV = requireKV(env);
  if (missingKV) return missingKV;
  const body = await readBody(request);
  const name = cleanName(body && body.name);
  if (!name) return error("Bad name");
  const learners = await getLearners(env);
  if (!learners.includes(name)) {
    if (learners.length >= MAX_LEARNERS) return error("Too many learners");
    learners.push(name);
    await env.PROGRESS.put(LEARNERS_KEY, JSON.stringify(learners));
  }
  return json({ learners });
}

export async function onRequestDelete({ request, env }) {
  const missingKV = requireKV(env);
  if (missingKV) return missingKV;
  const name = cleanName(new URL(request.url).searchParams.get("name"));
  if (!name) return error("Bad name");
  const learners = (await getLearners(env)).filter((n) => n !== name);
  await env.PROGRESS.put(LEARNERS_KEY, JSON.stringify(learners));
  const { keys } = await env.PROGRESS.list({ prefix: progressPrefix(name) });
  await Promise.all(keys.map((k) => env.PROGRESS.delete(k.name)));
  return json({ learners });
}
