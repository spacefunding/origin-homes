import { allPosts, getPost, postBody, cleanHtml, esc, SITE } from './_lib.js';
const cdata = s => '<![CDATA[' + String(s).replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';
export default async function handler(req, res) {
  const list = (await allPosts()).slice(0, 20);
  const full = await Promise.all(list.map(p => (p.local ? p : getPost(p.slug).then(x => x || p))));
  const items = full.map(x => `<item><title>${esc(x.title)}</title><link>${SITE}/blog/${x.slug}</link><guid isPermaLink="true">${SITE}/blog/${x.slug}</guid><dc:creator>Jose Ruiz</dc:creator>${x.subtitle ? `<description>${esc(x.subtitle)}</description>` : ''}${x.publish_date ? `<pubDate>${new Date(x.publish_date * 1000).toUTCString()}</pubDate>` : ''}${x.thumbnail_url ? `<enclosure url="${esc(x.thumbnail_url)}" type="image/jpeg" length="0"/>` : ''}<content:encoded>${cdata(cleanHtml(postBody(x)))}</content:encoded></item>`).join('');
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>The Origin Blog</title><link>${SITE}/blog</link><atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml"/><description>ADUs, mirror homes, prefab luxury homes and glamping resorts, from the team that builds them.</description><language>en</language>${items}</channel></rss>`);
}
