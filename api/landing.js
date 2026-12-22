// Keyword landing pages: /adu, /mirror-homes, /prefab-luxury-homes, /glamping-cabins.
// Server-rendered so Google and AI search engines read the full answer, prices and FAQs.
import { page, subForm, exploreBox, allPosts, esc, SITE, ORG } from './_lib.js';

const IMG = p => SITE + '/web/' + p;
const ADU = { name: 'Reflecta ADU', size: '20 m² (215 sq ft)', price: 65000, img: 'adu-coast.jpg', anchor: '/#adu' };
const STUDIO = { name: 'Reflecta Studio', size: '28 m² (301 sq ft)', price: 85000, img: 'cube.jpg', anchor: '/#studio' };

const PAGES = {
  adu: {
    path: '/adu', interest: 'Reflecta ADU', img: 'adu-coast.jpg', imgAlt: 'Two black Reflecta mirror ADUs among pines, reflecting the ocean',
    title: 'Prefab Backyard ADU from $65,000 · Luxury Mirror ADU by Origin',
    description: 'A luxury prefab backyard ADU, built complete in our factory and delivered ready to connect. Reflecta ADU from $65,000, about 90 days to build, up to 60% less than building on site.',
    kicker: 'Prefab backyard ADUs', h1: 'A luxury backyard ADU, built in our factory and delivered finished',
    lede: 'The Reflecta ADU is a 20 m² mirrored guest house, rental or home office that arrives complete. From $65,000, built in about 90 days.',
    facts: [['$65,000', 'Reflecta ADU starting price (20 m²)'], ['$85,000', 'Reflecta Studio starting price (28 m²)'], ['~90 days', 'From order to delivery'], ['Up to 60%', 'Less than a comparable site-built home']],
    sections: [
      ['What is a prefab ADU?', `<p>An accessory dwelling unit (ADU) is a second, self-contained home on the same lot as a main house: a guest house, a rental unit, a home office or a place for family. A <strong>prefab ADU</strong> is built in a factory instead of on your land, then delivered and set on a prepared foundation.</p><p>Origin builds every ADU in its own factory. Frame, mirrored glass, bathroom, kitchenette, lighting and climate control are installed indoors, so the home arrives finished. On site, the work is the foundation, setting the home in place and connecting water and power.</p>`],
      ['How much does a prefab ADU cost?', `<p>The <strong>Reflecta ADU starts at $65,000</strong> for 20 m² and the <strong>Reflecta Studio starts at $85,000</strong> for a complete 28 m² home with bedroom, bathroom and kitchen. Every ADU budget has four lines: the home, the foundation, delivery, and utility connections plus permits. The last three depend on your land and your town. Read the full breakdown in <a href="/blog/adu-cost-2027">What a backyard ADU really costs in 2027</a>.</p>`],
      ['Prefab ADU vs. site-built ADU', `<table class="cmp"><tr><th></th><th>Origin prefab ADU</th><th>Typical site-built ADU</th></tr><tr><td>Price of the home</td><td>Fixed when you sign</td><td>An estimate that moves with the project</td></tr><tr><td>Build time</td><td>About 90 days, indoors</td><td>Many months, exposed to weather</td></tr><tr><td>Who builds it</td><td>One team in one factory</td><td>A general contractor and several trades</td></tr><tr><td>Disruption at home</td><td>Foundation, delivery and hook-up only</td><td>An open building site in your backyard</td></tr></table><p>Why the difference? Most of a site-built home's price goes to contractor margins, subcontractor markups, delays and rework. See <a href="/blog/where-the-60-goes">where the 60% goes</a>.</p>`],
      ['What you can use a backyard ADU for', `<p>Owners use the Reflecta ADU as a <strong>guest house</strong>, a <strong>short-term rental</strong>, a <strong>home office or studio</strong>, or a home for a parent or adult child. Because the mirrored glass reflects the garden around it, the ADU blends into the yard instead of blocking it. If you plan to rent it, run the numbers first with <a href="/blog/glamping-rental-math">our rental math guide</a>.</p>`],
      ['How ordering works', `<p>Four steps: we confirm the design and your site details and prepare drawings for permits; we build the home in our factory; we ship it complete; and it is set on your prepared foundation and connected. A refundable $500 reservation holds your build slot. <a href="/blog/after-you-order">See every step</a>.</p>`]
    ],
    faqs: [['How much does a prefab ADU cost?', 'The Reflecta ADU starts at $65,000 for 20 m², and the 28 m² Reflecta Studio starts at $85,000. Your foundation, delivery, utility connections and local permit fees are added to that and depend on your land.'],
      ['How long does it take to get a prefab ADU?', 'About 90 days from order to delivery. Permits and site preparation run at the same time as the factory build.'],
      ['Do I need a permit for an ADU?', 'Almost always. Rules depend on your city or county. We prepare the drawings you need for your permit application.'],
      ['Is a prefab ADU cheaper than building one on site?', 'Usually. Building in a factory removes most contractor margins, weather delays and rework, so Origin homes cost up to 60% less than a comparable site-built home.'],
      ['Can I rent out a backyard ADU?', 'In many places, yes, as a long-term or short-term rental. Check your local short-term rental rules before you buy.']],
    products: [ADU, STUDIO]
  },
  'mirror-homes': {
    path: '/mirror-homes', interest: 'Mirror home', img: 'cube.jpg', imgAlt: 'A mirrored Reflecta home on its deck reflecting the trees around it',
    title: 'Mirror Homes & Mirror Cabins for Sale · Reflecta by Origin',
    description: 'Reflecta mirror homes and mirror cabins, clad in reflective glass and built complete in our factory. From $65,000, delivered worldwide in about 90 days.',
    kicker: 'Mirror homes', h1: 'Mirror homes that disappear into the landscape',
    lede: 'Reflecta is our collection of mirrored glass homes and cabins: 20 m² to 60 m² and up, built complete in our factory and delivered anywhere.',
    facts: [['From $65,000', 'Reflecta ADU, 20 m²'], ['From $85,000', 'Reflecta Studio, 28 m²'], ['60 m² +', 'Custom Resort Homes, priced per project'], ['Worldwide', 'Delivered complete, ready to install']],
    sections: [
      ['What is a mirror house?', `<p>A <strong>mirror house</strong> is a home clad in reflective glass. From outside it reflects the trees, sky, desert or ocean around it, so it seems to vanish. From inside, you look out through the glass while staying private. <a href="/blog/what-is-a-mirror-house">Read the full explainer</a>.</p>`],
      ['How the mirrored glass works', `<p>The glass carries a reflective coating. When it is brighter outside than inside, which is most of the day, the outside face acts like a mirror and the inside face like a window. At night, with lights on inside, curtains or blinds give privacy. Reflective glazing also cuts heat from direct sun compared with clear glass, and insulated glazing with factory-installed climate control keeps the home comfortable.</p>`],
      ['The Reflecta collection', `<p><strong>Reflecta ADU (20 m², from $65,000):</strong> a mirrored guest house, rental or studio for a backyard. <strong>Reflecta Studio (28 m², from $85,000):</strong> a complete home with bedroom, bathroom and kitchen. <strong>Resort Home (60 m² and up):</strong> custom mirror homes for hotels, resorts and glamping sites, from 1 to 100 units. See <a href="/#adu">models and prices</a>.</p>`],
      ['Where a mirror cabin works best', `<p>Mirror cabins shine wherever the setting is the point: forests, dunes, deserts, mountains and coastlines. They make a small home feel much larger because every wall opens to the view, and they photograph beautifully, which is why they book well as <a href="/glamping-cabins">glamping and resort cabins</a>.</p>`],
      ['Built in a factory, not on your land', `<p>Every Reflecta home is designed, engineered and finished in Origin's own factory, then shipped complete. That is how we hold a fixed price and a build time of about 90 days, and why our homes cost up to 60% less than a comparable home built on site.</p>`]
    ],
    faqs: [['How much does a mirror house cost?', 'Reflecta mirror homes start at $65,000 for the 20 m² ADU and $85,000 for the 28 m² Studio. Custom resort homes from 60 m² are priced per project. Foundation, delivery, connections and permits are extra.'],
      ['Can people see into a mirror house?', 'Not during the day, when it is brighter outside. At night, with lights on inside, curtains or blinds give privacy.'],
      ['Do birds fly into mirror houses?', 'Reflective glass can confuse birds. Bird-safe patterns or films on the glass reduce the risk.'],
      ['Are mirror homes comfortable in hot or cold climates?', 'Yes. They use insulated glazing and climate control installed in the factory, and reflective glass reduces solar heat gain compared with clear glass.'],
      ['Where can you build a mirror cabin?', 'Almost anywhere with a suitable foundation and permits: backyards, forests, dunes, deserts and coastlines. Origin delivers worldwide.']],
    products: [ADU, STUDIO]
  },
  'prefab-luxury-homes': {
    path: '/prefab-luxury-homes', interest: 'Prefab luxury home', img: 'factory-2.jpg', imgAlt: 'Reflecta homes being built inside the Origin factory',
    title: 'Prefab Luxury Homes, Built in Our Factory · Origin',
    description: 'Luxury prefab and modular homes designed, built and finished in Origin’s own factory, then delivered complete. Fixed price, about 90 days, up to 60% less than building on site.',
    kicker: 'Prefab luxury homes', h1: 'Luxury homes, built in a factory and delivered complete',
    lede: 'Origin designs, engineers and finishes every home under one roof, so you get architect-level design at a fixed price, in about 90 days.',
    facts: [['Up to 60%', 'Less than a comparable site-built home'], ['~90 days', 'From order to delivery'], ['1 team', 'Design, build, shipping and installation'], ['Fixed price', 'Agreed when you sign']],
    sections: [
      ['What is a prefab luxury home?', `<p>A <strong>prefab (or modular) luxury home</strong> is built in sections or as a complete unit in a factory, then delivered to your land. "Luxury" is about the design and finishes, not the method: steel, glass and wood cut and fitted to tight tolerances, inspected before they ship, and finished inside before they leave.</p>`],
      ['Why build a luxury home in a factory?', `<p>Indoors, materials stay dry, work is repeatable and every step is checked. There is no chain of contractors and no weather to work around. That removes most of the margins, markups, delays and rework that make site-built homes expensive and unpredictable. <a href="/blog/where-the-60-goes">Here is where the 60% goes</a>.</p>`],
      ['Prefab vs. modular vs. site-built', `<table class="cmp"><tr><th></th><th>Origin (factory-built)</th><th>Site-built</th></tr><tr><td>Price</td><td>Fixed for the home</td><td>Estimate, often exceeded</td></tr><tr><td>Timeline</td><td>About 90 days</td><td>Often a year or more</td></tr><tr><td>Quality control</td><td>Indoors, inspected before shipping</td><td>Depends on each trade and the weather</td></tr><tr><td>What stays local</td><td>Foundation, delivery, utilities, permits</td><td>Everything</td></tr></table>`],
      ['Our homes', `<p>The <a href="/adu">Reflecta ADU</a> (20 m², from $65,000), the Reflecta Studio (28 m², from $85,000), custom <a href="/glamping-cabins">Resort Homes</a> from 60 m² for hotels and resorts, and Origin Villas, multi-bedroom luxury homes, coming soon. All share our signature <a href="/mirror-homes">mirrored glass</a> design.</p>`],
      ['Is factory-built lower quality?', `<p>The opposite is usually true, for the same reason cars are built in factories: repeatable work in a controlled space produces a better result. Every Origin home is inspected before it ships.</p>`]
    ],
    faqs: [['Are prefab homes cheaper than site-built homes?', 'Usually. Factory building removes most contractor margins, subcontractor and supplier markups, weather delays and rework. Origin homes cost up to 60% less than a comparable site-built home.'],
      ['Are prefab luxury homes good quality?', 'Yes. They are built indoors to tighter tolerances, kept dry, and inspected before they ship.'],
      ['How long does a prefab home take to build?', 'An Origin home takes about 90 days from order to delivery, with permits and site work done at the same time.'],
      ['What is not included in the factory price?', 'Your foundation, delivery, utility connections and local permit fees, because they depend on your land and your town.'],
      ['Do you deliver outside the US?', 'Yes. Origin homes are shipped complete and delivered all over the world.']],
    products: [ADU, STUDIO]
  },
  'glamping-cabins': {
    path: '/glamping-cabins', interest: 'Resort Home', img: 'resort-dunes.jpg', imgAlt: 'Mirrored Reflecta units across a dune resort at sunset',
    title: 'Luxury Glamping Cabins & Resort Units · Mirror Cabins by Origin',
    description: 'Factory-built luxury glamping cabins and mirror resort units for hotels, resorts and landowners. 1 to 100 units, delivered finished and guest-ready in about 90 days.',
    kicker: 'Glamping cabins for resorts', h1: 'Luxury glamping cabins that arrive finished and guest-ready',
    lede: 'Mirrored Reflecta units for hotels, resorts, wineries and landowners. From one cabin to 100, built in our factory while your site is prepared.',
    facts: [['1–100 units', 'Per project'], ['~90 days', 'Factory build, alongside your site work'], ['From $65,000', 'Per unit, Reflecta ADU'], ['Guest-ready', 'Bathroom, kitchenette and climate control installed']],
    sections: [
      ['Why mirror cabins work for glamping', `<p>A mirrored cabin disappears into the landscape, gives guests the view on every side and keeps them private. It photographs beautifully, which matters on booking sites where the first photo decides the click. Distinctive architecture is a big part of why guests book, and why design stays can charge more than ordinary cabins.</p>`],
      ['How to open without a building site', `<p>Choose your land and confirm zoning, plan the site for privacy and views, prepare simple foundations and utilities, and have finished units delivered and set in place. The slowest part of opening a resort, construction, moves off your land. <a href="/blog/open-a-glamping-resort">Read the step-by-step guide</a>.</p>`],
      ['Will a glamping cabin pay for itself?', `<p>Work it out with four numbers: nightly rate, occupancy, running costs and the total cost of the cabin on your land. Use the rates of unique stays near you and conservative occupancy. <a href="/blog/glamping-rental-math">Run the math with our guide</a>.</p>`],
      ['Resort Homes for hotels and developers', `<p>For larger projects, our Resort Home is a custom mirror home from 60 m², priced per project, for 1 to 100 units. One partner handles design, factory build, shipping and installation, instead of a chain of contractors.</p>`]
    ],
    faqs: [['How much does a luxury glamping cabin cost?', 'Reflecta units start at $65,000 for 20 m² and $85,000 for 28 m². Custom Resort Homes from 60 m² are priced per project. Add foundation, delivery, connections and permits.'],
      ['How fast can I open a glamping site?', 'Units take about 90 days to build in our factory, at the same time as your permits and site work, so you can open in months, not years.'],
      ['How many glamping units should I start with?', 'Start with what your permits, budget and site allow. A few well-placed units can test demand before you expand.'],
      ['Do I still need a contractor?', 'Only locally, for foundations and utility connections. The units arrive finished from our factory.']],
    products: [ADU, STUDIO]
  }
};

export default async function handler(req, res) {
  const key = String(req.query.p || '').replace(/[^a-z-]/g, '');
  const P = PAGES[key];
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!P) return res.status(404).send('Not found');
  const url = SITE + P.path;
  const posts = (await allPosts()).slice(0, 3);
  const graph = [
    { '@type': 'WebPage', '@id': url, url, name: P.title, description: P.description, inLanguage: 'en', primaryImageOfPage: IMG(P.img), publisher: ORG, about: P.kicker },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: P.kicker, item: url }] },
    { '@type': 'FAQPage', mainEntity: P.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...P.products.map(m => ({ '@type': 'Product', name: m.name, description: `${m.name}: ${m.size} luxury mirror home, built complete in Origin's factory.`, image: IMG(m.img), brand: { '@type': 'Brand', name: 'Reflecta by Origin' }, manufacturer: ORG,
      offers: { '@type': 'Offer', price: m.price, priceCurrency: 'USD', availability: 'https://schema.org/PreOrder', url: SITE + m.anchor, seller: ORG } }))
  ];
  const html = page({
    title: P.title, description: P.description, canonical: url, image: IMG(P.img), jsonld: graph, preload: IMG(P.img),
    body: `<section class="hero" id="subscribe"><img src="${IMG(P.img)}" alt="${esc(P.imgAlt)}" fetchpriority="high"><div class="in"><span class="k">${esc(P.kicker)}</span><h1>${esc(P.h1)}</h1><p class="lede">${esc(P.lede)}</p>
<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><a class="btn" href="${P.products[0].anchor}">See models and prices</a><a class="btn" href="#guide" style="background:transparent;border:2px solid #fff">Get the free guide</a></div></div></section>
<main><nav aria-label="Breadcrumb" class="fine" style="margin-bottom:18px"><a href="/" style="color:#8c8683">Home</a> / ${esc(P.kicker)}</nav>
<div class="facts">${P.facts.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
<div class="body" style="max-width:820px">${P.sections.map(([h, c]) => `<h2>${esc(h)}</h2>${c}`).join('')}
<h2>Frequently asked questions</h2>${P.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="fine">Prices are starting prices before foundation, delivery, installation, utility connections and permits.</p></div>
<section class="cta" id="guide"><span class="k">Free guide + The Origin Letter</span><h2>Get prices, specs and the free 5-day course.</h2><p style="margin:0;color:#c9c4c1;font-size:17px">One email a week on ADUs, mirror homes and resorts. Unsubscribe any time.</p>${subForm('landing-' + key, 'Send it to me', P.interest)}</section>
${posts.length ? `<section class="more"><h2>From the Origin Blog</h2><div class="grid">${posts.map(r => `<a class="card" href="/blog/${esc(r.slug)}">${r.thumbnail_url ? `<div class="ph"><img src="${esc(r.thumbnail_url)}" alt="${esc(r.thumbnail_alt || r.title)}" loading="lazy"></div>` : ''}<h3>${esc(r.title)}</h3></a>`).join('')}</div></section>` : ''}
${exploreBox(P.path)}</main>`
  });
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(html);
}

export const LANDING = Object.values(PAGES).map(p => ({ path: p.path, title: p.title, description: p.description }));
