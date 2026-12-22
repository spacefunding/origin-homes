import { listPosts, page, subForm, exploreBox, esc, fmtDate, SITE, ORG } from './_lib.js';

export default async function handler(req, res) {
  const p = Math.max(1, parseInt(req.query.page || '1', 10) || 1);
  const { posts, totalPages } = await listPosts(p, 13);
  const card = (x, feat) => `<a class="${feat ? 'feat' : 'card'}" href="/blog/${esc(x.slug)}">
  ${x.thumbnail_url ? `<div class="ph"><img src="${esc(x.thumbnail_url)}" alt="${esc(x.thumbnail_alt || x.title)}" loading="${feat ? 'eager' : 'lazy'}"></div>` : ''}
  <div style="display:flex;flex-direction:column;gap:12px"><span class="meta">${feat ? 'Latest' : esc(fmtDate(x.publish_date))}</span><h2>${esc(x.title)}</h2>${x.subtitle ? `<p>${esc(x.subtitle)}</p>` : ''}<span style="font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#ED6A11">Read article →</span></div></a>`;
  const [first, ...rest] = posts;
  const list = posts.length
    ? (p === 1 && first ? card(first, true) : '') + `<div class="grid">${(p === 1 ? rest : posts).map(x => card(x)).join('')}</div>`
    : `<p style="font-size:19px;color:#5f5a57">The first issue is on its way. Subscribe above to get it, or read our <a href="/guides">buyer guides</a>.</p>`;
  const pager = totalPages > 1 ? `<nav class="pg">${Array.from({ length: totalPages }, (_, i) => `<a class="${i + 1 === p ? 'on' : ''}" href="/blog${i ? '?page=' + (i + 1) : ''}">${i + 1}</a>`).join('')}</nav>` : '';
  const html = page({
    title: 'The Origin Blog · ADUs, Mirror Homes & Prefab Luxury Homes',
    description: 'Costs, design and investing advice on backyard ADUs, mirror homes, prefab luxury homes and glamping resorts, from the team that builds them. One email a week.',
    canonical: SITE + '/blog' + (p > 1 ? '?page=' + p : ''),
    jsonld: { '@type': 'Blog', name: 'The Origin Blog', url: SITE + '/blog', description: 'Weekly articles on ADUs, mirror homes, prefab luxury homes and glamping resorts from the team that builds them.', publisher: ORG,
      blogPost: posts.map(x => ({ '@type': 'BlogPosting', headline: x.title, url: SITE + '/blog/' + x.slug, datePublished: x.publish_date ? new Date(x.publish_date * 1000).toISOString() : undefined, image: x.thumbnail_url || undefined })) },
    body: `<section class="hero" id="subscribe"><video src="https://cdn.reflecta.homes/reflecta/hero-v3b.mp4" autoplay muted loop playsinline aria-hidden="true"></video><div class="in"><span class="k">The Origin Blog</span>
<h1>Learn how to own, build and profit from luxury homes in 5 minutes a week</h1>
<p class="lede">The best strategies, market insight and opportunities in luxury homes, ADUs and resorts. Straight to your inbox every week.</p>
${subForm('blog-hero', 'Subscribe')}<span class="fine" style="color:#c9c4c1">Free. One email a week. Unsubscribe any time.</span></div></section>
<section class="trust"><span><img src="/logo/mark-gradient.svg" alt="" width="18" height="18">Written by the team that builds the homes</span><span><img src="/logo/mark-gradient.svg" alt="" width="18" height="18">Homes delivered all over the world</span><span><img src="/logo/mark-gradient.svg" alt="" width="18" height="18">5 minutes, every week</span></section>
<main>${list}${pager}${exploreBox()}</main>`
  });
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  res.status(200).send(html);
}
