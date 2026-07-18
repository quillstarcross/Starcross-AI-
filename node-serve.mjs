import { createServer } from "./dist/server/server.js";

export async function createServer() {
  const handler = (await import("./dist/server/server.js")).default;
  return async (req, res) => {
    try {
      const host = req.headers.host ?? "localhost";
      const proto = req.headers["x-forwarded-proto"] ?? "https";
      const url = `${proto}://${host}${req.url}`;
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (Array.isArray(v)) for (const x of v) headers.append(k, x);
        else if (v != null) headers.set(k, v);
      }
      const method = req.method ?? "GET";
      const webReq = new Request(url, {
        method,
        headers,
        ...(method !== "GET" && method !== "HEAD"
          ? { body: req, duplex: "half" }
          : {}),
      });
      const webRes = await handler.fetch(webReq);
      res.statusCode = webRes.status;
      webRes.headers.forEach((v, k) => res.setHeader(k, v));
      if (webRes.body) {
        const reader = webRes.body.getReader();
        for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value); }
      }
      res.end();
    } catch (e) {
      console.error("[docket] SSR failed", e);
      res.statusCode = 500;
      res.end("Internal Server Error");
    }
  };
}

// Direct server start for local use
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const server = await createServer();
Bun.serve({ port, fetch: server });
