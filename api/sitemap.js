import { listPosts, SITE } from './_lib.js';
export default async function handler(req, res) {
  const urls = [['/', 'weekly'], ['/story', 'monthly'], ['/guides', 'monthly'], ['/blog', 'daily']].map(([u, f]) => `<url><loc>${SITE}${u}</loc><changefreq>${f}</changefreq></url>`);
  for (let p = 1; p <= 10; p++) {
    const { posts, totalPages } = await listPosts(p, 100);
    posts.forEach(x => urls.push(`<url><loc>${SITE}/blog/${x.slug}</loc>${x.publish_date ? `<lastmod>${new Date(x.publish_date * 1000).toISOString()}</lastmod>` : ''}</url>`));
    if (p >= totalPages) break;
  }
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
}
