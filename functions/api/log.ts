// Cloudflare Pages Functions 版の /api/log（Vercel の api/log.ts と同じ役目）。
// 受け取った記録はログに出すだけで、どこにも保存しない。
export const onRequest = async ({ request }: { request: Request }): Promise<Response> => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 })
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  try {
    const body = (await request.json()) as { events?: unknown[] }
    const events = Array.isArray(body?.events) ? body.events.slice(0, 40) : [body]
    console.info(JSON.stringify({ kind: 'gungi_telemetry_batch', count: events.length, events }))
  } catch {
    // 形が違う記録は捨てる
  }
  return new Response(null, { status: 204 })
}
