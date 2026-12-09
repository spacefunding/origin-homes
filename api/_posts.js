// Launch articles, served at /blog/<slug> next to beehiiv posts. A beehiiv post with the same slug replaces one.
const S = 'https://originhomes.studio/web/';
const d = s => Math.floor(new Date(s + ' 12:00 UTC').getTime() / 1000);
const faq = qs => `<h2>Frequently asked questions</h2>` + qs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('');
const post = (slug, date, img, alt, title, subtitle, html, faqs) => ({ slug, title, subtitle, thumbnail_url: S + img, thumbnail_alt: alt, publish_date: d(date), authors: ['Origin'], faqs, content: { free: { web: html + faq(faqs) } }, local: true });

export const LOCAL_POSTS = [
post('adu-cost-2027', 'Dec 08, 2026', 'adu-coast.jpg', 'Two black Reflecta ADUs among pines reflecting the ocean',
'What a Backyard ADU Really Costs in 2027', 'The four lines on every ADU budget, and why site-built guest houses run over.',
`<p><strong>Short answer:</strong> a Reflecta ADU starts at $55,000 for 20 m², and the 28 m² Reflecta Studio starts at $75,000. Both are built complete in our factory. Your total also depends on the foundation, delivery to your land, and connecting water and power.</p>
<h2>The four lines on every ADU budget</h2>
<p>Every accessory dwelling unit, whether it is built on site or in a factory, ends up with the same four costs. Ask any builder to show you all four before you compare prices.</p>
<p><strong>1. The home itself.</strong> With a factory-built ADU this is a fixed number agreed when you sign. With a site-built ADU it is an estimate that moves as the project moves.</p>
<p><strong>2. The foundation.</strong> Most small homes sit on screw piles or a simple concrete slab. Piles are fast and work on slopes; a slab suits flat, stable ground.</p>
<p><strong>3. Delivery.</strong> Priced by distance from the factory and how easily a truck and crane can reach your site.</p>
<p><strong>4. Connections and permits.</strong> Water, power and sewer hookups, plus the permit fees your local authority sets. These vary more by town than by builder.</p>
<h2>Why site-built ADUs run over budget</h2>
<p>On an open site, every week of rain, every missing subcontractor and every change order lands on your bill. Materials sit outside, crews wait on each other, and small delays stack up into months.</p>
<p>In a factory, the home is built indoors on a fixed schedule by one team. Frame, glass, plumbing, wiring and finishes are done under one roof, so the price on your drawings is the price you pay for the home.</p>
<h2>How to compare two ADU quotes</h2>
<p>Put both quotes side by side and check that each covers the same four lines. A low headline price often leaves out the foundation or the connections. Then ask how long the home takes to build and what happens to the price if that date slips.</p>
<h2>What a Reflecta ADU includes</h2>
<p>A Reflecta ADU arrives finished: mirrored glass walls, bathroom, kitchenette, lighting and climate control are installed in the factory. On site, the work is the foundation, setting the home and connecting utilities.</p>`,
[['How much does a backyard ADU cost in 2027?', 'A Reflecta ADU starts at $55,000 for 20 m² and the 28 m² Reflecta Studio starts at $75,000. Add your foundation, delivery, utility connections and local permit fees to get the full budget.'],
 ['Is a prefab ADU cheaper than a site-built one?', 'Usually, yes. Building in a factory removes most contractor margins, weather delays and rework. Origin homes cost up to 60% less than a comparable site-built home.'],
 ['How long does it take to get an ADU?', 'An Origin home takes about 90 days from order to delivery. Permits and site preparation run at the same time as the build.']]),

post('where-the-60-goes', 'Dec 05, 2026', 'factory-2.jpg', 'Reflecta homes being built inside the Origin factory',
'Prefab vs. Site-Built: Where the 60% Goes', 'Most of a home’s price is middlemen. Here is what disappears when one factory builds it all.',
`<p><strong>Short answer:</strong> on a site-built home, a large share of the price goes to contractor margins, subcontractor markups, supplier markups, delays and rework. When one factory designs, builds and finishes the home, most of those layers disappear. That is how Origin homes cost up to 60% less.</p>
<h2>Where the money goes on a site-built home</h2>
<p>A traditional build passes through many hands. A general contractor adds overhead and margin. Each trade, from framing to electrical, adds its own markup. Materials pass through distributors who each take a cut. Then there is the hidden cost: weeks lost to weather, crews waiting on each other, and work that has to be redone.</p>
<h2>What changes in a factory</h2>
<p>In our factory, steel, glass and wood are cut, fitted and finished in one place by one team. We buy materials in volume, build on a production line, and inspect every home before it ships. There is no chain of contractors to pay, and no weather to work around.</p>
<h2>Is factory-built lower quality?</h2>
<p>The opposite is usually true. Indoors, materials stay dry, tolerances are tighter and every step is checked. The same reason cars are built in factories applies to homes: repeatable work in a controlled space produces a better result.</p>
<h2>What you still pay for on site</h2>
<p>A factory cannot pour your foundation or connect your utilities. Those costs stay local. But the largest and least predictable part of the budget, the home itself, becomes a fixed price.</p>`,
[['Why are prefab homes cheaper?', 'Building in a factory removes most contractor margins, subcontractor and supplier markups, weather delays and rework. Origin homes cost up to 60% less than a comparable site-built home.'],
 ['Are factory-built homes good quality?', 'Yes. Homes built indoors stay dry, are made to tighter tolerances and are inspected before they ship.'],
 ['What is not included in a factory price?', 'Your foundation, delivery, utility connections and local permit fees are separate, because they depend on your land.']]),

post('glamping-rental-math', 'Dec 02, 2026', 'resort-dunes.jpg', 'Mirrored Reflecta units across a dune resort at sunset',
'Can a Mirror Cabin Pay for Itself?', 'How to work out whether a mirror cabin will earn back what it costs, before you buy one.',
`<p><strong>Short answer:</strong> it can, if the location draws guests and you price it like a design stay, not a standard cabin. Work it out with four numbers: nightly rate, occupancy, running costs and the total cost of the cabin on your land.</p>
<h2>The four numbers that decide it</h2>
<p><strong>Nightly rate.</strong> Look at what unique stays near you charge, not ordinary rentals. Distinctive architecture is a large part of why guests book.</p>
<p><strong>Occupancy.</strong> Be conservative. Use the occupancy of comparable stays in your area, and plan for a quieter season.</p>
<p><strong>Running costs.</strong> Booking platform fees, cleaning, linens, utilities, insurance, maintenance and, if you have one, a manager or land partner.</p>
<p><strong>Total cost.</strong> The cabin plus foundation, delivery, connections and permits.</p>
<h2>How to run the math</h2>
<p>Multiply nightly rate by booked nights in a year to get revenue. Subtract running costs to get what you keep. Divide the total cost by what you keep each year to see how many years it takes to earn the cabin back.</p>
<h2>Why mirror cabins book well</h2>
<p>A mirrored cabin disappears into its landscape and gives guests the view on every side while keeping them private. That makes it photograph well, which matters on booking sites where the first photo decides the click.</p>
<h2>Where the math goes wrong</h2>
<p>The most common mistakes are optimistic occupancy, forgetting platform fees, and a build that runs late, which delays the first booking. A fixed price and a fixed 90-day build remove the last one.</p>`,
[['How much can a glamping cabin earn?', 'It depends on your nightly rate, occupancy and running costs. Use the rates of unique stays near you and conservative occupancy to estimate it.'],
 ['What costs should I include?', 'Platform fees, cleaning, linens, utilities, insurance, maintenance, and any management or land-partner share.'],
 ['How long does an Origin cabin take to build?', 'About 90 days from order to delivery, built complete in our factory.']]),

post('what-is-a-mirror-house', 'Nov 28, 2026', 'cube.jpg', 'A mirrored Reflecta home on its deck',
'What Is a Mirror House?', 'Why a home wrapped in one-way glass reflects the land outside and keeps the view inside.',
`<p><strong>Short answer:</strong> a mirror house is a home clad in reflective glass. From outside it reflects the trees, sky or ocean around it, so it seems to disappear. From inside, you see out through the glass while staying private.</p>
<h2>How the glass works</h2>
<p>The glass has a reflective coating. When it is brighter outside than inside, which is most of the day, the outside face acts like a mirror and the inside face acts like a window. At night, with lights on inside, curtains or blinds give privacy.</p>
<h2>Why people choose one</h2>
<p>A mirror house puts the landscape first. It works in forests, dunes, deserts and on the coast, and makes a small home feel much larger because every wall opens to the view.</p>
<h2>Is it comfortable year-round?</h2>
<p>Comfort comes from insulated glazing and climate control installed in the factory. Reflective glass also reduces the heat from direct sun compared with clear glass.</p>
<h2>Reflecta, our mirror home</h2>
<p>Reflecta is Origin's collection of mirror homes, from the 20 m² ADU to the 28 m² Studio and larger resort homes. Every one is built complete in our factory and delivered ready to install.</p>`,
[['Can people see into a mirror house?', 'Not during the day, when it is brighter outside. At night, with lights on inside, use curtains or blinds for privacy.'],
 ['Do birds fly into mirror houses?', 'Reflective glass can confuse birds. Bird-safe patterns or films on the glass reduce the risk.'],
 ['Where can a mirror house be built?', 'Almost anywhere with a suitable foundation: backyards, forests, dunes, deserts and coastlines.']]),

post('open-a-glamping-resort', 'Nov 25, 2026', 'beach.jpg', 'A Reflecta home near the beach',
'How to Open a Glamping Resort Without a Building Site', 'Open in months, not years, by having every unit arrive finished.',
`<p><strong>Short answer:</strong> choose your land, get permits, prepare simple foundations and utilities, then have finished units delivered and set in place. With factory-built units, the slowest part of opening a resort, construction, moves off your land.</p>
<h2>Step 1: the land and the permits</h2>
<p>Start with zoning. Check whether short-term rentals and the number of units you want are allowed, and what your local authority needs for water, sewer and access.</p>
<h2>Step 2: plan the site</h2>
<p>Lay out units for privacy and views, then plan paths, parking, lighting and utility runs. Fewer, better-placed units often earn more than many crowded ones.</p>
<h2>Step 3: build the units in a factory</h2>
<p>While the site is prepared, the units are built indoors at the same time. Each arrives finished, with bathroom, kitchenette and climate control installed.</p>
<h2>Step 4: deliver, connect and open</h2>
<p>Units are set on their foundations and connected. Furnish, photograph and list. You open with one partner responsible from design to delivery instead of a chain of contractors.</p>`,
[['How long does it take to open a glamping resort?', 'With factory-built units, building takes about 90 days and runs alongside permits and site work.'],
 ['How many units should I start with?', 'Start with what your permits, budget and site allow. A few well-placed units can test demand before you expand.'],
 ['Do I need a contractor?', 'You need local help for foundations and utility connections. The units themselves arrive finished from our factory.']]),

post('after-you-order', 'Nov 21, 2026', 'desert.jpg', 'A Reflecta home in the desert',
'Ordered a Factory-Built Home. What Happens Next?', 'The four steps from your order to your first night in the home.',
`<p><strong>Short answer:</strong> four steps. We finalise the design with you, build the home in our factory, ship it complete, and set it on your prepared site. It takes about 90 days from order to delivery.</p>
<h2>1. Design</h2>
<p>We confirm the model, layout, finishes and your site details, and prepare the drawings you need for permits.</p>
<h2>2. Build</h2>
<p>Your home is built on our production line: frame, glass, plumbing, wiring and finishes, all indoors, then inspected before it leaves.</p>
<h2>3. Ship</h2>
<p>The home is packed and shipped complete. One team coordinates logistics from our factory to your land, anywhere on Earth.</p>
<h2>4. Install</h2>
<p>While the home is being built, your site is prepared with the foundation and utility connections. On arrival the home is set in place and connected, ready to live in.</p>`,
[['How long does delivery take?', 'About 90 days from order to delivery, depending on your location.'],
 ['What do I need to prepare?', 'A foundation, access for delivery, and water and power connections, plus local permits.'],
 ['Do you deliver internationally?', 'Yes. Origin homes have been delivered all over the world.']])
];
