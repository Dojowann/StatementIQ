export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("Use POST", { status: 405, headers: cors });
    try {
      const body = await request.json();
      const summary = body.summary || body;
      const system = "You are the explanation layer for a personal finance app. Do not recalculate safe-to-spend numbers. Explain the app calculator's results, risks, assumptions, and fix-first actions. Return strict JSON with keys: moneyStory, riskLevel, mainDrivers, fixFirst, watchNext, confidenceNote. Keep it practical, cautious, and plain-English. No legal, tax, or investment advice.";
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + env.OPENAI_API_KEY },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-4.1-mini",
          input: [
            { role: "system", content: system },
            { role: "user", content: JSON.stringify(summary) }
          ],
          text: { format: { type: "json_object" } }
        })
      });
      const data = await response.json();
      if (!response.ok) return new Response(JSON.stringify({ error: data }), { status: response.status, headers: { ...cors, "Content-Type": "application/json" } });
      const output = data.output_text || data.output?.flatMap(o => o.content || []).map(c => c.text || "").join("") || "{}";
      return new Response(output, { headers: { ...cors, "Content-Type": "application/json" } });
    } catch (error) {
      return new Response(JSON.stringify({ error: String(error?.message || error) }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
    }
  }
};