export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== "/health") {
      return Response.json(
        { error: "Not found" },
        { status: 404 },
      );
    }

    if (request.method !== "GET") {
      return Response.json(
        { error: "Method not allowed" },
        {
          status: 405,
          headers: { Allow: "GET" },
        },
      );
    }

    return Response.json(
      {
        ok: true,
        service: "AskSid",
        message: "The backend is running.",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  },
};