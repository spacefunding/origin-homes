// Quick check that the site can reach the Origin beehiiv publication. Shows no secrets.
import { beehiiv, allPosts } from './_lib.js';
export default async function handler(req, res) {
  const configured = !!(process.env.BEEHIIV_API_KEY && process.env.BEEHIIV_PUBLICATION_ID);
  const pub = configured ? await beehiiv('') : null;
  const posts = configured ? await beehiiv('/posts?status=confirmed&limit=1') : null;
  const all = await allPosts();
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    beehiiv_configured: configured,
    beehiiv_reachable: !!pub,
    publication: pub?.data?.name || null,
    beehiiv_published_posts: posts ? (posts.total_results ?? (posts.data || []).length) : null,
    blog_articles_live: all.length,
    automations_set: ['ADU', 'STUDIO', 'RESORT', 'VILLAS', 'GENERAL'].filter(k => process.env['BEEHIIV_AUTOMATION_' + k])
  });
}
