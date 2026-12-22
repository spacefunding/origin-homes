// Shared helpers for the beehiiv-powered blog (files starting with _ are not deployed as functions).
// Every beehiiv post (web, email or both) is pulled in and republished at originhomes.studio/blog/<slug>.
import { LOCAL_POSTS } from './_posts.js';

const SITE = 'https://originhomes.studio';
const API = 'https://api.beehiiv.com/v2';
const DEFAULT_IMAGE = SITE + '/web/adu-coast.jpg';
const AUTHOR = { '@type': 'Person', name: 'Jose Ruiz', jobTitle: 'Founder', url: SITE + '/story', sameAs: ['https://www.linkedin.com/in/jose-ruiz-90a296145/'] };
const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: 'Origin', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/logo/mark-gradient.svg' } };

// Keyword landing pages, linked from every article and listed in the sitemap and llms.txt.
export const TOPICS = [
  { path: '/adu', label: 'Prefab backyard ADUs' },
  { path: '/mirror-homes', label: 'Mirror homes' },
  { path: '/prefab-luxury-homes', label: 'Prefab luxury homes' },
  { path: '/glamping-cabins', label: 'Glamping cabins for resorts' }
];

export async function beehiiv(path) {
  const { BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID } = process.env;
  if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) return null;
  try {
    const r = await fetch(`${API}/publications/${BEEHIIV_PUBLICATION_ID}${path}`, { headers: { Authorization: `Bearer ${BEEHIIV_API_KEY}` } });
    if (!r.ok) { console.error('beehiiv', r.status, (await r.text()).slice(0, 300)); return null; }
    return r.json();
  } catch (e) { console.error('beehiiv fetch failed', e.message); return null; }
}

// All published, free posts from beehiiv (every page), newest first.
async function remotePosts() {
  const out = [];
  for (let page = 1; page <= 20; page++) {
    const j = await beehiiv(`/posts?status=confirmed&platform=all&audience=free&order_by=publish_date&direction=desc&limit=100&page=${page}`);
    if (!j) break;
    out.push(...(j.data || []).filter(p => !p.hidden_from_feed));
    if (page >= (j.total_pages || 1)) break;
  }
  return out;
}

export async function allPosts() {
  const remote = await remotePosts();
  const slugs = new Set(remote.map(p => p.slug));
  return [...remote, ...LOCAL_POSTS.filter(p => !slugs.has(p.slug))].sort((a, b) => (b.publish_date || 0) - (a.publish_date || 0));
}

export async function listPosts(page = 1, limit = 12) {
  const all = await allPosts();
  return { posts: all.slice((page - 1) * limit, page * limit), totalPages: Math.max(1, Math.ceil(all.length / limit)), all };
}

export async function getPost(slug) {
  const j = await beehiiv(`/posts?status=confirmed&audience=free&expand[]=free_web_content&expand[]=free_email_content&slugs[]=${encodeURIComponent(slug)}`);
  const remote = j && j.data && j.data.find(p => p.slug === slug);
  return remote || LOCAL_POSTS.find(p => p.slug === slug) || null;
}

// The article body: beehiiv's web version, or the email version for email-only newsletters.
export function postBody(post) {
  return post.content?.free?.web || post.content?.free?.email || '';
}

export function cleanHtml(html) {
  let s = String(html || '');
  const body = s.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (body) s = body[1];
  return s
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<link[^>]*>/gi, '')
    .replace(/<meta[^>]*>/gi, '')
    .replace(/<form[\s\S]*?<\/form>/gi, '')
    .replace(/<iframe[^>]*beehiiv[^>]*>[\s\S]*?<\/iframe>/gi, '')
    // Send beehiiv post links to the same article on our site.
    .replace(/https?:\/\/[a-z0-9-]+\.beehiiv\.com\/p\/([a-z0-9-]+)[^"'\s<]*/gi, (_, slug) => `${SITE}/blog/${slug}`)
    .replace(/<img(?![^>]*loading=)/gi, '<img loading="lazy" decoding="async"');
}

export function plainText(html) {
  return String(html || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
}

// Questions written as headings ("How much does an ADU cost?") followed by an answer become FAQ schema.
export function extractFaqs(html) {
  const out = [];
  const re = /<h[23][^>]*>([\s\S]*?)<\/h[23]>\s*((?:<p[^>]*>[\s\S]*?<\/p>\s*){1,2})/gi;
  let m;
  while ((m = re.exec(html)) && out.length < 8) {
    const q = plainText(m[1]);
    const a = plainText(m[2]);
    if (q.endsWith('?') && a.length > 20) out.push([q, a.slice(0, 600)]);
  }
  return out;
}

export function readingMinutes(html) { return Math.max(1, Math.round(plainText(html).split(' ').length / 230)); }

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmtDate = t => t ? new Date(t * 1000).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : '';
export const iso = t => t ? new Date(t * 1000).toISOString() : '';

const CSS = `*{box-sizing:border-box}body{margin:0;background:#f3f2f2;color:#201e1d;font-family:'Hanken Grotesk','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:#ED6A11}a:hover{color:#A54207}
header{position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px clamp(16px,4vw,44px);background:rgba(32,30,29,.95)}
header .b{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.2em;font-size:17px}header nav{display:flex;gap:6px;align-items:center;font-weight:600;font-size:15px}header nav a{color:#fff;text-decoration:none;padding:8px 12px}header nav a:hover{color:#F5B01A}@media(max-width:640px){header nav a.hm{display:none}}
.btn{display:inline-block;font:inherit;font-size:14px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#fff!important;background:#ED6A11;border:0;border-radius:4px;padding:16px 22px;text-decoration:none;cursor:pointer}.btn:hover{background:#D45A08}
.hero{position:relative;overflow:hidden;background:#201e1d;color:#fff;min-height:78vh;display:flex;align-items:center;padding:clamp(72px,10vw,140px) clamp(20px,5vw,72px)}.hero video,.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hero:before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(20,18,17,.55),rgba(20,18,17,.78))}.hero .in{position:relative;z-index:2;max-width:1100px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px}.hero form.sub{width:100%;justify-content:center}.trust{background:#141211;color:#c9c4c1;padding:22px clamp(20px,5vw,72px);display:flex;flex-wrap:wrap;justify-content:center;gap:12px 36px;font-size:15px}.trust span{display:flex;align-items:center;gap:10px}
.k{font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#F5B01A}h1{margin:0;font-size:clamp(40px,6vw,88px);line-height:.96;letter-spacing:-.05em;font-weight:700;text-wrap:balance;max-width:16ch}
.lede{margin:0;font-size:clamp(18px,1.6vw,22px);line-height:1.55;color:#c9c4c1;max-width:660px}
form.sub{display:flex;flex-wrap:wrap;gap:10px;max-width:560px}form.sub input{flex:1 1 240px;min-width:0;font:inherit;font-size:18px;padding:16px 18px;border:2px solid #4a4542;border-radius:4px;background:#141211;color:#fff;outline:none}form.sub input:focus{border-color:#ED6A11}
.ok{font-weight:700;color:#F5B01A;font-size:18px}.fine{font-size:13px;color:#8c8683}
main{max-width:1100px;margin:0 auto;padding:clamp(48px,7vw,96px) clamp(20px,5vw,72px)}
.feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:28px 40px;align-items:center;text-decoration:none;color:#201e1d;margin-bottom:56px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:36px 28px}
.card{display:flex;flex-direction:column;gap:12px;text-decoration:none;color:#201e1d}.card:hover h2,.card:hover h3,.feat:hover h2{color:#ED6A11}
.ph{position:relative;aspect-ratio:16/10;overflow:hidden;background:#201e1d}.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.meta{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ED6A11}.card h2,.card h3{margin:0;font-size:clamp(22px,2vw,26px);line-height:1.12;letter-spacing:-.03em}.feat h2{margin:0;font-size:clamp(30px,3.6vw,48px);line-height:1.02;letter-spacing:-.045em}
.card p,.feat p{margin:0;font-size:17px;line-height:1.5;color:#5f5a57}
.pg{display:flex;gap:8px;justify-content:center;margin-top:56px}.pg a{min-width:44px;text-align:center;padding:10px 14px;border:2px solid #201e1d;border-radius:4px;color:#201e1d;text-decoration:none;font-weight:700}.pg a.on{background:#201e1d;color:#fff}
article{max-width:760px;margin:0 auto;padding:clamp(40px,6vw,80px) clamp(20px,5vw,40px)}article h1{font-size:clamp(36px,5vw,64px);max-width:none;color:#201e1d}article .sub{font-size:21px;line-height:1.5;color:#5f5a57;margin:18px 0 0}
.body{font-size:19px;line-height:1.7;color:#3d3937}.body img{max-width:100%;height:auto}.body h2,.body h3{color:#201e1d;letter-spacing:-.03em;line-height:1.15}.body h2{font-size:clamp(26px,2.6vw,34px);margin-top:1.6em}.body a{color:#ED6A11}.body table{max-width:100%;border-collapse:collapse}.body td,.body th{border:1px solid #d9d5d2;padding:8px 10px;text-align:left}
.cta{background:#201e1d;color:#fff;padding:32px;display:flex;flex-direction:column;gap:14px;margin-top:48px}.cta h2{margin:0;font-size:30px;letter-spacing:-.04em}
.more{margin-top:56px;border-top:2px solid #201e1d;padding-top:28px}.more h2{margin:0 0 20px;font-size:26px;letter-spacing:-.03em}.chips{display:flex;flex-wrap:wrap;gap:10px}.chips a{border:2px solid #201e1d;border-radius:999px;padding:9px 16px;color:#201e1d;text-decoration:none;font-weight:700;font-size:15px}.chips a:hover{background:#201e1d;color:#fff}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:18px;margin:36px 0}.facts div{background:#fff;padding:22px;border-top:4px solid #ED6A11}.facts b{display:block;font-size:28px;letter-spacing:-.03em;margin-bottom:6px}.facts span{color:#5f5a57;font-size:16px;line-height:1.4}
table.cmp{width:100%;border-collapse:collapse;font-size:17px;margin:24px 0;background:#fff}table.cmp th,table.cmp td{border:1px solid #d9d5d2;padding:12px 14px;text-align:left;vertical-align:top}table.cmp th{background:#201e1d;color:#fff}
footer{background:#141211;color:#8c8683;padding:32px clamp(20px,5vw,72px);display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;font-size:14px}footer a{color:#c9c4c1;text-decoration:none}footer nav{display:flex;flex-wrap:wrap;gap:8px 18px}`;

const SUB_JS = `document.querySelectorAll('form.sub').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const em=f.querySelector('input').value.trim();if(!em)return;f.querySelector('button').disabled=true;try{await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em,source:f.dataset.src||'blog',interest:f.dataset.interest||'',page:location.href})})}catch(_){}f.outerHTML='<span class="ok">You\\u2019re in. Check your inbox.</span>'}))`;

export function subForm(src, label = 'Subscribe', interest = '') {
  return `<form class="sub" data-src="${src}"${interest ? ` data-interest="${esc(interest)}"` : ''}><input type="email" required autocomplete="email" placeholder="you@email.com" aria-label="Email"><button class="btn" type="submit">${label}</button></form>`;
}

export function exploreBox(current = '') {
  return `<nav class="more" aria-label="Explore Origin homes"><h2>Explore Origin homes</h2><div class="chips">${TOPICS.filter(t => t.path !== current).map(t => `<a href="${t.path}">${t.label}</a>`).join('')}<a href="/guides">Buyer guides</a><a href="/#adu">See models and prices</a></div></nav>`;
}

export function page({ title, description, canonical, image, jsonld, body, type = 'website', preload }) {
  const graph = Array.isArray(jsonld) ? jsonld : jsonld ? [jsonld] : [];
  const ld = graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph.map(g => { const { ['@context']: _, ...rest } = g; return rest; }) }).replace(/</g, '\\u003c')}</script>` : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><meta property="og:type" content="${type}"><meta property="og:site_name" content="Origin"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${esc(image || DEFAULT_IMAGE)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(image || DEFAULT_IMAGE)}">
<link rel="icon" href="/logo/favicon.svg"><script src="/intro.js"></script><link rel="alternate" type="application/rss+xml" title="The Origin Blog" href="/blog/rss.xml">${preload ? `<link rel="preload" as="image" href="${esc(preload)}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&display=swap">
<style>${CSS}</style>${ld}</head><body>
<header><a class="b" href="/"><img src="/logo/mark-gradient.svg" alt="" width="26" height="26">ORIGIN</a><nav><a class="hm" href="/">Homes</a><a class="hm" href="/adu">ADUs</a><a class="hm" href="/mirror-homes">Mirror homes</a><a href="/blog">Blog</a><a class="btn" href="#subscribe" style="padding:11px 16px;font-size:13px">Subscribe</a></nav></header>
${body}
<footer><span>© ${new Date().getFullYear()} Origin. Home of Reflecta mirror homes.</span><nav>${TOPICS.map(t => `<a href="${t.path}">${t.label}</a>`).join('')}<a href="/guides">Guides</a><a href="/blog">Blog</a><a href="/story">Our story</a><a href="/blog/rss.xml">RSS</a></nav></footer>
<script>${SUB_JS}</script></body></html>`;
}

export { SITE, AUTHOR, ORG, DEFAULT_IMAGE };
