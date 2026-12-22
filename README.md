# Origin website: launch package

Static site + one Vercel function. No build step.

## 1. GitHub (repo: spacefunding/reflecta-2)
1. Open github.com/spacefunding/reflecta-2 → branch menu → create branch `origin-site`.
2. On that branch, delete the old files, then **Add file → Upload files** and drag in everything in this folder. Commit.
Vercel builds a **preview** automatically. The live site does not change yet.

## 2. Vercel (project: reflecta-2)
Settings → Build and Deployment → Framework Preset: **Other**, Build Command: empty, Output Directory: empty. Redeploy the `origin-site` preview and check it.
When happy: merge `origin-site` into `main`. originhomes.studio is already attached to this project, so it goes live on merge. (reflecta.homes is on the same project and will show the new site too.)

## 3. beehiiv (all forms → your subscribers)
Use the **Origin Homes** beehiiv account (not Space Funding). Log in to that account, then copy the key and ID from there.
In Vercel → Project → Settings → Environment Variables add:
- `BEEHIIV_API_KEY` — beehiiv → Settings → Integrations → API → Create new key
- `BEEHIIV_PUBLICATION_ID` — same page, starts with `pub_`
Then redeploy. In beehiiv → Audience → Custom fields, create: **First Name**, **Interest**, **Phone**, **Signup Form** (text).
Every form (popup, guide wizard, exit popup, sticky bar, course, villas, gated spec sheets, final CTA, blog) posts to `/api/subscribe`. "Signup Form" tells you which form each subscriber came from.
Test: submit a form on the live site, then check beehiiv → Subscribers.

## 3b. Blog (beehiiv → /blog)
Every newsletter you publish in beehiiv (Email, Web, or both) is republished automatically at originhomes.studio/blog/<slug> within 10 minutes. Email-only issues use the email version.
- Questions written as headings (e.g. "How much does an ADU cost?") become FAQ schema for Google and AI answers.
- Each article gets author, breadcrumbs, reading time, related articles and links to the keyword pages.
- Health check: originhomes.studio/api/health shows whether beehiiv is connected and how many posts are live.
- Keyword pages: /adu, /mirror-homes, /prefab-luxury-homes, /glamping-cabins.
- /llms.txt, /sitemap.xml and /blog/rss.xml (full text) rebuild themselves from the live posts.

The blog reads your beehiiv posts with the same two keys. No extra setup.
- Publish a post in beehiiv (Web, or Email and Web) → it appears at originhomes.studio/blog within 10 minutes, at /blog/<post-slug>.
- Every page is rendered on the server with title, description, canonical URL, Open Graph image and BlogPosting schema, so Google and AI search read the full article.
- /sitemap.xml and /blog/rss.xml update automatically with every post.
- Every article ends with a subscribe form that adds readers to beehiiv.
- In beehiiv → Settings → Website, turn off the beehiiv-hosted web version (or point it to originhomes.studio/blog) so Google doesn't see the same article twice.
- Our 6 evergreen buyer articles live at /guides.

## 4. Domain
Nothing to do: originhomes.studio and www are already connected to reflecta-2.

## 5. Search (Google + AI)
- Google Search Console → add `originhomes.studio` → submit `/sitemap.xml`.
- Bing Webmaster Tools → import from Search Console (ChatGPT search and Copilot use Bing).
- `robots.txt` allows Google, Bing and AI crawlers. `llms.txt` gives AI assistants a plain-text summary.
- Each page has a title, description, canonical URL, Open Graph tags and schema.org data (Organization, Product, BlogPosting, FAQ).

## Notes
- Upload `opengraph-image.png` (1200×630) to the root for link previews.
- Pages render with JavaScript; Google indexes them. For maximum AI-crawler coverage, keep `llms.txt` updated when prices change.

## Automations by home
Every sign-up gets a **Home** custom field (Reflecta ADU, Reflecta Studio, Resort Home, Origin Villas, General) and is enrolled in that home's beehiiv automation.
In beehiiv: create the **Home** text field, build one automation per home with the trigger **Added by API**, copy each automation ID (starts with aut_), and add them in Vercel:
- BEEHIIV_AUTOMATION_ADU
- BEEHIIV_AUTOMATION_STUDIO
- BEEHIIV_AUTOMATION_RESORT
- BEEHIIV_AUTOMATION_VILLAS
- BEEHIIV_AUTOMATION_GENERAL
Any that are empty are skipped; the subscriber is still added.
