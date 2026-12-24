import { NextResponse, type NextRequest } from 'next/server';
import { edgeMode, mayServe, refusalPage, testRecord } from './app/lib/publish-gate';
import { spine } from './app/lib/spine';

/** GTM7.T4: every page passes the publish gate (app/lib/publish-gate.ts). API routes, files and robots do not. */
export const config = { matcher: ['/((?!api/|_next/|_vercel/|.*\\.[a-z0-9]+$).*)'] };

export function proxy(req: NextRequest) {
  const env = process.env.VERCEL_ENV; const path = req.nextUrl.pathname; const asked = req.nextUrl.searchParams.get('edge') ?? req.cookies.get('edge')?.value;
  const mode = edgeMode(asked, env); const v = mayServe(path, mode === 'test' ? testRecord(spine) : spine);
  if (v.ok || mode === 'draft') {
    const res = NextResponse.next(); res.headers.set('x-edge-publication', v.ok ? v.publication_id : `draft; ${v.reason}`);
    if (mode !== 'live') { res.cookies.set('edge', mode, { path: '/', maxAge: 3600, sameSite: 'lax' }); res.headers.set('x-robots-tag', 'noindex'); }
    return res;
  }
  console.warn(JSON.stringify({ event: 'edge_publish_refused', path, reason: v.reason, at: new Date().toISOString() }));
  const res = new NextResponse(refusalPage(path, v, env !== 'production'), { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-edge-refused': v.reason } });
  if (req.nextUrl.searchParams.get('edge') === 'live') res.cookies.delete('edge'); return res;
}
