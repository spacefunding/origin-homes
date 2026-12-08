import { listPosts, esc, SITE } from './_lib.js';
export default async function handler(req, res) {
  const { posts } = await listPosts(1, 30);
  const items = posts.map(x => `<item><title>${esc(x.title)}</title><link>${SITE}/blog/${x.slug}</link><guid>${SITE}/blog/${x.slug}</guid>${x.subtitle ? `<description>${esc(x.subtitle)}</description>` : ''}${x.publish_date ? `<pubDate>${new Date(x.publish_date * 1000).toUTCString()}</pubDate>` : ''}</item>`).join('');
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=1800');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Origin Journal</title><link>${SITE}/blog</link><description>Luxury homes, resorts and real estate in 5 minutes a week.</description>${items}</channel></rss>`);
}
