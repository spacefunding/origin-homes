import { getPost, allPosts, postBody, cleanHtml, extractFaqs, readingMinutes, plainText, page, subForm, exploreBox, esc, fmtDate, iso, SITE, AUTHOR, ORG, DEFAULT_IMAGE } from './_lib.js';

export default async function handler(req, res) {
  const slug = String(req.query.slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const post = slug ? await getPost(slug) : null;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!post) {
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    return res.status(404).send(page({ title: 'Article not found · Origin', description: 'This article could not be found.', canonical: SITE + '/blog',
      body: '<article><h1>Article not found.</h1><p class="sub"><a href="/blog">Back to the Origin Blog</a></p></article>' }));
  }
  const url = SITE + '/blog/' + post.slug;
  const html = cleanHtml(postBody(post));
  const image = post.thumbnail_url || DEFAULT_IMAGE;
  const desc = post.meta_default_description || post.subtitle || post.preview_text || plainText(html).slice(0, 155) || 'From the Origin Blog.';
  const faqs = post.faqs || extractFaqs(html);
  const mins = readingMinutes(html);
  const tags = (post.content_tags || []).filter(Boolean);
  const published = iso(post.publish_date);
  const modified = iso(post.updated_at || post.displayed_date || post.publish_date) || published;

  // Related reading: newest other articles, preferring ones that share a tag.
  const others = (await allPosts()).filter(p => p.slug !== post.slug);
  const related = others.sort((a, b) => ((b.content_tags || []).some(t => tags.includes(t)) - (a.content_tags || []).some(t => tags.includes(t)))).slice(0, 3);

  const graph = [
    { '@type': 'BlogPosting', '@id': url + '#article', headline: post.title, description: desc, image, url, mainEntityOfPage: url, inLanguage: 'en',
      datePublished: published, dateModified: modified, wordCount: plainText(html).split(' ').length, keywords: tags.join(', ') || undefined,
      author: AUTHOR, publisher: ORG, isPartOf: { '@type': 'Blog', name: 'The Origin Blog', url: SITE + '/blog' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' }, { '@type': 'ListItem', position: 3, name: post.title, item: url }] }
  ];
  if (faqs.length) graph.push({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

  const out = page({
    type: 'article', title: (post.meta_default_title || post.title) + ' · Origin', description: desc, canonical: url, image, jsonld: graph,
    body: `<article><a href="/blog" style="font-weight:700;text-decoration:none">← The Origin Blog</a>
<p class="meta" style="margin:28px 0 14px"><time datetime="${published}">${esc(fmtDate(post.publish_date))}</time> · <a href="/story" style="color:inherit;text-decoration:none">Jose Ruiz, Founder of Origin</a> · ${mins} min read</p><h1>${esc(post.title)}</h1>${post.subtitle ? `<p class="sub">${esc(post.subtitle)}</p>` : ''}
${post.thumbnail_url ? `<div class="ph" style="margin:32px 0 8px"><img src="${esc(post.thumbnail_url)}" alt="${esc(post.thumbnail_alt || post.title)}" fetchpriority="high"></div>` : ''}<div class="body">${html}</div>
<section class="cta" id="subscribe"><span class="k">The Origin Letter</span><h2>Get the next one in your inbox.</h2><p style="margin:0;color:#c9c4c1;font-size:17px">Strategies, market insight and opportunities in luxury homes, ADUs and resorts. 5 minutes a week.</p>${subForm('blog-article')}</section>
${related.length ? `<section class="more"><h2>Keep reading</h2><div class="grid">${related.map(r => `<a class="card" href="/blog/${esc(r.slug)}">${r.thumbnail_url ? `<div class="ph"><img src="${esc(r.thumbnail_url)}" alt="${esc(r.thumbnail_alt || r.title)}" loading="lazy"></div>` : ''}<h3>${esc(r.title)}</h3></a>`).join('')}</div></section>` : ''}
${exploreBox()}
</article>`
  });
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  res.status(200).send(out);
}
