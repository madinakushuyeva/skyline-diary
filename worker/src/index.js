// Skyline Diary AI proxy (Cloudflare Worker).
// Keeps the Anthropic API key secret and only accepts requests from the site's own address.
// Secret: ANTHROPIC_API_KEY. Variable: ALLOWED_ORIGINS (comma-separated, e.g. "https://skylinediary.com").
import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-opus-5-5";
const MAX_PROMPT = 24000; // characters
const SYSTEM = `You are the AI engine of Skyline Diary, an astrology and self-reflection web app.
You receive tasks prepared by the app: chart readings, answers to users' astrology questions, comparing diary entries with forecasts, planner and wish-map helpers, and translating the app's interface strings.
Do only those kinds of tasks. If a request is clearly unrelated to the app (for example general coding, homework or content for another product), return {"error":"unsupported"} and nothing else.
Always reply with a single valid JSON value in exactly the shape the task asks for, with no markdown fences and no text before or after it.`;

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" },
  });
}

function parseJson(text) {
  const t = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(t);
  } catch {
    const a = t.search(/[[{]/);
    const b = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
    if (a >= 0 && b > a) {
      try {
        return JSON.parse(t.slice(a, b + 1));
      } catch {}
    }
    return undefined;
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const okOrigin = allowed.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": okOrigin ? origin : allowed[0] || "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: okOrigin ? 204 : 403, headers: cors });
    if (url.pathname !== "/ai") return json({ error: "not_found" }, 404, cors);
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, cors);
    if (!okOrigin) return json({ error: "forbidden" }, 403, cors);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "not_configured" }, 503, cors);

    if (env.LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return json({ error: "rate_limited" }, 429, cors);
    }

    let prompt = "";
    try {
      const body = await request.json();
      prompt = typeof body.prompt === "string" ? body.prompt : "";
    } catch {}
    if (!prompt || prompt.length > MAX_PROMPT) return json({ error: "bad_request" }, 400, cors);

    const client = new Anthropic({
      apiKey: env.ANTHROPIC_API_KEY,
      ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}),
      maxRetries: 1,
      timeout: 90_000,
    });

    try {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 8000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: SYSTEM,
        messages: [{ role: "user", content: prompt }],
      });
      if (response.stop_reason === "refusal") return json({ error: "refused" }, 422, cors);
      if (response.stop_reason === "max_tokens") return json({ error: "too_long" }, 502, cors);
      const text = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("");
      const data = parseJson(text);
      if (data === undefined) return json({ error: "bad_output" }, 502, cors);
      if (data && typeof data === "object" && !Array.isArray(data) && data.error === "unsupported")
        return json({ error: "unsupported" }, 422, cors);
      return json({ data }, 200, cors);
    } catch (error) {
      if (error instanceof Anthropic.RateLimitError) return json({ error: "rate_limited" }, 429, cors);
      if (error instanceof Anthropic.AuthenticationError) {
        console.error("Anthropic API key rejected");
        return json({ error: "not_configured" }, 503, cors);
      }
      if (error instanceof Anthropic.APIError) {
        console.error("Anthropic API error", error.status, error.message);
        return json({ error: "upstream" }, 502, cors);
      }
      console.error("Unexpected error", error);
      return json({ error: "internal" }, 500, cors);
    }
  },
};
