import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const PORT = 3000;
const HOST = "0.0.0.0";
const ROOT = process.cwd();
const CLIENT_DIR = join(ROOT, "dist/client");

const mimeTypes = {
  ".html": "text/html", ".css": "text/css", ".js": "application/javascript",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg",
  ".svg": "image/svg+xml", ".ico": "image/x-icon",
};

// Import the SSR handler
const serverModule = await import(join(ROOT, "dist/server/server.js"));

const server = createServer(async (req, res) => {
  try {
    // Build a proper Request object from the Node request
    const host = req.headers.host || "localhost:3000";
    const url = `http://${host}${req.url}`;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v) headers.set(k, Array.isArray(v) ? v.join(", ") : v);
    }

    // Get body for POST/PUT requests
    let body = undefined;
    if (req.method === "POST" || req.method === "PUT") {
      body = await new Promise((resolve) => {
        let data = "";
        req.on("data", (chunk) => data += chunk);
        req.on("end", () => resolve(data));
      });
    }

    const request = new Request(url, {
      method: req.method,
      headers,
      body: body || undefined,
    });

    const response = await serverModule.default.fetch(request);
    const responseBody = await response.text();

    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(responseBody);
  } catch (err) {
    console.error("SSR error:", err.message);
    // Try static file fallback
    try {
      const filePath = join(CLIENT_DIR, req.url === "/" ? "index.html" : req.url);
      if (existsSync(filePath)) {
        const ext = extname(filePath);
        const content = readFileSync(filePath);
        res.writeHead(200, { "Content-Type": mimeTypes[ext] || "text/html" });
        res.end(content);
        return;
      }
    } catch {}
    res.writeHead(500, { "Content-Type": "text/html" });
    res.end("<h1>500 Error</h1>");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`team-site serving on http://${HOST}:${PORT}`);
});
