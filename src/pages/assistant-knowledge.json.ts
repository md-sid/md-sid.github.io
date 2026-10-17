import type { APIRoute } from "astro";
import { assistantKnowledge } from "../data/assistant";

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify(
      {
        entries: assistantKnowledge,
      },
      null,
      2,
    ),
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
    },
  );
};