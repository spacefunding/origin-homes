import { getPost, page, subForm, esc, fmtDate, iso, SITE } from './_lib.js';

function clean(html) {
  // Keep beehiiv's article body; drop their scripts, styles and subscribe widgets.
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<link[^>]*>/gi, '')
    .replace(/<form[\s\S]*?<\/form>/gi, '');
}

export default async function handler(req, res) {
  const slug = String(req.query.slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const post = slug ? await getPost(slug) : null;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!post) {
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    return res.status(404).send(page({ title: 'Article not found · Origin', description: 'This article could not be found.', canonical: SITE + '/blog',
      body: '<article><h1>Article not found.</h1><p class="sub"><a href="/blog">Back to the Journal</a></p></article>' }));
  }
  const url = SITE + '/blog/' + post.slug;
  const body = post.content?.free?.web || '';
  const desc = post.meta_default_description || post.subtitle || post.preview_text || 'From the Origin Blog.';
  const authors = (post.authors || []).join(', ') || 'Origin';
  const html = page({
    type: 'article', title: (post.meta_default_title || post.title) + ' · Origin', description: desc, canonical: url, image: post.thumbnail_url,
    jsonld: post.faqs ? { '@context': 'https://schema.org', '@graph': [{ '@type': 'BlogPosting', headline: post.title, description: desc, image: post.thumbnail_url, url, mainEntityOfPage: url, datePublished: iso(post.publish_date), dateModified: iso(post.publish_date), author: { '@type': 'Organization', name: 'Origin', url: SITE }, publisher: { '@type': 'Organization', name: 'Origin', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/logo/mark-gradient.svg' } } }, { '@type': 'FAQPage', mainEntity: post.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' }, { '@type': 'ListItem', position: 3, name: post.title, item: url }] }] } : { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: desc, image: post.thumbnail_url || undefined, url, mainEntityOfPage: url,
      datePublished: iso(post.publish_date), dateModified: iso(post.displayed_date || post.publish_date), author: { '@type': 'Person', name: authors },
      publisher: { '@type': 'Organization', name: 'Origin', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/logo/mark-gradient.svg' } } },
    body: `<article><a href="/blog" style="font-weight:700;text-decoration:none">← The Origin Blog</a>
<p class="meta" style="margin:28px 0 14px">${esc(fmtDate(post.publish_date))} · ${esc(authors)}</p><h1>${esc(post.title)}</h1>${post.subtitle ? `<p class="sub">${esc(post.subtitle)}</p>` : ''}
${post.local && post.thumbnail_url ? `<div class="ph" style="margin:32px 0 8px"><img src="${esc(post.thumbnail_url)}" alt="${esc(post.thumbnail_alt || '')}"></div>` : ''}<div class="body">${clean(body)}</div>
<section class="cta" id="subscribe"><span class="k">The Origin Blog</span><h2>Get the next one in your inbox.</h2><p style="margin:0;color:#c9c4c1;font-size:17px">Strategies, market insight and opportunities in luxury homes and resorts. 5 minutes a week.</p>${subForm('blog-article')}</section>
</article>`
  });
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  res.status(200).send(html);
}
