// Stores which rides the family rode. GET /ticks = everyone may read. POST /ticks = needs the x-key header.
// State is two sets, log (rides ridden) and gone (rides un-ticked). A POST adds both sets to what is stored, so two phones can never
// overwrite each other and a repeated request changes nothing.
// kv holds shared settings ({key: {v, t}}: park changes, skips, checklist, "not for us", day notes); the newest t wins per key.
const key = e => `${e.id}|${e.t}`;
const clean = a => (Array.isArray(a) ? a : []).filter(e => e && typeof e.id === 'string' && e.id.length <= 120 && Number.isFinite(e.t)).slice(0, 3000).map(e => ({ id: e.id, t: e.t }));
const union = (a, b) => [...new Map([...a, ...b].map(e => [key(e), e])).values()];
const okV = v => v == null || typeof v === 'number' || (typeof v === 'string' && v.length <= 2000);
const cleanKV = o => Object.fromEntries(Object.entries(o && typeof o === 'object' && !Array.isArray(o) ? o : {})
  .filter(([k, x]) => k.length <= 80 && x && Number.isFinite(x.t) && okV(x.v)).slice(0, 3000).map(([k, x]) => [k, { v: x.v ?? null, t: x.t }]));
const mergeKV = (a, b) => { const o = { ...a }; for (const [k, x] of Object.entries(b)) if (!o[k] || x.t > o[k].t) o[k] = x; return o; };
export default {
  async fetch(req, env) {
    const o = req.headers.get('origin') || '';
    const h = { 'content-type': 'application/json', vary: 'origin' };
    if (env.ALLOWED_ORIGINS.split(',').includes(o)) Object.assign(h, { 'access-control-allow-origin': o, 'access-control-allow-headers': 'content-type,x-key', 'access-control-allow-methods': 'GET,POST,OPTIONS' });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (new URL(req.url).pathname !== '/ticks') return new Response('{"error":"not found"}', { status: 404, headers: h });
    let s = JSON.parse((await env.TICKS.get('state')) || '{"log":[],"gone":[]}');
    if (req.method === 'POST') {
      if (!env.WRITE_KEY || req.headers.get('x-key') !== env.WRITE_KEY) return new Response('{"error":"bad key"}', { status: 401, headers: h });
      let b; try { b = await req.json(); } catch { return new Response('{"error":"bad json"}', { status: 400, headers: h }); }
      const next = { log: union(s.log, clean(b.log)), gone: union(s.gone, clean(b.gone)), kv: mergeKV(s.kv || {}, cleanKV(b.kv)) };
      if (next.log.length !== s.log.length || next.gone.length !== s.gone.length || JSON.stringify(next.kv) !== JSON.stringify(s.kv || {})) await env.TICKS.put('state', JSON.stringify(next)); // KV free tier allows few writes a day, so only write news
      s = next;
    } else if (req.method !== 'GET') return new Response('{"error":"method"}', { status: 405, headers: h });
    const gone = new Set(s.gone.map(key));
    return new Response(JSON.stringify({ log: s.log.filter(e => !gone.has(key(e))), gone: s.gone, kv: s.kv || {} }), { headers: h });
  },
};
