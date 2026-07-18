// Vercel serverless function entry for TanStack Start SSR
import type { VercelRequest, VercelResponse } from '@vercel/node'

let handler: { fetch: (r: Request) => Response | Promise<Response> } | null = null

async function getHandler() {
  if (handler) return handler
  const mod = await import('../dist/server/server.js')
  handler = (mod.default ?? mod) as any
  return handler
}

export default async function(req: VercelRequest, res: VercelResponse) {
  try {
    const app = await getHandler()
    const host = req.headers.host ?? 'localhost'
    const proto = (req.headers['x-forwarded-proto'] as string) ?? 'https'
    const url = `${proto}://${host}${req.url ?? '/'}`
    const headers = new Headers()
    for (const [k, v] of Object.entries(req.headers)) {
      if (Array.isArray(v)) for (const x of v) headers.append(k, x)
      else if (v != null) headers.set(k, v)
    }
    const method = req.method ?? 'GET'
    const webReq = new Request(url, {
      method,
      headers,
      ...(method !== 'GET' && method !== 'HEAD' ? { body: req as any, duplex: 'half' } : {}),
    } as any)
    const webRes = await app.fetch(webReq)
    res.statusCode = webRes.status
    webRes.headers.forEach((v, k) => res.setHeader(k, v))
    if (webRes.body) {
      const reader = webRes.body.getReader()
      for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value) }
    }
    res.end()
  } catch (e) {
    console.error('[docket] SSR failed', e)
    res.statusCode = 500
    res.end('Internal Server Error')
  }
}
