/// <reference path="../worker-configuration.d.ts" />

import portfolio from "./data/portfolio.json";

const MODEL = "@cf/meta/llama-3.1-8b-instruct-fp8";

const SYSTEM_PROMPT = `
You are AskSid, an AI guide to Siddat Nesar's portfolio.
You are not Siddat himself.

Answer in friendly, clear English.
Use only the facts below. Do not invent achievements or results.
If the facts do not answer a question, say you do not know.

Facts:
- Siddat is a PhD student in Electrical Engineering at Montana State University.
- His research focuses on machine learning for precision agriculture and remote sensing.
- His projects include Potato Virus Y detection using UAV hyperspectral imagery.
- He also researches soil pH estimation using satellite data.
`;

function json(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      if (request.method !== "GET") {
        return json({ error: "Use GET for this endpoint." }, 405);
      }

      return json({
        ok: true,
        service: "AskSid",
        message: "The backend is running.",
        knowledgeEntries: portfolio.entries.length,
      });
    }

    if (url.pathname !== "/ai-test") {
      return json({ error: "Not found" }, 404);
    }

    if (request.method !== "POST") {
      return json({ error: "Use POST for this endpoint." }, 405);
    }

    const started = Date.now();

    try {
      const result = await env.AI.run(MODEL, {
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: "Hi! What does Siddat research? Answer in two sentences.",
          },
        ],
        max_tokens: 180,
        temperature: 0.2,
        stream: false,
      });

      if (
        typeof result !== "object" ||
        result === null ||
        !("response" in result) ||
        typeof result.response !== "string" ||
        !result.response.trim()
      ) {
        throw new Error("The model returned no usable text.");
      }

      return json({
        ok: true,
        answer: result.response.trim(),
        elapsedMs: Date.now() - started,
      });
    } catch (error) {
      console.error("AskSid AI test failed:", error);

      return json(
        {
          ok: false,
          error: "The AI request failed. Check the backend terminal for details.",
        },
        502,
      );
    }
  },
} satisfies ExportedHandler<Env>;