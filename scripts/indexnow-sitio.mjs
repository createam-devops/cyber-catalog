// Avisa por IndexNow las páginas del sitio de createam.cloud (las del sitemap).
// Bing alimenta a Copilot y a otros buscadores: sin aviso, tarda días o semanas
// en volver a leer una página cambiada. Google no usa IndexNow.
//
// Lo corre el despliegue (.github/workflows/deploy.yml) cuando el commit cambia
// páginas del sitio. A mano: node scripts/indexnow-sitio.mjs
// La llave sale del propio sitio (/indexnow.txt, variable INDEXNOW_KEY del servidor).

const SITE = process.env.SITE_URL || 'https://createam.cloud';
const host = new URL(SITE).host;

async function get(path) {
  const res = await fetch(`${SITE}${path}`, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`${path} respondió ${res.status}`);
  return res.text();
}

const key = (await get('/indexnow.txt')).trim();
if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) throw new Error('La llave publicada en /indexnow.txt no es válida');

const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === host);
if (!urls.length) throw new Error('El sitemap no tiene direcciones');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${SITE}/indexnow.txt`, urlList: urls }),
  signal: AbortSignal.timeout(20_000),
});
// 200 o 202: recibido (202 = la llave aún se está validando).
console.log(`IndexNow: ${urls.length} direcciones de ${host}, respuesta ${res.status}`);
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text().catch(() => ''));
  process.exit(1);
}
