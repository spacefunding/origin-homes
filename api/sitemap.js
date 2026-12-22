import { allPosts, SITE, TOPICS } from './_lib.js';
export default async function handler(req, res) {
  const posts = await allPosts();
  const latest = posts[0]?.publish_date ? new Date(posts[0].publish_date * 1000).toISOString() : new Date().toISOString();
  const today = new Date().toISOString().slice(0, 10);
  const pages = [['/', '1.0', 'weekly', today], ...TOPICS.map(t => [t.path, '0.9', 'monthly', today]), ['/story', '0.6', 'monthly', today], ['/guides', '0.7', 'monthly', today], ['/blog', '0.8', 'daily', latest]];
  const urls = pages.map(([u, pr, f, lm]) => `<url><loc>${SITE}${u}</loc><lastmod>${lm}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`);
  posts.forEach(x => urls.push(`<url><loc>${SITE}/blog/${x.slug}</loc>${x.publish_date ? `<lastmod>${new Date(x.publish_date * 1000).toISOString()}</lastmod>` : ''}${x.thumbnail_url ? `<image:image><image:loc>${String(x.thumbnail_url).replace(/&/g, '&amp;')}</image:loc></image:image>` : ''}</url>`));
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}</urlset>`);
}
