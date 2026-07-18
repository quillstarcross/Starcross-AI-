// Vercel Serverless Function entry — adapts Vercel's Node (req,res) to the
// TanStack Start SSR fetch handler. Everything is bundled inline by esbuild
// so there are no runtime module resolution failures.

// We import server.js which will be bundled inline by esbuild
import handler from "./dist/server/server.js";

const h = handler as { default?: { fetch: (r: Request) => Response | Promise<Response> } };
const fetchHandler = (h.default ?? h) as { fetch: (r: Request) => Response | Promise<Response> };

export default async function vercelEntry(
  req: any,
  res: any,
): Promise<void> {
  try {
    const host = req.headers.host ?? "localhost";
    const proto = (req.headers["x-forwarded-proto"] as string) ?? "https";
    const url = `${proto}://${host}${req.url ?? "/"}`;
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) for (const v of value) headers.append(key, v);
      else if (value != null) headers.set(key, value);
    }
    const method = req.method ?? "GET";
    const hasBody = method !== "GET" && method !== "HEAD";

    const webReq = new Request(url, {
      method,
      headers,
      ...(hasBody ? { body: req as unknown as ReadableStream, duplex: "half" } : {}),
    } as RequestInit);

    const webRes = await fetchHandler.fetch(webReq);

    res.statusCode = webRes.status;
    webRes.headers.forEach((value, key) => res.setHeader(key, value));
    if (webRes.body) {
      const reader = webRes.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }
    res.end();
  } catch (error) {
    console.error("[docket] SSR failed", error);
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain");
    res.end("Internal Server Error");
  }
}
