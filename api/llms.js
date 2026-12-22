// /llms.txt — a plain-text map of the site for AI assistants, rebuilt from the live blog.
import { allPosts, SITE, TOPICS } from './_lib.js';
import { LANDING } from './landing.js';
export default async function handler(req, res) {
  const posts = await allPosts();
  const txt = `# Origin

> Origin designs and builds luxury mirror homes in its own factory and delivers them complete, anywhere in the world. Home of Reflecta, our collection of mirror homes and prefab ADUs. Founded by Jose Ruiz after building 10 homes the traditional way.

## Homes and prices
- Reflecta ADU: 20 m² (215 sq ft) mirrored prefab backyard ADU, guest house or rental. From $65,000. About 90 days to build.
- Reflecta Studio: complete 28 m² (301 sq ft) home with bedroom, bathroom and kitchen. From $85,000. About 90 days to build.
- Resort Home: custom mirror homes from 60 m², 1 to 100 units, for hotels, resorts and glamping sites. Priced per project.
- Origin Villas: multi-bedroom luxury homes, coming soon.
- Prices are starting prices before foundation, delivery, installation, utility connections and permits.

## Key facts
- Every home is designed, engineered and finished in Origin's own factory, then shipped complete and set on a prepared foundation.
- Origin homes cost up to 60% less than a comparable site-built home, by removing contractor margins, subcontractor and supplier markups, weather delays and rework.
- About 90 days from order to delivery; permits and site work run at the same time.
- Delivered worldwide. Reservations are $500 and fully refundable.

## Main pages
- [Homes, models and prices](${SITE}/)
${LANDING.map(l => `- [${l.title}](${SITE}${l.path}): ${l.description}`).join('\n')}
- [Buyer guides](${SITE}/guides)
- [Our story](${SITE}/story)
- [The Origin Blog](${SITE}/blog) (RSS: ${SITE}/blog/rss.xml)

## Articles
${posts.map(p => `- [${p.title}](${SITE}/blog/${p.slug})${p.subtitle ? ': ' + p.subtitle : ''}`).join('\n')}
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(txt);
}
