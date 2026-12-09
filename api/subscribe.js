// Vercel serverless function: every site form posts here, and we add the subscriber to beehiiv.
// Set BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID in Vercel > Project > Settings > Environment Variables.
// Which home the person is interested in, from the form they used or the home they picked.
// Each home enrolls the subscriber in its own beehiiv automation (IDs set in Vercel env vars).
const HOMES = {
  adu: { label: 'Reflecta ADU', env: 'BEEHIIV_AUTOMATION_ADU' },
  studio: { label: 'Reflecta Studio', env: 'BEEHIIV_AUTOMATION_STUDIO' },
  resort: { label: 'Resort Home', env: 'BEEHIIV_AUTOMATION_RESORT' },
  villas: { label: 'Origin Villas', env: 'BEEHIIV_AUTOMATION_VILLAS' },
  general: { label: 'General', env: 'BEEHIIV_AUTOMATION_GENERAL' }
};
function pickHome(interest, source) {
  const t = (String(interest || '') + ' ' + String(source || '')).toLowerCase();
  if (/villa/.test(t)) return 'villas';
  if (/resort|hotel|calc|glamping/.test(t)) return 'resort';
  if (/studio/.test(t)) return 'studio';
  if (/adu/.test(t)) return 'adu';
  return 'general';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
  const { BEEHIIV_API_KEY, BEEHIIV_PUBLICATION_ID } = process.env;
  if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) return res.status(500).json({ error: 'beehiiv not configured' });
  const custom_fields = [];
  const add = (name, v) => { if (v) custom_fields.push({ name, value: String(v).slice(0, 200) }); };
  add('First Name', b.firstName || b.name);
  add('Interest', b.interest);
  add('Phone', b.phone);
  add('Signup Form', b.source);
  const home = pickHome(b.interest, b.source);
  add('Home', HOMES[home].label);
  const auto = process.env[HOMES[home].env];
  const automation_ids = auto ? auto.split(',').map(s => s.trim()).filter(Boolean) : undefined;
  try {
    const r = await fetch(`https://api.beehiiv.com/v2/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${BEEHIIV_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, reactivate_existing: true, send_welcome_email: true, utm_source: 'originhomes.studio', utm_medium: 'website', utm_campaign: b.source || 'form', referring_site: b.page || 'https://originhomes.studio', custom_fields, ...(automation_ids ? { automation_ids } : {}) })
    });
    if (!r.ok) { console.error('beehiiv', r.status, await r.text()); return res.status(502).json({ error: 'Subscribe failed' }); }
    return res.status(200).json({ ok: true, home });
  } catch (e) { console.error(e); return res.status(502).json({ error: 'Subscribe failed' }); }
}
