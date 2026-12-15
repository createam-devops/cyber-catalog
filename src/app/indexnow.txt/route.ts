import { indexNowKey } from '@/lib/server/indexnow';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * La llave de IndexNow en createam.cloud. Con ella, el despliegue avisa a Bing (y
 * a los demás buscadores que usan IndexNow) qué páginas del sitio cambiaron:
 * ver scripts/indexnow-sitio.mjs. Las tiendas publican la misma llave en su
 * propio dominio desde src/app/store/indexnow.txt (el middleware las reescribe
 * allí, así que esta ruta solo responde en el dominio de la plataforma).
 */
export function GET() {
  const key = indexNowKey();
  if (!key) return new Response('No encontrado', { status: 404 });
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
