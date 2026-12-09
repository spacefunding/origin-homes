// Shared helpers for the beehiiv-powered blog (files starting with _ are not deployed as functions).
const SITE = 'https://originhomes.studio';
const API = 'https://api.beehiiv.com/v2';

export async function beehiiv(path) {
  const { BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID } = process.env;
  if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) return null;
  const r = await fetch(`${API}/publications/${BEEHIIV_PUBLICATION_ID}${path}`, { headers: { Authorization: `Bearer ${BEEHIIV_API_KEY}` } });
  if (!r.ok) { console.error('beehiiv', r.status, await r.text()); return null; }
  return r.json();
}

import { LOCAL_POSTS } from './_posts.js';
export async function listPosts(page = 1, limit = 12) {
  const j = await beehiiv(`/posts?status=confirmed&platform=all&audience=free&order_by=publish_date&direction=desc&limit=100&page=1`);
  const remote = j ? (j.data || []).filter(p => !p.hidden_from_feed) : [];
  const slugs = new Set(remote.map(p => p.slug));
  const all = [...remote, ...LOCAL_POSTS.filter(p => !slugs.has(p.slug))].sort((a, b) => (b.publish_date || 0) - (a.publish_date || 0));
  return { posts: all.slice((page - 1) * limit, page * limit), totalPages: Math.max(1, Math.ceil(all.length / limit)) };
}
async function listPostsOld(page = 1, limit = 12) {
  const j = await beehiiv(`/posts?status=confirmed&platform=all&audience=free&order_by=publish_date&direction=desc&limit=${limit}&page=${page}`);
  if (!j) return { posts: [], totalPages: 1 };
  const posts = (j.data || []).filter(p => !p.hidden_from_feed);
  return { posts, totalPages: j.total_pages || 1 };
}

export async function getPost(slug) {
  const j = await beehiiv(`/posts?status=confirmed&audience=free&expand[]=free_web_content&slugs[]=${encodeURIComponent(slug)}`);
  return j && j.data && j.data[0] ? j.data[0] : (LOCAL_POSTS.find(p => p.slug === slug) || null);
}

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmtDate = t => t ? new Date(t * 1000).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : '';
export const iso = t => t ? new Date(t * 1000).toISOString() : '';

const CSS = `*{box-sizing:border-box}body{margin:0;background:#f3f2f2;color:#201e1d;font-family:'Hanken Grotesk','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:#ED6A11}a:hover{color:#A54207}
header{position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px clamp(16px,4vw,44px);background:rgba(32,30,29,.95)}
header .b{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.2em;font-size:17px}header nav{display:flex;gap:6px;align-items:center;font-weight:600;font-size:15px}header nav a{color:#fff;text-decoration:none;padding:8px 12px}header nav a:hover{color:#F5B01A}
.btn{display:inline-block;font:inherit;font-size:14px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#fff!important;background:#ED6A11;border:0;border-radius:4px;padding:16px 22px;text-decoration:none;cursor:pointer}.btn:hover{background:#D45A08}
.hero{position:relative;overflow:hidden;background:#201e1d;color:#fff;min-height:78vh;display:flex;align-items:center;padding:clamp(72px,10vw,140px) clamp(20px,5vw,72px)}.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hero:before{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(20,18,17,.55),rgba(20,18,17,.75))}.hero .in{position:relative;z-index:2;max-width:1100px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px}.hero form.sub{width:100%;justify-content:center}.trust{background:#141211;color:#c9c4c1;padding:22px clamp(20px,5vw,72px);display:flex;flex-wrap:wrap;justify-content:center;gap:12px 36px;font-size:15px}.trust span{display:flex;align-items:center;gap:10px}
.k{font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#F5B01A}h1{margin:0;font-size:clamp(40px,6vw,88px);line-height:.96;letter-spacing:-.05em;font-weight:700;text-wrap:balance;max-width:16ch}
.lede{margin:0;font-size:clamp(18px,1.6vw,22px);line-height:1.55;color:#c9c4c1;max-width:620px}
form.sub{display:flex;flex-wrap:wrap;gap:10px;max-width:560px}form.sub input{flex:1 1 240px;min-width:0;font:inherit;font-size:18px;padding:16px 18px;border:2px solid #4a4542;border-radius:4px;background:#141211;color:#fff;outline:none}form.sub input:focus{border-color:#ED6A11}
.ok{font-weight:700;color:#F5B01A;font-size:18px}.fine{font-size:13px;color:#8c8683}
main{max-width:1100px;margin:0 auto;padding:clamp(48px,7vw,96px) clamp(20px,5vw,72px)}
.feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:28px 40px;align-items:center;text-decoration:none;color:#201e1d;margin-bottom:56px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:36px 28px}
.card{display:flex;flex-direction:column;gap:12px;text-decoration:none;color:#201e1d}.card:hover h2,.feat:hover h2{color:#ED6A11}
.ph{position:relative;aspect-ratio:16/10;overflow:hidden;background:#201e1d}.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.meta{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ED6A11}.card h2{margin:0;font-size:clamp(22px,2vw,26px);line-height:1.12;letter-spacing:-.03em}.feat h2{margin:0;font-size:clamp(30px,3.6vw,48px);line-height:1.02;letter-spacing:-.045em}
.card p,.feat p{margin:0;font-size:17px;line-height:1.5;color:#5f5a57}
.pg{display:flex;gap:8px;justify-content:center;margin-top:56px}.pg a{min-width:44px;text-align:center;padding:10px 14px;border:2px solid #201e1d;border-radius:4px;color:#201e1d;text-decoration:none;font-weight:700}.pg a.on{background:#201e1d;color:#fff}
article{max-width:760px;margin:0 auto;padding:clamp(40px,6vw,80px) clamp(20px,5vw,40px)}article h1{font-size:clamp(36px,5vw,64px);max-width:none;color:#201e1d}article .sub{font-size:21px;line-height:1.5;color:#5f5a57;margin:18px 0 0}
.body{font-size:19px;line-height:1.7;color:#3d3937}.body img{max-width:100%;height:auto}.body h2,.body h3{color:#201e1d;letter-spacing:-.03em;line-height:1.15}.body a{color:#ED6A11}.body table{max-width:100%}
.cta{background:#201e1d;color:#fff;padding:32px;display:flex;flex-direction:column;gap:14px;margin-top:48px}.cta h2{margin:0;font-size:30px;letter-spacing:-.04em}
footer{background:#141211;color:#8c8683;padding:32px clamp(20px,5vw,72px);display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;font-size:14px}footer a{color:#c9c4c1;text-decoration:none}`;

const SUB_JS = `document.querySelectorAll('form.sub').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const em=f.querySelector('input').value.trim();if(!em)return;f.querySelector('button').disabled=true;try{await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em,source:f.dataset.src||'blog',page:location.href})})}catch(_){}f.outerHTML='<span class="ok">You\\u2019re in. Check your inbox.</span>'}))`;

export function subForm(src, label = 'Subscribe') {
  return `<form class="sub" data-src="${src}"><input type="email" required autocomplete="email" placeholder="you@email.com" aria-label="Email"><button class="btn" type="submit">${label}</button></form>`;
}

export function page({ title, description, canonical, image, jsonld, body, type = 'website' }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"><meta property="og:type" content="${type}"><meta property="og:site_name" content="Origin"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${esc(image || SITE + '/opengraph-image.png')}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/logo/favicon.svg"><script src="/intro.js"></script><link rel="alternate" type="application/rss+xml" title="The Origin Blog" href="/blog/rss.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&display=swap">
<style>${CSS}</style>${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}</head><body>
<header><a class="b" href="/"><img src="/logo/mark-gradient.svg" alt="" width="26" height="26">ORIGIN</a><nav><a href="/">Homes</a><a href="/story">Our story</a><a href="/blog">Blog</a><a class="btn" href="#subscribe" style="padding:11px 16px;font-size:13px">Subscribe</a></nav></header>
${body}
<footer><span>© ${new Date().getFullYear()} Origin. All rights reserved.</span><span style="display:flex;gap:18px"><a href="/">Homes</a><a href="/guides">Guides</a><a href="/blog/rss.xml">RSS</a></span></footer>
<script>${SUB_JS}</script></body></html>`;
}

export { SITE };
