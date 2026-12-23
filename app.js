'use strict';
// Data: PARKS, RIDES, DAYS from data.js. Live: api.themeparks.wiki (waits, hours) + open-meteo (weather).
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const TZ = 'America/New_York';
const DEPART = new Date('2026-12-17T14:30:00Z'); // 14:30 London (GMT)
const untilFlight = () => { const ms = Math.max(0, DEPART - Date.now()); return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60]; }; // days, hours, minutes, seconds
const RIDE = Object.fromEntries(RIDES.map(r => [r.id, r]));
const DAY = Object.fromEntries(DAYS.map(d => [d.date, d]));
const KID_MIN_IN = 48; // Elysia 122cm = 48.0in, Mason 136cm = 53.5in

// ---------- storage ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
// Live shows with no entry in SHOWS, and characters met, are logged by name: s:<park>:<name>, c:<park>:<name>
const extra = id => { const m = /^([sc]):(\w+):(.+)$/.exec(id); return m && PARKS[m[2]] ? { id, name: m[3], park: m[2], x: m[1], type: m[1] === 'c' ? 'Character' : 'Show', img: m[1] === 's' ? showImg(m[3], m[2]) : '' } : null; };
const SHOWID = new Set(SHOWS.map(s => s.id)), known = id => RIDE[id] || SHOWID.has(id) || !!extra(id); // shows and characters are ticked in the same shared log as rides
let LOG = load('wdw.log', []).filter(e => known(e.id));  // rides taken off the plan (Dumbo and the other little-kid rides) are dropped from old logs          // [{id, t}]
let GONE = load('wdw.gone', []);        // un-ticked entries, kept so the other phone drops them too
const logKey = e => `${e.id}|${e.t}`;
// Shared ticks: every change goes to the trip-ticks Worker, which merges what each phone sends. Offline just retries next time.
function saveLog() { save('wdw.log', LOG); save('wdw.gone', GONE); syncLog(); }
let syncing = false, again = false;
async function syncLog(pull) { // pull = just look for news (GET); otherwise send ours too (POST)
  if (!window.TICKS_URL) return;
  if (syncing) { if (!pull) again = true; return; }
  syncing = true; let unsent = false;
  try {
    const r = await fetch(window.TICKS_URL, pull ? {} : { method: 'POST', headers: { 'content-type': 'application/json', 'x-key': window.TICKS_KEY || '' }, body: JSON.stringify({ log: LOG, gone: GONE, kv: KV }) });
    if (!r.ok) throw 0;
    const m = await r.json(), onSrv = new Set([...m.log, ...m.gone].map(logKey)), sig = () => LOG.map(logKey).sort().join() + '|' + GONE.length + '|' + JSON.stringify(KV), before = sig();
    const uni = (x, y) => [...new Map([...x, ...y].map(e => [logKey(e), e])).values()]; // keep ticks made while the request was in flight
    unsent = !!pull && (LOG.some(e => !onSrv.has(logKey(e))) || GONE.some(e => !onSrv.has(logKey(e))) || (!!m.kv && Object.entries(KV).some(([k, x]) => !m.kv[k] || x.t > m.kv[k].t))); // something only this phone knows: send it
    GONE = uni(m.gone, GONE); const g = new Set(GONE.map(logKey)); LOG = uni(m.log, LOG).filter(e => !g.has(logKey(e)) && known(e.id)); save('wdw.log', LOG); save('wdw.gone', GONE);
    for (const [k, x] of Object.entries(m.kv || {})) if (!KV[k] || x.t > KV[k].t) KV[k] = x; save('wdw.kv', KV);
    if (before !== sig() && typeof render === 'function') render();
  } catch { /* offline or key missing: ticks stay on this phone until the next sync */ }
  syncing = false;
  if (again || unsent) { again = false; syncLog(); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncLog(); });
setTimeout(syncLog, 300);
setInterval(() => { if (!document.hidden) syncLog(true); }, 8000); // the other phone's ticks show up on their own
// Shared settings, synced with the ticks: park:DATE (park or 'none', '' = the plan's), skip:DATE|ID, check:KEY, nope:ID ("not for us"), note:DATE. Newest change wins
const KV = load('wdw.kv', {});
const kv = k => KV[k]?.v;
function setKV(k, v) { KV[k] = { v, t: Date.now() }; save('wdw.kv', KV); syncLog(); }
{ // one-off: this phone's settings from before they were shared (t=1, so anything already shared wins)
  for (const [d, p] of Object.entries(load('wdw.park', {}))) KV['park:' + d] ||= { v: p, t: 1 };
  for (const k of load('wdw.skip', [])) KV['skip:' + k] ||= { v: 1, t: 1 };
  for (const [k, v] of Object.entries(load('wdw.check', {}))) if (v) KV['check:' + k] ||= { v: 1, t: 1 };
  ['wdw.park', 'wdw.skip', 'wdw.check'].forEach(k => localStorage.removeItem(k)); save('wdw.kv', KV);
}
const skipped = (id, date) => !!date && !!kv(`skip:${date}|${id}`);
const nope = id => !!kv('nope:' + id);

const orlandoDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d);
const fmtDay = (iso, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const hhmm = iso => typeof iso === 'string' ? esc(iso.slice(11, 16)) : '';
function tripNow() {
  const t = orlandoDate();
  if (t < DAYS[0].date) return { phase: 'pre', day: '2026-12-18' };
  if (t > DAYS.at(-1).date) return { phase: 'post', day: DAYS.at(-1).date };
  return { phase: 'on', day: t };
}
const parkFor = date => { const o = kv('park:' + date); return o === 'none' ? null : (PARKS[o] ? o : DAY[date]?.park || null); }; // a shared setting that names no real park is ignored
const timesDone = id => LOG.filter(l => l.id === id).length;
const doneOn = (id, date) => LOG.some(l => l.id === id && orlandoDate(new Date(l.t)) === date);

// ---------- live data ----------
const LIVE = {}, SCHED = {}, SCHEDFAIL = {};
let WX = null, POS = null;
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url); return r.json(); }
// Live status: green = fresh data from the feed (under 5 minutes old), red = offline, feed failed or data stale.
const FAIL = {}; let WXFAIL = false;
const loadMsg = (what, failed) => failed ? `<p class="sec">Couldn't load ${what}. <button type="button" data-retry>Try again</button></p>` : `<p class="sec">Loading ${what}</p>`; // never "Loading" forever
function liveDot(parks) {
  parks = [].concat(parks);
  const at = Math.min(...parks.map(p => LIVE[p]?.at || 0));
  const ok = navigator.onLine && at && Date.now() - at < 5 * 60e3 && !parks.some(p => FAIL[p]);
  const t = at ? new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '';
  const waiting = !at && !parks.some(p => FAIL[p]) && navigator.onLine;
  const txt = waiting ? 'Connecting' : ok ? `Live · ${t}` : !navigator.onLine ? (at ? `Offline · from ${t}` : 'Offline') : at ? `Not live · from ${t}` : 'Not live';
  return `<button type="button" class="live ${waiting ? 'wait' : ok ? 'ok' : 'bad'}" data-refresh aria-label="${txt}. Tap to refresh the app" title="${ok ? 'Live from Disney.' : 'Not live right now.'} Tap to clear the cache and reload"><span class="live-dot"></span>${txt}<span aria-hidden="true"> ↻</span></button>`;
}
async function fetchLive(park, force) {
  const c = LIVE[park];
  if (c && !force && Date.now() - c.at < 120e3) return c;
  try {
    const j = await getJSON(`https://api.themeparks.wiki/v1/entity/${PARKS[park].id}/live`);
    const map = {}, shows = [], meets = new Set();
    for (const x of j.liveData || []) {
      if (/^meet /i.test(x.name) && !TICKETED.test(x.name)) meets.add(charName(x.name));
      const w = x.queue?.STANDBY?.waitTime; map[x.id] = { status: String(x.status || ''), wait: Number.isFinite(w) ? w : null };
      if (x.entityType === 'SHOW' && x.showtimes?.length && !/^meet |pianist|musician|band|drummer|marimba|gazebo|mill stage|sergio|dapper|philharmonic|eco-rhythmics|divine|kora|beats and/i.test(x.name))
        shows.push({ name: x.name.replace(/™/g, ''), times: x.showtimes.map(t => t.startTime).filter(t => typeof t === 'string' && !isNaN(Date.parse(t))).sort() });
    }
    LIVE[park] = { at: Date.now(), map, shows, meets: [...meets] }; delete FAIL[park];
    render();
  } catch (e) { console.warn(e); FAIL[park] = Date.now(); render(); }
  return LIVE[park];
}
// "Meet Anna and Elsa at Royal Sommerhus" -> "Anna and Elsa"
const charName = n => { n = n.replace(/^meet\s+/i, '').replace(/\s+(at|near|inside|in|on)\s+.*$/i, '').trim(); return (n[0].toUpperCase() + n.slice(1)).slice(0, 60); };
async function fetchSched(park) {
  if (SCHED[park]) return;
  SCHED[park] = [];
  try { SCHED[park] = (await getJSON(`https://api.themeparks.wiki/v1/entity/${PARKS[park].id}/schedule`)).schedule || []; delete SCHEDFAIL[park]; render(); }
  catch (e) { console.warn(e); delete SCHED[park]; SCHEDFAIL[park] = 1; render(); }
}
async function fetchWx() {
  try {
    WX = await getJSON('https://api.open-meteo.com/v1/forecast?latitude=28.3667&longitude=-81.5468&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset&timezone=America%2FNew_York&forecast_days=16');
    WXFAIL = false; render();
  } catch (e) { console.warn(e); WXFAIL = true; render(); }
}
function hoursFor(park, date) {
  const s = (SCHED[park] || []).filter(x => x.date === date);
  return {
    open: s.find(x => x.type === 'OPERATING'),
    early: s.find(x => /early/i.test(x.description || '')),
    party: s.find(x => x.type === 'TICKETED_EVENT' && /special/i.test(x.description || '')),
  };
}
const WMO = c => c <= 1 ? ['Sunny', 'sun'] : c <= 3 ? ['Cloudy spells', 'cloud'] : c <= 48 ? ['Foggy', 'cloud'] : c <= 67 ? ['Rain', 'rain'] : c <= 82 ? ['Showers', 'rain'] : ['Storms', 'rain'];
function wxDay(date) {
  const d = WX?.daily; if (!d) return null;
  const i = d.time.indexOf(date); if (i < 0) return null;
  return { hi: Math.round(d.temperature_2m_max[i]), lo: Math.round(d.temperature_2m_min[i]), rain: Math.round(d.precipitation_probability_max[i]) || 0, code: d.weather_code[i], sunset: hhmm(d.sunset[i]) };
}

// ---------- geo ----------
function dist(a, b) { // metres
  const R = 6371e3, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function startGeo() {
  if (!navigator.geolocation) return toast('Location is not available on this device');
  if (startGeo.id != null) return;
  save('wdw.geo', true);
  startGeo.id = navigator.geolocation.watchPosition(p => {
    const n = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy };
    const moved = !POS || dist(POS, n) > 25;
    POS = n;
    if (moved) render();
  }, e => { toast(e.code === 1 ? 'Location blocked. Allow it in your browser settings' : 'Could not get your location'); if (e.code === 1) { navigator.geolocation.clearWatch(startGeo.id); startGeo.id = null; save('wdw.geo', false); } }, { enableHighAccuracy: true, maximumAge: 15e3 });
}
const nearPark = () => POS && Object.keys(PARKS).find(k => dist(POS, PARKS[k]) < 1500);
const activePark = () => nearPark() || parkFor(tripNow().day) || 'mk';

// ---------- logging ----------
function logRide(id, date) {
  if (date && doneOn(id, date)) { // untick: remove the latest log of this ride on that day
    const i = LOG.findLastIndex(l => l.id === id && orlandoDate(new Date(l.t)) === date);
    const [gone] = LOG.splice(i, 1); GONE.push(gone); saveLog(); render();
    return toast(`Removed ${placeOf(id).name}`, () => { LOG.push({ ...gone, t: gone.t + 1 }); saveLog(); render(); });
  }
  if (tripNow().phase === 'pre') return toast('Ticking starts when the trip does, on 17 Dec');
  if (date && skipped(id, date)) setKV(`skip:${date}|${id}`, 0);
  // ticking a ride on another day's plan logs it on that day (noon Orlando), so it shows as done there
  const entry = { id, t: !date || date === orlandoDate() ? Date.now() : Date.parse(`${date}T${DAY[date]?.at?.[id] || '12:00'}:00-05:00`) };
  if (id.startsWith('c:')) SEEN.add(id);
  LOG.push(entry); saveLog(); render();
  toast(`Logged ${placeOf(id).name}`, () => { LOG = LOG.filter(l => l !== entry); GONE.push(entry); saveLog(); render(); });
}
const SEEN = new Set(); // characters ticked this session
let toastTimer;
// The toast is a popover so it sits in the top layer, above an open sheet (a plain fixed box is hidden behind it, and so is its Undo)
function hideToast() { const t = $('#toast'); t.classList.remove('on'); setTimeout(() => { if (!t.classList.contains('on') && t.matches(':popover-open')) t.hidePopover(); }, 250); }
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (undo ? '<button>Undo</button>' : '');
  if (undo) t.querySelector('button').onclick = () => { undo(); hideToast(); };
  if (t.matches(':popover-open')) t.hidePopover(); // re-show so it lands above a sheet opened since
  const host = [...document.querySelectorAll('dialog[open]')].pop() || document.body; // inside the open sheet, or the sheet would make it unclickable (Undo)
  if (t.parentNode !== host) host.append(t);
  t.showPopover(); t.offsetWidth; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, undo ? 7000 : 4000);
}

// ---------- pictures ----------
const GLYPH = {
  coaster: '<path d="M2 18c3-9 6-12 8-6s4 5 6-2 4-6 6-4"/><path d="M2 21h20"/>',
  boat: '<path d="M3 15h18l-2 4H5z"/><path d="M12 15V4l6 8h-6"/>',
  spin: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  show: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 16l-2 5M15 16l2 5"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="M10 22l2-7-3-3 1-5 4 3 3 1M9 12l-3 2"/>',
  fly: '<path d="M2 12c4-4 8-4 10 0 2-4 6-4 10 0"/><path d="M12 12v6"/>',
  car: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',
  animal: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3z"/>',
  drop: '<path d="M12 3v18M6 15l6 6 6-6"/>',
  dark: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
};
const glyphOf = t => /character/i.test(t) ? 'person' : /coaster/i.test(t) ? 'coaster' : /boat|flume|raft/i.test(t) ? 'boat' : /spinner|carousel/i.test(t) ? 'spin'
  : /train|tram/i.test(t) ? 'train' : /walk|play/i.test(t) ? 'walk' : /flying|simulator/i.test(t) ? 'fly' : /car|kart/i.test(t) ? 'car'
  : /safari|animal/i.test(t) ? 'animal' : /drop/i.test(t) ? 'drop' : /dark/i.test(t) ? 'dark' : 'show';
// A ride's photo, or a park-coloured tile with its ride-type glyph while no photo exists
const pic = (r, cls = '') => `<div class="pic ph p-${r.park} ${cls}" data-pic="${esc(r.id)}"><svg viewBox="0 0 24 24">${GLYPH[glyphOf(r.type)]}</svg>${r.img
  ? `<img src="${esc(/thumb|cover|small/.test(cls) ? r.img.replace('/1/900/506/', '/1/400/225/') : r.img)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('in')" onerror="this.remove()">` : ''}</div>`;
function away(r) { // distance from us, or null without location
  if (!POS) return null;
  const m = dist(POS, r);
  return { m, txt: m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`, walk: m < 2500 ? `${Math.max(1, Math.round(m / 70))} min walk` : 'bus or Skyliner' };
}
// Food: FOOD comes from data.js. kind q = counter meal (1 credit), s = snack (1 credit), t = sit-down (not on the free plan)
const FOODB = Object.fromEntries(FOOD.map(f => [f.id, f])), SHOWB = Object.fromEntries(SHOWS.map(f => [f.id, f])), PLACE = { ...RIDE, ...FOODB, ...SHOWB };
const placeOf = id => PLACE[id] || extra(id); // anything a tick can point at
const GSHOW = '<path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1 5.6-4.9-2.7-4.9 2.7 1-5.6L4 8.9l5.6-.7z"/>';
const showGlyph = () => `<svg class="i" viewBox="0 0 24 24">${GSHOW}</svg>`;
const nowMin = () => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format().split(':'); return +h * 60 + +m; }; // Orlando clock, in minutes
const mins = hm => +hm.slice(0, 2) * 60 + +hm.slice(3, 5);
// Today uses the live times; other days use the usual times from the feed (marked "usual time")
function showTimes(s, date) {
  const live = date === orlandoDate() && LIVE[s.park]?.shows?.find(x => x.name.startsWith(s.name));
  return live ? { times: live.times.map(t => t.slice(11, 16)), usual: false } : { times: s.t, usual: true };
}
function showRow(s, date) {
  const { times, usual } = showTimes(s, date); if (!times.length) return null;
  const pref = mins(s.pref), t = times.find(x => mins(x) >= pref) || times.at(-1), others = times.filter(x => x !== t).slice(0, 3);
  const done = doneOn(s.id, date), past = date === orlandoDate() && mins(times.at(-1)) + s.mins < nowMin();
  return { t: mins(t), html: `<li class="show-row rise ${done ? 'done' : ''} ${past ? 'past' : ''}" style="--i:${rideRow.i = (rideRow.i || 0) + 1}"><span class="show-time num">${t}</span>
    <button class="tick" data-tick="${s.id}" data-date="${date || ''}" ${date > orlandoDate() ? 'data-future aria-disabled="true"' : ''} aria-label="${done ? 'Untick' : 'Mark watched'} ${esc(s.name)}">${icon('check')}</button>
    <button class="ride-open" data-show="${s.id}">${pic(s, 'thumb')}<span class="ride-txt"><span class="rn">${esc(s.name)}</span>
    <span class="rm"><span class="tag show">${esc(s.type)}</span><span class="tag ok">Free</span>${s.mins} min${usual ? ' · usual time' : ''}${others.length ? ' · also ' + others.join(', ') : ''}</span></span></button></li>` };
}
// The day's rides in order, with shows slotted in by time. Rides get an estimated time from opening, about 45 minutes each
function dayList(rides, d, date, park) {
  const hr = hoursFor(park, date), o = hr.early || hr.open, start = o ? mins(hhmm(o.openingTime)) : 480;
  let close = hr.open ? mins(hhmm(hr.open.closingTime)) : 1320; if (close <= start) close += 1440;
  const shows = (park === d.park ? d.shows || [] : []).filter(id => !LOG.some(l => l.id === id && orlandoDate(new Date(l.t)) < date) || d.steps.some(s => s.includes(SHOWB[id]?.name))) // watched on an earlier day: off the list, unless the day is timed round it (Fantasmic, fireworks)
    .map(id => showRow(SHOWB[id], date)).filter(x => x && x.t >= start && x.t < close).sort((a, b) => a.t - b.t);
  let h = '';
  rides.forEach((r, i) => { const est = d.at?.[r.id] ? mins(d.at[r.id]) : start + i * 45; while (shows.length && shows[0].t <= est) h += shows.shift().html; h += rideRow(r, date); });
  return h + shows.map(x => x.html).join('');
}
const KIND = { q: 'Meal credit', s: 'Snack credit', t: 'Sit-down, not on plan' };
const GLYPHF = { q: '<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3Zm0 0v7"/>',
  s: '<path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11M17 7A5 5 0 0 0 7 7M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"/>',
  t: '<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1ZM6 17h12"/>' };
const walkMin = (a, b) => Math.max(1, Math.round(dist(a, b) / 70));
const foodGlyph = k => `<svg class="i" viewBox="0 0 24 24">${GLYPHF[k]}</svg>`;
function foodRow(f, rides = [], from = null) { // "from" is us; otherwise say how far it is from the nearest ride on the plan
  const n = rides.map(r => [dist(r, f), r]).sort((a, b) => a[0] - b[0])[0];
  const w = from ? `${walkMin(from, f)} min walk` : n && n[0] < 300 ? `${walkMin(n[1], f)} min from ${n[1].name}` : '';
  return `<a class="food" href="#map/${f.park}" data-focus="${f.id}"><span class="fi k-${f.kind}">${foodGlyph(f.kind)}</span><span class="ft"><b>${esc(f.name)}</b>
    <small>${esc(f.land)} · ${KIND[f.kind]}${w ? ' · ' + w : ''}</small><small class="fm">${esc(f.menu)}</small></span></a>`;
}
const nearestFood = (from, kinds, n = 3, park = null) => FOOD.filter(f => kinds.includes(f.kind) && (!park || f.park === park)).sort((a, b) => dist(from, a) - dist(from, b)).slice(0, n);
// "Getting there": how to reach the day's park from the hotel (rows come from PARKS[park].how, or the day's own `travel`)
const travelBox = (rows, park) => (rows = rows || PARKS[park]?.how) ? `<div class="go"><div class="label">Getting there from the hotel</div><dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>` : '';
function foodCard(d, park) {
  const slots = park === d.park ? d.food : [['Meals', 'Counter-service places at this park', FOOD.filter(f => f.park === park && f.kind === 'q').slice(0, 5).map(f => f.id)]];
  if (!slots?.length) return '';
  const rides = park === d.park ? d.rides.map(id => RIDE[id]) : [];
  return `<div class="card rise" style="--i:1"><div class="label"><span>Where to eat</span><span class="muted">2 meals + 1 snack each</span></div>
    ${slots.map(([when, tip, ids]) => `<div class="meal"><div class="meal-h"><b>${esc(when)}</b>${tip ? `<span class="muted">${esc(tip)}</span>` : ''}</div>${ids.map(k => foodRow(FOODB[k], rides)).join('')}</div>`).join('')}
    <p class="foot">Menus change, so check the Disney app before you queue. Order on the app from the bus or the queue to skip the counter.</p></div>`;
}
// Waits roll to their new value: render as <number-flow data-num=key data-v=value>, then hydrate after each render
const NUMS = {};
function hydrateNums(root = document) {
  if (!customElements.get('number-flow')) return;
  root.querySelectorAll('number-flow[data-num]').forEach(el => {
    const k = el.dataset.num, v = +el.dataset.v, prev = NUMS[k];
    if (el.dataset.pad && !el.format) el.format = { minimumIntegerDigits: 2 }; // countdown: 04, not 4
    if (prev != null && prev !== v) { el.update(prev); requestAnimationFrame(() => el.update(v)); } else el.update(v);
    NUMS[k] = v;
  });
}
const num = (key, v, pad) => `<number-flow data-num="${key}" data-v="${v}"${pad ? ' data-pad="1"' : ''}>${pad ? String(v).padStart(2, '0') : v}</number-flow>`;
function burst(x, y) { // little gold sparks when a ride is ticked
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const b = document.createElement('div'); b.className = 'burst'; b.style.left = x + 'px'; b.style.top = y + 'px';
  b.innerHTML = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2, d = 28 + (i % 3) * 12; return `<i style="--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--d:${(i % 4) * 20}ms"></i>`; }).join('');
  document.body.append(b); setTimeout(() => b.remove(), 900);
}

// Shows with times today (live). Christmas ones get a tag; party-only ones say so.
const XMAS = /holiday|christmas|santa|candlelight|jingle|joyful|merry|season|no[eë]l|befana|glisten|jollywood|frozen holiday|starlight|winter/i;
const TICKETED = /jollywood|very merry/i;
// photo for a live show: the planned show's own, else a name match from showpics.py, else the park's
function showImg(name, park) { return (SHOWPIC.find(([p]) => new RegExp(p, 'i').test(name)) || [])[1] || PARKPIC[park]; }
function vShows(park, max = 10) {
  const sh = LIVE[park]?.shows; if (!sh) return loadMsg('show times', FAIL[park]);
  const now = Date.now(), today = orlandoDate();
  // upcoming shows, then ones that started in the last 2 hours or were ticked today, so a show can be ticked once it is over
  const rows = sh.filter(x => !TICKETED.test(x.name)).map(x => {
    const k = SHOWS.find(s => s.park === park && x.name.startsWith(s.name)), id = k ? k.id : `s:${park}:${x.name}`;
    const next = x.times.find(t => Date.parse(t) >= now), last = x.times.filter(t => Date.parse(t) < now).at(-1), done = doneOn(id, today);
    return { ...x, k, id, next, last, done, show: next || ((done || (last && now - Date.parse(last) < 2 * 36e5)) && last) };
  }).filter(x => x.show).sort((a, b) => !a.next - !b.next || (a.next ? a.next.localeCompare(b.next) : b.last.localeCompare(a.last)));
  if (!rows.length) return '<p class="sec">No more shows today.</p>';
  return `<ul class="shows">${rows.slice(0, max).map((x, i) => `<li class="rise ${x.done ? 'done' : ''}" style="--i:${i}"${x.k ? ` data-show="${x.k.id}" role="button"` : ''}><span class="st num">${hhmm(x.show)}</span>${pic({ park, type: 'Show', id: x.k?.id || '', img: x.k?.img || showImg(x.name, park) }, 'thumb')}
    <span class="sn">${esc(x.name)}${XMAS.test(x.name) ? ' <span class="tag xm">Christmas</span>' : ''}
    ${x.next ? (x.times.length > 1 ? `<small class="muted num">${x.times.filter(t => Date.parse(t) >= now).slice(1, max > 10 ? 12 : 4).map(hhmm).join(' · ')}</small>` : '') : '<small class="muted">Started earlier</small>'}</span>
    <button class="tick" data-tick="${esc(x.id)}" data-date="${today}" aria-label="${x.done ? 'Untick' : 'Mark watched'} ${esc(x.name)}">${icon('check')}</button></li>`).join('')}</ul>`;
}
const isClosed = r => ['REFURBISHMENT', 'DOWN'].includes(LIVE[r.park]?.map[r.id]?.status);

// ---------- pieces ----------
const stTxt = s => s === 'REFURBISHMENT' ? 'Refurb' : s === 'DOWN' ? 'Down' : 'Closed';
const waitCls = w => w < 20 ? 'g' : w < 45 ? 'a' : 'r';
function waitHTML(r) {
  const L = LIVE[r.park]?.map[r.id];
  if (!LIVE[r.park]) return `<b class="muted">--</b>`;
  if (!L || !L.status) return `<b class="muted">--</b><small>No data</small>`;
  if (L.status === 'OPERATING') {
    if (L.wait == null) return `<b><i class="dot g"></i>Open</b><small>No queue time</small>`;
    return `<b><i class="dot ${waitCls(L.wait)}"></i>${num('w' + r.id, L.wait)}</b><small>min wait</small>`;
  }
  return `<b class="muted"><i class="dot x"></i>${stTxt(L.status)}</b>`;
}
function rideRow(r, date, lite) { // lite: inside the Tick off sheet (park label, no Skip)
  const n = timesDone(r.id), done = date ? doneOn(r.id, date) : n > 0;
  const sk = skipped(r.id, date), ll = date ? (DAY[date]?.ll || []).filter(id => !doneOn(id, date) && !skipped(id, date)).indexOf(r.id) : -1; // Lightning Lane: hold the 3 biggest waits not ridden yet; ticking one moves the next up
  const tags = (ll >= 0 && ll < 4 ? `<span class="tag ll">${ll < 3 ? 'Lightning Lane' : 'Lightning Lane next'}</span>` : '') + (date && DAY[date]?.again?.includes(r.id) ? `<span class="tag ok">Ride again${DAY[date].bonus?.includes(r.id) ? ', if time allows' : ''}</span>` : date && DAY[date]?.bonus?.includes(r.id) ? '<span class="tag ok">If time allows</span>' : '') + (r.h ? `<span class="tag">${r.h}in</span>` : '') + (r.t === 3 ? '<span class="tag big">Big thrill</span>' : '') + heightTags(r);
  const st0 = LIVE[r.park]?.map[r.id]?.status, st = st0 === 'DOWN' && date && date !== orlandoDate() ? null : st0;
  return `<li class="ride rise ${done ? 'done' : ''} ${sk ? 'skipped' : ''} ${st === 'REFURBISHMENT' ? 'refurb' : st === 'DOWN' ? 'down' : ''}" style="--i:${rideRow.i = (rideRow.i || 0) + 1}">
    <button class="tick" data-tick="${r.id}" data-date="${date || ''}" ${date > orlandoDate() ? 'data-future aria-disabled="true"' : ''} aria-label="${done ? 'Untick' : 'Mark ridden'} ${esc(r.name)}">${icon(sk && !done ? 'x' : 'check')}</button>
    <button class="ride-open" data-ride="${r.id}">${pic(r, 'thumb')}
      <span class="ride-txt"><span class="rn">${esc(r.name)}${n ? `<small class="num">x${n}</small>` : ''}</span>
      <span class="rm">${st === 'REFURBISHMENT' ? '<span class="tag off">Closed for repairs, skip</span>' : st === 'DOWN' ? '<span class="tag off">Stopped for now, try later</span>' : ''}${tags}${lite ? PARKS[r.park].short + ' · ' : ''}${esc(r.type)}${r.note ? ' · ' + esc(r.note) : ''}</span></span></button>
    <div class="wait">${waitHTML(r)}</div>
    ${date && !lite ? `<button class="skip" data-skip="${r.id}" data-date="${date}" aria-label="${sk ? 'Unskip' : 'Skip'} ${esc(r.name)}">${sk ? 'Undo skip' : 'Skip'}</button>` : ''}</li>`;
}
// Height rules: Elysia 122cm, Mason 136cm. Says so plainly when a ride is out of reach for a child
function heightTags(r) {
  return r.h >= 47 ? '<span class="tag">Elysia only just fits, get measured first</span>' : '';
}
function planStamp() { // the morning job's last run and what it changed
  if (!PLAN_META) return '';
  const [dt, tm] = PLAN_META.at.split(' '), [h, m] = tm.split(':').map(Number);
  const when = `${new Date(dt + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}, ${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  return `<p class="foot">Plan last changed ${when}, checked every 30 min from 6am to 9pm. ${PLAN_META.notes.length ? esc(PLAN_META.notes.join('. ')) + '.' : 'No changes since the last refresh.'}</p>`;
}
function plan(date) {
  const park = parkFor(date), d = DAY[date];
  if (!park) return { park, base: [], carry: [], extra: [] };
  const base = (park === d.park ? d.rides.map(id => RIDE[id])
    : RIDES.filter(r => r.park === park && r.k >= 3).sort((a, b) => b.k - a.k)).filter(r => !nope(r.id));
  const seen = new Set(base.map(r => r.id));
  const carry = [];
  for (const p of DAYS) if (p.date < date && p.date < orlandoDate() && parkFor(p.date) === park) // only days already gone
    for (const id of p.rides) if (!seen.has(id) && !timesDone(id) && !nope(id) && RIDE[id].park === park) { seen.add(id); carry.push(RIDE[id]); }
  const also = [...new Set(LOG.filter(l => RIDE[l.id] && orlandoDate(new Date(l.t)) === date).map(l => l.id))].filter(id => !seen.has(id)).map(id => RIDE[id]); // ridden that day but not on its plan
  return { park, base, carry, extra: also };
}
function recommend(park, date) {
  const live = LIVE[park]?.map; if (!live) return [];
  const p = plan(date), planned = new Set([...p.base, ...p.carry].map(r => r.id));
  const here = nearPark() === park ? POS : null;
  return RIDES.filter(r => r.park === park && r.k >= 2 && !r.np && r.h <= KID_MIN_IN && live[r.id]?.status === 'OPERATING' && !skipped(r.id, date) && !nope(r.id))
    .map(r => {
      const wait = live[r.id].wait ?? 5, walk = here ? Math.round(dist(here, r) / 70) : null, n = timesDone(r.id);
      const cold = /Kali/.test(r.name) && (WX?.current?.temperature_2m ?? 30) < 20; // nobody wants a soaking when it's cold
      const score = wait + (walk ?? 0) - r.k * 5 - (planned.has(r.id) && !n ? 10 : 0) + n * 25 + (cold ? 40 : 0);
      const why = [walk != null ? `${walk} min walk` : null, planned.has(r.id) && !n ? 'on the plan' : null, n ? `ridden ${n}x` : 'not ridden yet', r.t === 3 ? 'big thrill' : null].filter(Boolean).join(' · ');
      return { r, wait: live[r.id].wait, walk, score, why };
    }).sort((a, b) => a.score - b.score).slice(0, 3);
}
const sky = `<svg class="sky" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141924" stop-opacity="0"/><stop offset="1" stop-color="#2a2433"/></linearGradient></defs>
  <rect width="400" height="160" fill="url(#hz)"/>
  <g fill="#e8b64c">${[[40, 20], [96, 44], [150, 14], [214, 34], [262, 12], [318, 40], [364, 22], [70, 70], [300, 76], [182, 62]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? .8 : 1.3}" opacity="${i % 2 ? .5 : .85}"/>`).join('')}</g>
  <path fill="#0d1017" d="M0 160V138h40v-8h12v8h40v-14h8v-10h4v10h8v14h30v-22l6-14 6 14v-10l8-22 8 22v10l6-14 6 14v6l10-30 10 30v-6l6-14 6 14v-10l8-22 8 22v10l6-14 6 14v22h34v-12h10v12h48v-6h16v6h40v22z"/>
  <g fill="#e8b64c" opacity=".7"><rect x="203" y="132" width="2" height="4"/><rect x="211" y="132" width="2" height="4"/><rect x="186" y="140" width="2" height="4"/><rect x="230" y="140" width="2" height="4"/><rect x="104" y="128" width="2" height="3"/></g>
</svg>`;

// the day's headline follows the park chosen for it, not only the one the plan was written for
const dayTitle = date => { const d = DAY[date], pk = parkFor(date); return !d ? 'Orlando' : pk === d.park || !d.park ? d.title : pk ? PARKS[pk].name : 'No park today'; };
const heroBg = date => { const id = DAY[date]?.rides?.[0], r = id && parkFor(date) === DAY[date].park ? RIDE[id] : RIDES.find(x => x.park === parkFor(date) && x.k === 5);
  return r ? `<div class="hero-pic" aria-hidden="true">${pic(r, 'fill')}</div>` : sky; };

// ---------- views ----------
function vToday() {
  const now = tripNow(), date = now.day, park = activePark(), d = DAY[date];
  const wx = WX?.current, near = nearPark();
  let h = '<div class="stack">';
  if (now.phase === 'pre') {
    const [D, H, M, S] = untilFlight();
    h += `<div class="card hero">${heroBg(date)}<div class="label">Thu 17 Dec, VS91 from Heathrow at 14:30</div>
      <h1 class="title">Until we fly to Orlando</h1>
      <div class="count num"><div><b>${num('cd', D, 1)}</b><small>days</small></div><div><b>${num('ch', H, 1)}</b><small>hours</small></div><div><b>${num('cm', M, 1)}</b><small>minutes</small></div><div><b>${num('cs', S, 1)}</b><small>seconds</small></div></div></div>`;
  } else {
    h += `<div class="card hero">${heroBg(date)}<div class="label">${fmtDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}${now.phase === 'post' ? ' (trip finished)' : ''}</div>
      <h1 class="title">${esc(dayTitle(date))}</h1>
      <div class="meta"><a href="#plan/${date}">See the full plan for today</a></div></div>`;
  }
  const pk = parkFor(date);
  if (pk && now.phase === 'on') { // heads up: planned rides that are stopped or closed right now
    const p0 = plan(date), off = [...p0.base, ...p0.carry].filter(isClosed);
    if (off.length) h += `<div class="warn">${off.map(r => `<b data-ride="${r.id}" role="button">${esc(r.name)}</b> ${LIVE[r.park].map[r.id].status === 'DOWN' ? 'has stopped for now' : 'is closed for repairs'}`).join('. ')}. Picks skip ${off.length > 1 ? 'them' : 'it'} until ${off.length > 1 ? 'they reopen' : 'it reopens'}.</div>`;
  }
  h += '<div class="grid2">';
  // up next
  h += `<div class="card"><div class="label"><span>${now.phase === 'pre' ? 'Live right now' : 'Up next'} at ${PARKS[park].name}${near ? ', near you' : ''}</span>
    <span class="lbl-r">${liveDot(park)}${POS ? '' : `<button class="btn ghost small" data-geo>${icon('locate')}Use my location</button>`}</span></div>`;
  const picks = recommend(park, date);
  if (!LIVE[park]) h += loadMsg('live wait times', FAIL[park]);
  else if (!picks.length) h += `<p class="sec">Nothing open at ${PARKS[park].name} right now. Live waits appear when the park opens.</p>`;
  else h += '<div class="next">' + picks.map((p, i) => `<div class="pick rise ${i ? '' : 'first'}" style="--i:${i}" data-ride="${p.r.id}" role="button">
      <button class="pick-pic" data-ride="${p.r.id}" aria-label="About ${esc(p.r.name)}">${pic(p.r, i ? 'thumb' : 'cover')}</button>
      <div class="pick-body"><h2>${esc(p.r.name)}</h2><div class="why">${esc(p.why)}</div>
      ${i ? '' : `<div class="act"><button class="btn gold small" data-tick="${p.r.id}" data-date="${orlandoDate()}">${icon('check')}We rode it</button><button class="btn ghost small" data-ride="${p.r.id}">What is it</button></div>`}</div>
      <div class="big">${p.wait == null ? '<b>Open</b>' : `<b>${num('p' + p.r.id, p.wait)}</b><small>min wait</small>`}</div></div>`).join('') + '</div>';
  h += `<p class="foot">Picks weigh live wait, walking distance${POS ? '' : ' (turn on location)'}, what the kids will like, and what you have not ridden yet.</p></div>`;
  // weather and shows share the right-hand column
  h += '<div class="stack"><div class="card"><div class="label">Weather at Disney</div>';
  if (!wx) h += loadMsg('the weather', WXFAIL);
  else {
    const [txt, ic] = WMO(wx.weather_code), td = wxDay(orlandoDate());
    const nowH = WX.hourly.time.findIndex(t => t >= new Date().toLocaleString('sv', { timeZone: TZ }).slice(0, 13).replace(' ', 'T'));
    const hrs = nowH < 0 ? [] : WX.hourly.time.slice(nowH, nowH + 10).map((t, j) => ({ t: esc(t.slice(11, 13)), temp: Math.round(WX.hourly.temperature_2m[nowH + j]), rain: Math.round(WX.hourly.precipitation_probability[nowH + j]) || 0 }));
    h += `<div class="wx">${icon(ic)}<div><b>${Math.round(wx.temperature_2m)}°C</b></div><div class="sec">${txt}${td ? `<br><span class="muted num">High ${td.hi}° · low ${td.lo}° · sunset ${td.sunset}</span>` : ''}</div></div>
      <div class="hours num">${hrs.map(x => `<div>${x.t}:00<b>${x.temp}°</b><span class="${x.rain >= 40 ? 'rain' : ''}">${x.rain}%</span></div>`).join('')}</div>
      <p class="foot" style="margin-top:12px">Orlando time. Percent is chance of rain.</p>`;
  }
  h += '</div>';
  if (now.phase === 'on') { // closest food, meals at mealtimes and snacks between
    const hr = +new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', hour12: false }).format(), meal = (hr >= 11 && hr < 15) || (hr >= 16 && hr < 21);
    const here = near ? POS : null, list = here ? nearestFood(here, meal ? ['q'] : ['s'], 3, park) : FOOD.filter(f => f.park === park && f.kind === (meal ? 'q' : 's')).slice(0, 3);
    h += `<div class="card"><div class="label"><span>${meal ? 'Hungry? Meals' : 'Peckish? Snacks'} ${here ? 'nearest you' : 'at ' + PARKS[park].short}</span><a href="#plan/${date}" class="muted">Day plan</a></div>${list.map(f => foodRow(f, [], here)).join('')}</div>`;
  }
  h += `<div class="card"><div class="label"><span>Shows and parades today</span><span class="muted">${PARKS[park].short}</span></div>${vShows(park)}</div></div>`;
  // today's checklist snapshot (inside the grid: under Up next on a wide screen, last on a phone)
  if (pk) {
    const p = plan(date), left = p.base.concat(p.carry).filter(r => !timesDone(r.id)).sort((a, b) => skipped(a.id, date) - skipped(b.id, date)); // skipped rides stay, struck through, at the end
    h += `<div class="card"><div class="label"><span>${now.phase === 'pre' ? `First park day, ${fmtDay(date)}` : 'Still to ride today'}: ${PARKS[pk].name}</span><a href="#plan/${date}" class="muted">Full plan</a></div>
      <ul class="rides">${[...left.filter(r => !skipped(r.id, date)).slice(0, 6), ...left.filter(r => skipped(r.id, date))].map(r => rideRow(r, date)).join('') || '<li class="sec">Everything on today\'s plan is ticked off.</li>'}</ul></div>`;
  }
  return h + '</div></div>';
}

function vPlan(sel) {
  const now = tripNow(), today = orlandoDate();
  sel = DAY[sel] ? sel : now.day;
  const d = DAY[sel], park = parkFor(sel), same = park === d.park || !d.park; // same = still the park the plan was written for
  let h = '<div class="stack"><nav class="days" id="days">' + DAYS.map(x => {
    const pk = parkFor(x.date), w = wxDay(x.date);
    return `<a class="stub ${x.date === sel ? 'on' : ''} ${x.date === today ? 'today' : ''}" href="#plan/${x.date}">
      <span class="dow">${fmtDay(x.date, { weekday: 'short' })}</span><span class="d">${+x.date.slice(8)}</span>
      <span class="pk"><i class="pdot p-${pk || 'none'}"></i>${pk ? PARKS[pk].short : x.date === DAYS[0].date || x.date === DAYS.at(-1).date ? 'Fly' : x.title?.startsWith('Disney Springs') ? 'Springs' : 'Rest'}</span>
      <span class="tmp">${w ? `${w.hi}°` : '&nbsp;'}</span></a>`;
  }).join('') + '</nav>';

  const w = wxDay(sel), hr = park ? hoursFor(park, sel) : {};
  h += '<div class="plan-grid">';
  const ridesCard = !park ? '' : (() => {
    const p = plan(sel), all = [...p.base, ...p.carry], doneN = all.filter(r => doneOn(r.id, sel)).length, skN = all.filter(r => !doneOn(r.id, sel) && skipped(r.id, sel)).length;
    return `<div class="card ${sel === today ? '' : 'nowait'}"><div class="label"><span>Rides, in order</span><span class="lbl-r">${sel === today ? liveDot(park) : ''}<span class="num">${doneN} of ${all.length} done${skN ? ` · ${skN} skipped` : ''}</span></span></div>
      <ul class="rides">${dayList(p.base, d, sel, park)}</ul>
      ${p.extra.length ? `<div class="carry"><div class="label">Also rode, not on the plan</div><ul class="rides">${p.extra.map(r => rideRow(r, sel, true)).join('')}</ul></div>` : ''}
      ${p.base.length + p.carry.length ? '' : (() => { const fav = Object.entries(LOG.reduce((o, l) => (RIDE[l.id]?.park === park && !nope(l.id) && (o[l.id] = (o[l.id] || 0) + 1), o), {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
        return `<div class="carry"><div class="label">Favourites again</div>${fav.length ? `<ul class="rides">${fav.map(([id]) => rideRow(RIDE[id], sel)).join('')}</ul>` : `<p class="sec">Nothing left to plan here. The rides you liked most at ${PARKS[park].name} will show here once you have ticked some.</p>`}</div>`; })()}
      ${p.carry.length ? `<div class="carry"><div class="label">Missed on earlier ${PARKS[park].name} days</div><ul class="rides">${p.carry.map(r => rideRow(r, sel)).join('')}</ul></div>` : ''}
      ${sel === today ? `<div class="carry"><div class="label">Shows today, live times</div>${vShows(park)}</div>` : ''}
      <p class="foot">${sel === today ? 'Tick a ride to log it for today.' : 'Live waits show on the day. Tick a ride to log it for this day.'}</p></div>`;
  })();
  h += `<div class="stack"><div class="card hero dayhero rise" style="--i:0">${heroBg(sel)}<div class="dayhead"><div>
      <div class="label">${fmtDay(sel, { weekday: 'long', day: 'numeric', month: 'long' })} · day ${DAYS.indexOf(d) + 1} of ${DAYS.length}</div>
      <h2 class="title">${esc(dayTitle(sel))}</h2></div>
      <select class="parksel" data-park="${sel}" aria-label="Park for this day">
        ${[['none', 'No park'], ...Object.entries(PARKS).map(([k, p]) => [k, p.name])].map(([k, n]) => `<option value="${k}" ${(park || 'none') === k ? 'selected' : ''}>${n}</option>`).join('')}
      </select></div>
    <div class="meta num">
      ${hr.open ? `<span>${icon('clock')}${hr.early ? `Early entry ${hhmm(hr.early.openingTime)} · ` : ''}Open ${hhmm(hr.open.openingTime)} to ${hhmm(hr.open.closingTime)}</span>` : park ? `<span>${icon('clock')}${SCHED[park]?.length ? 'Hours not published yet' : SCHEDFAIL[park] ? 'Hours not available right now. <button type="button" data-retry>Try again</button>' : 'Loading hours'}</span>` : ''}
      ${w ? `<span>${icon(WMO(w.code)[1])}${w.hi}° / ${w.lo}°, rain ${w.rain}%</span>` : `<span class="muted">${icon('cloud')}${WXFAIL ? `Couldn't load the forecast. <button type="button" data-retry>Try again</button>` : sel < today ? 'Forecast not kept for past days' : 'Forecast appears 16 days ahead'}</span>`}
      ${park ? `<span>${icon('map')}${esc(PARKS[park].go)}</span>` : ''}
    </div>
    ${hr.party ? `<p class="warn" style="margin-top:12px">Closes at ${hhmm(hr.open?.closingTime)} for a ticketed event. Plan to leave before then.</p>` : ''}</div>${ridesCard}</div><div class="stack"><div class="card rise" style="--i:1">
    ${travelBox(same ? d.travel : null, park)}
    ${same && d.xmas?.length ? `<div class="xmas"><div class="label">Christmas extras this day</div><ul>${d.xmas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    <ol class="steps" style="margin-top:12px">${(same ? d.steps : [park ? `Plan changed to ${PARKS[park].name}. Rides are the best for the kids at this park.` : 'No park this day. Rest, swim, or pick a park above.']).map(s => `<li>${esc(s)}</li>`).join('')}</ol>${planStamp()}</div>${park || (!d.park && d.food?.length) ? foodCard(d, park) : ''}</div>`;

  return h + '</div></div>';
}

const TODO = [ // [key, text, link, link label, due ISO (UK time) or null]
  ['esta', 'ESTA travel permit for all four of you: Nik, Sachel, Mason and Elysia, one each. About $40 per person on the official site only (other sites charge extra). Usually approved in minutes, but allow up to 72 hours', 'https://esta.cbp.dhs.gov/', 'Official ESTA site', '2026-12-14T14:30:00Z'],
  ['passports', 'All four passports in date for the whole trip and in the hand luggage', 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements', 'UK advice for the USA', null],
  ['apis', 'Add passport details and your US address to the Virgin booking (Advance Passenger Information). Address: Disney\'s Caribbean Beach Resort, 900 Cayman Way, Lake Buena Vista, FL 32830', 'https://www.virginatlantic.com/my-trips', 'Virgin: My trips', '2026-12-16T14:30:00Z'],
  ['checkin', 'Online check-in for VS91. Opens 24 hours before, from 14:30 on Wed 16 Dec', 'https://www.virginatlantic.com/check-in', 'Virgin check-in', '2026-12-17T10:00:00Z'],
  ['cabconfirm', 'Confirm the Village Cars booking. Their email asked you to confirm the details, and the return on Mon 28 Dec is a bank holiday when their office is closed', 'tel:+441844342551', 'Call 01844 342551', '2026-12-16T17:00:00Z'],
  ['transfer', 'Book transport between Orlando airport and the hotel, there on Thu 17 Dec and back on Sun 27 Dec. Not in your Virgin package', 'https://www.mearsconnect.com/', 'Mears Connect', '2026-12-16T17:00:00Z'],
  ['mde', 'My Disney Experience app: sign in, link the hotel booking and the four tickets, and add the family', 'https://disneyworld.disney.go.com/plan/my-disney-experience/', 'About the app', null],
  ['ll', () => `Lightning Lane Multi Pass is open to book now (hotel guests book 7 days before check-in). About $17 to $39 per person per day, so buy it only for the busiest days: ${[23, 25, 26].map(n => `${PARKS[parkFor('2026-12-' + n)]?.name || 'no park'} on ${n} Dec`).join(', ')}. TRON and Rise of the Resistance are sold as separate Single Passes`, 'https://disneyworld.disney.go.com/lightning-lane-passes/', 'Lightning Lane', null],
  ['insurance', 'Travel insurance documents saved on your phone. The UK GHIC card does not work in the USA', null, null, null],
  ['money', 'A card with no foreign fees. Tips: 18 to 20% at table-service meals, $1 to $2 a bag for porters', null, null, null],
  ['phone', 'US data on both phones (roaming or eSIM) for live waits and the map in the parks', null, null, null],
  ['power', 'US plug adapters and power banks', null, null, null],
  ['layers', 'Warm layers and ponchos. December evenings in Orlando can drop to single figures', null, null, null],
];
const OUT = [['Thu 17 Dec, UK time'], ['10:15', 'Village Cars picks you up at home', 'About 1 hour 15 to Heathrow'], ['11:30', 'Arrive Heathrow Terminal 3. Check-in desks open', '3 hours before'],
  ['13:30', 'Check-in and bag drop close', '60 minutes before'], ['14:30', 'VS91 departs for Orlando', 'About 9 hours 40'], ['Orlando time'], ['19:10', 'Land at Orlando (MCO)', 'Passport control, then bags'],
  ['20:30', 'Transfer to Caribbean Beach Resort', 'About 25 minutes by road'], ['21:00', 'Check in and sleep', 'Jet lag will wake everyone early']];
const BACK = [['Sun 27 Dec, Orlando time'], ['11:00', 'Check out. Bell Services holds the bags', 'Usual check-out time'], ['16:30', 'Leave Disney for the airport', 'About 25 minutes'],
  ['17:45', 'Check-in desks open at Orlando', '3 hours before'], ['19:45', 'Check-in closes', '60 minutes before'], ['20:45', 'VS92 departs for London', 'Overnight'],
  ['Mon 28 Dec, UK time'], ['09:50', 'Land Heathrow Terminal 3', 'Bank holiday'], ['10:30', 'Village Cars driver phones your mobile to meet', '1 hour waiting included']];
const txt = t => typeof t === 'function' ? t() : t; // a checklist line can follow the plan
const tl = rows => `<ol class="tl">${rows.map((r, i) => r.length === 1 ? `<li class="tl-h">${r[0]}</li>`
  : `<li class="rise" style="--i:${i}"><span class="tl-t num">${r[0]}</span><span class="tl-x"><b>${esc(r[1])}</b><small>${esc(r[2])}</small></span></li>`).join('')}</ol>`;
function vTrip() {
  const pre = tripNow().phase === 'pre'; // after take-off the "before we fly" list is history: no overdue labels, it folds away, and help comes first
  const parkDays = new Set(LOG.map(l => orlandoDate(new Date(l.t))).filter(d => d >= DAYS[0].date));
  const open = TODO.filter(t => !kv('check:' + t[0])), next = pre && (open.find(t => t[4]) || open[0]);
  const due = iso => { const h = (new Date(iso) - Date.now()) / 36e5; return h < 0 ? 'overdue' : h < 48 ? `due in ${Math.round(h)} hours` : `by ${new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/London' })}`; };
  const flight = (code, icao, from, ft, to, tt, date) => `<div class="flight"><div><div class="code">${from}</div><div class="muted">${ft}</div></div>
    <div class="mid">${code}<hr>${date}</div><div class="r"><div class="code">${to}</div><div class="muted">${tt}</div></div></div>
    <div class="fl-links"><a class="btn ghost small" href="https://www.flightaware.com/live/flight/${icao}" target="_blank" rel="noopener">Live status and delays</a><a class="btn ghost small" href="https://www.virginatlantic.com/flight-status" target="_blank" rel="noopener">Virgin flight status</a></div>`;
  const hh = `  <div class="grid2">
    <div class="card"><div class="label">Hotel, 10 nights</div>
      <h2 class="title">Disney's Caribbean Beach Resort</h2>
      <dl class="kv" style="margin-top:12px"><dt>Address</dt><dd>900 Cayman Way, Lake Buena Vista, FL 32830</dd><dt>Room</dt><dd>Preferred location</dd><dt>Dates</dt><dd>17 to 27 Dec</dd><dt>Getting round</dt><dd>Skyliner to EPCOT and Hollywood Studios, buses to Magic Kingdom and Animal Kingdom</dd>
      <dt>Tickets</dt><dd>14-Day Magic Ticket x4, ${parkDays.size} of 14 days used</dd><dt>Dining</dt><dd>Free Quick Service Dining Plan, per person per night</dd></dl></div>
    <div class="card"><div class="label">Help in Orlando</div>
      <div class="contact"><span>Virgin Holidays resort team<br><span class="muted">8am to 8pm, every day</span></span><a class="btn ghost small" href="tel:+14078561177">${icon('phone')}Call</a></div>
      <div class="contact"><span>Resort team on WhatsApp</span><a class="btn ghost small" href="https://wa.me/447360544350">Message</a></div>
      <div class="contact"><span>24 hour UK emergency line<br><span class="muted">Accident, illness, missed connection</span></span><a class="btn ghost small" href="tel:+443444724920">${icon('phone')}Call</a></div>
      <div class="contact"><span>US emergency services</span><a class="btn ghost small" href="tel:911">${icon('phone')}911</a></div></div>
  </div>`; // hotel + help: first once we are away, last before
  return `<div class="stack">
  <h1 class="title">Travel</h1>
  ${pre ? '' : hh}
  ${next ? `<div class="card nextup rise" style="--i:0"><div class="label"><span>Do next</span>${next[4] ? `<span class="due ${new Date(next[4]) - Date.now() < 48 * 36e5 ? 'soon' : ''}">${due(next[4])}</span>` : ''}</div>
    <p class="nx">${esc(txt(next[1]))}</p>${next[2] ? `<a class="btn" href="${next[2]}" target="_blank" rel="noopener">${esc(next[3])}</a>` : ''}
    <p class="foot">${TODO.length - open.length} of ${TODO.length} done. Full list below.</p></div>` : ''}
  <div class="grid2">
    <div class="card"><div class="label">Going out</div>${tl(OUT)}</div>
    <div class="card"><div class="label">Coming home</div>${tl(BACK)}</div>
  </div>
  <div class="card"><div class="label">Flights, Virgin Atlantic, Economy Classic</div>
    ${flight('VS91', 'VIR91', 'LHR', 'T3 · 14:30', 'MCO', '19:10', 'Thu 17 Dec')}
    ${flight('VS92', 'VIR92', 'MCO', '20:45', 'LHR', '09:50 Mon 28', 'Sun 27 Dec')}
    <p class="foot">One checked bag per adult. Live status pages show delays and gates on the day.</p></div>
  <div class="grid2">
    <div class="card cab"><div class="label"><span>Heathrow cab, booked</span><span class="tag ok">Booked</span></div>
      <h2 class="title">Village Cars, Princes Risborough</h2>
      <dl class="kv" style="margin-top:12px">
        <dt>Out</dt><dd><b>Thu 17 Dec, pickup 10:15</b><br>Home to Heathrow T3 · £65 + £7 drop-off = £72</dd>
        <dt>Back</dt><dd><b>Mon 28 Dec, after VS92 lands 09:50</b><br>Heathrow T3 to home · £65 + parking (from £8.50) = £73.50</dd>
        <dt>Total</dt><dd>£145.50, cash or card to the driver</dd>
        <dt>Car</dt><dd>2 adults, 2 children, 2 large and 2 small bags</dd>
        <dt>Pickup</dt><dd>The driver phones your mobile on arrival to agree where to meet. One hour of waiting after landing is included; tell them about big delays</dd></dl>
      <p class="warn" style="margin-top:12px">28 Dec is a bank holiday and their office is not staffed. Call before you fly to confirm the return, and reply to their email confirming the details.</p>
      <div class="fl-links"><a class="btn small" href="tel:+441844342551">${icon('phone')}01844 342551</a><a class="btn ghost small" href="mailto:villagecarsprincesrisborough@hotmail.com?subject=Booking%2017%20and%2028%20Dec%20Heathrow%20T3">Email</a><a class="btn ghost small" href="https://villagecars.cab" target="_blank" rel="noopener">Website</a></div></div>
    <div class="card"><div class="label"><span>Orlando airport to the hotel</span><span class="tag off">Not booked</span></div>
      <h2 class="title">Book this before you fly</h2>
      <p class="sec" style="margin-top:8px">Your Virgin documents say you made your own transport arrangements in Orlando. Two good options:</p>
      <dl class="kv" style="margin-top:12px">
        <dt>Mears Connect</dt><dd>Shared shuttle bus to the resort. About $16 per adult and $13 per child (3 to 9) each way, so roughly $60 each way for four. Book online</dd>
        <dt>Uber or Lyft</dt><dd>Order an XL for four with bags from the airport ride-share pickup. Roughly 25 minutes. Florida law does not require a car seat at 6 and 9</dd></dl>
      <div class="fl-links"><a class="btn ghost small" href="https://www.mearsconnect.com/" target="_blank" rel="noopener">Mears Connect</a><a class="btn ghost small" href="https://www.uber.com/global/en/r/routes/mco-to-disneys-caribbean-beach-resort/" target="_blank" rel="noopener">Uber to the resort</a></div></div>
  </div>
  <${pre ? 'div' : 'details'} class="card checklist"><${pre ? 'div' : 'summary'} class="label"><span>Before we fly</span><span class="muted num">${TODO.length - open.length} of ${TODO.length} done</span></${pre ? 'div' : 'summary'}>
    ${TODO.map(([k, t, url, lbl, d]) => `<label><input type="checkbox" data-check="${k}" ${kv('check:' + k) ? 'checked' : ''}><span>${esc(txt(t))}${url ? ` <a href="${url}" target="_blank" rel="noopener" class="lnk">${esc(lbl)}</a>` : ''}${pre && d && !kv('check:' + k) ? ` <span class="due ${new Date(d) - Date.now() < 48 * 36e5 ? 'soon' : ''}">${due(d)}</span>` : ''}</span></label>`).join('')}</${pre ? 'div' : 'details'}>
  <div class="card"><div class="label">Arriving at Orlando</div>
    <ol class="steps">
      <li>If the crew hands out a blue customs form, fill in one for the whole family</li>
      <li>Passport control: all four of you go to the desk together. Have the passports, the hotel address and your return flight ready. Fingerprints and a photo are taken</li>
      <li>Collect bags, then customs: tell them about any food you are carrying</li>
      <li>Follow signs for your transfer: Mears Connect desk, or Ride Share pickup for Uber</li>
    </ol></div>
  <div class="card"><div class="label"><span>Extra costs, all four of you</span><span class="muted">USD</span></div>
    <dl class="kv" style="margin-top:12px">
      <dt>Already paid</dt><dd>Hotel, 14-day park tickets, counter-service dining plan. All shows, parades and fireworks are free with your park ticket</dd>
      <dt>Airport shuttle</dt><dd>Mears Connect: $16 per adult and $13 per child (3 to 9) each way. $58 each way, about $116 return for four. Uber is similar</dd>
      <dt>Lightning Lane Multi Pass</dt><dd>$17 to $39 per person per day, so $68 to $156 a day for four. For the 3 busiest days (23, 25, 26 Dec) that is $204 to $468</dd>
      <dt>Single Pass, optional</dt><dd>TRON about $24 and Rise of the Resistance about $25 per person. For four: about $96 and $100</dd>
      <dt>Sit-down meals</dt><dd>Not on your dining plan. Pay the menu price in the app plus an 18 to 20% tip</dd>
      <dt>Likely total</dt><dd><b>$320 to $584</b> for shuttle plus 3 Multi Pass days. Add about $196 for both Single Passes</dd></dl>
    <p class="foot">Prices come from Disney and ticket-site listings and change by date. Check the Disney app before buying.</p></div>
  <div class="card"><div class="label"><span>Free dining plan, how to use it</span><span class="tag ok">Counter service</span></div>
    <dl class="kv" style="margin-top:12px">
      <dt>Each person</dt><dd>2 counter-service meals and 1 snack for every night. For 10 nights that is 20 meals and 10 snacks each, and 80 and 40 for the four of you. Credits are not shared between people and end at check-out on 27 Dec</dd>
      <dt>Spend them</dt><dd>1 meal on arrival night, lunch and dinner on 18 to 26 Dec, lunch on 27 Dec. That is exactly 20</dd>
      <dt>Breakfast</dt><dd>From the room so no credits go on it. Have a Publix or Instacart delivery to the hotel for cereal, fruit, milk and water</dd>
      <dt>Snacks</dt><dd>Ice cream, Dole Whip-style swirls, popcorn, a cinnamon roll or a drink. The app marks what counts</dd>
      <dt>Mug</dt><dd>The refillable mug refills only at hotel food-court drink stations, not in the parks</dd>
      <dt>Not covered</dt><dd>Sit-down restaurants, shown as Sit-down in Where to eat. Pay cash, or book in the app and check for cancellations</dd></dl>
    <p class="foot">Link the booking in the Disney app and it shows the credits you have left.</p></div>
  ${pre ? hh : ''}
  <p class="foot">Live waits, shows and park hours from themeparks.wiki, weather from Open-Meteo, photos from Disney. Ticks, notes and plan changes are shared between your phones.</p>
  </div>`;
}

// ---------- ride directory ----------
const DIR = { sort: 'near', notyet: false, f: 'all' };
const RF = [['all', 'All rides'], ['shows', 'Shows'], ['noplan', 'Not planned'], ['fits', 'Near height limit'], ['thrill', 'Big thrills']];
const PLANNED = new Set(DAYS.flatMap(d => d.rides));  // a ride that is not on any day is a spare: still listed here so it can be swapped in
const rfPass = { all: () => true, shows: () => true, noplan: r => !PLANNED.has(r.id), fits: r => r.h >= 47, thrill: r => r.t === 3 };
function showsAll(park) { // every park's remaining shows today with all times, so any can be chosen
  return (park === 'all' ? Object.keys(PARKS) : [park]).map(p => `<div class="card"><div class="label"><span>${PARKS[p].name}</span><span class="muted">Remaining today</span></div>${vShows(p, 40)}</div>`).join('') + '<p class="foot">Shows need no extra ticket. Arrive 15 to 30 minutes early for a good seat.</p>';
}
function badge(r) {
  const L = LIVE[r.park]?.map[r.id];
  if (!L?.status) return '';
  if (L.status !== 'OPERATING') return `<span class="rbadge off">${stTxt(L.status)}</span>`;
  if (L.wait == null) return '<span class="rbadge"><i class="dot g"></i>Open</span>';
  return `<span class="rbadge"><i class="dot ${waitCls(L.wait)}"></i>${num('b' + r.id, L.wait)} min</span>`;
}
function vRides(arg) {
  const park = PARKS[arg] ? arg : 'all', sort = DIR.sort === 'near' && !POS ? 'wait' : DIR.sort;
  const w = r => { const L = LIVE[r.park]?.map[r.id]; return L?.status === 'OPERATING' ? (L.wait ?? 500) : 999; };
  const list = RIDES.filter(r => (park === 'all' || r.park === park) && (!DIR.notyet || !timesDone(r.id)) && rfPass[DIR.f](r))
    .sort(sort === 'near' ? (a, b) => dist(POS, a) - dist(POS, b) : sort === 'wait' ? (a, b) => w(a) - w(b) || b.k - a.k : (a, b) => a.name.localeCompare(b.name));
  const seg = (k, t) => `<button class="seg-b ${sort === k ? 'on' : ''}" data-sort="${k}" ${k === 'near' && !POS ? 'disabled title="Tap Location for Nearest first"' : ''}>${t}</button>`;
  return `<div class="stack">
    <div class="dir-head"><h1 class="title">Every ride</h1><span class="lbl-r">${liveDot(park === 'all' ? Object.keys(PARKS) : park)}${DIR.f === 'shows' ? '' : `<span class="muted num">${list.length} ${list.length === 1 ? 'ride' : 'rides'}</span>`}</span></div>
    <div class="chips">${[['all', 'All parks'], ...Object.entries(PARKS).map(([k, p]) => [k, p.name])].map(([k, n]) => `<a class="chip ${k === park ? 'on' : ''}" href="#rides/${k}">${k === 'all' ? '' : `<i class="pdot p-${k}"></i>`}${n}</a>`).join('')}</div>
    <div class="chips">${RF.map(([k, n]) => `<button class="chip ${DIR.f === k ? 'on' : ''}" data-rf="${k}">${n}</button>`).join('')}</div>
    ${DIR.f === 'shows' ? showsAll(park) : ''}
    <div class="dir-tools" ${DIR.f === 'shows' ? 'hidden' : ''}><div class="seg">${seg('near', 'Nearest')}${seg('wait', 'Shortest wait')}${seg('name', 'A to Z')}</div>
      <label class="toggle"><input type="checkbox" data-notyet ${DIR.notyet ? 'checked' : ''}><span>Not ridden yet</span></label>
      ${POS ? '' : `<button class="btn ghost small" data-geo>${icon('locate')}Location for Nearest</button>`}</div>
    ${DIR.f === 'thrill' ? '<p class="sec">Rider Switch is free: one adult waits with the children, then swaps with the other without queuing again.</p>' : ''}
    <div class="rgrid" ${DIR.f === 'shows' ? 'hidden' : ''}>${list.map((r, i) => { const a = away(r), n = timesDone(r.id); return `<button class="rcard rise" style="--i:${i}" data-ride="${r.id}">
      ${pic(r, 'cover')}${badge(r)}${n ? `<span class="rdone">${icon('check')}${n}</span>` : ''}
      <span class="rbody"><span class="rname">${esc(r.name)}</span>
        <span class="rmeta"><i class="pdot p-${r.park}"></i>${PARKS[r.park].short} · ${esc(r.type)}${r.h ? ` · ${r.h}in` : ''}${nope(r.id) ? ' · not for us' : PLANNED.has(r.id) ? '' : ' · not planned'}</span>
        ${a ? `<span class="raway">${a.txt} · ${a.walk}</span>` : ''}</span></button>`; }).join('') || `<div class="sec">${DIR.notyet ? 'Every ride here is ticked off.' : 'No rides match these filters.'} <button type="button" class="btn ghost small" data-rf="all" data-clear>Show all rides</button></div>`}</div></div>`;
}

// ---------- ride card (sheet) ----------
let RS = null;
// Days this ride is on the current plan, with the planned time from tools/plan.py (about)
function plannedWhen(r) {
  const rows = DAYS.filter(d => parkFor(d.date) === r.park).map(d => {
    const i = plan(d.date).base.findIndex(x => x.id === r.id); if (i < 0) return null;
    const o = hoursFor(r.park, d.date), op = o.early || o.open, m = d.at?.[r.id] ? mins(d.at[r.id]) : (op ? mins(hhmm(op.openingTime)) : 480) + i * 45;
    return `<dt>${fmtDay(d.date)}</dt><dd>${PARKS[r.park].name}, about ${(m / 60 | 0) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m % 1440 < 720 ? 'am' : 'pm'}</dd>`;
  }).filter(Boolean);
  return `<div class="rules"><div class="label">In the plan</div>${rows.length ? `<dl class="kv">${rows.join('')}</dl>` : '<p class="muted rs-note">Not on any day of the current plan</p>'}</div>`;
}
function vRide(id) {
  const r = RIDE[id], L = LIVE[r.park]?.map[r.id], a = away(r), n = timesDone(id), today = orlandoDate();
  const when = LOG.filter(l => l.id === id).map(l => new Date(l.t).toLocaleString('en-GB', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
  const wait = !L?.status ? '--' : L.status !== 'OPERATING' ? stTxt(L.status) : L.wait == null ? 'Open' : num('s' + id, L.wait);
  const shots = [r.img, ...(r.gal || [])].filter(Boolean);
  return `<div class="rs-hero">${shots.length > 1 ? `<div class="gallery">${shots.map(u => `<img src="${esc(u)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('in')" onerror="this.remove()">`).join('')}</div><div class="gdots">${shots.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : pic(r, 'fill')}<form method="dialog"><button class="icon-btn rs-x" aria-label="Close">${icon('x')}</button></form></div>
  <div class="rs-body">
    <div class="rs-park"><i class="pdot p-${r.park}"></i>${PARKS[r.park].name} · ${esc(r.type)}</div>
    <h2 class="title">${esc(r.name)}</h2>
    ${r.t === 3 || nope(id) ? `<div class="kids">${r.t === 3 ? '<span class="tag big">Big thrill</span>' : ''}${nope(id) ? '<span class="tag off">Not for us</span>' : ''}</div>` : ''}
    ${liveDot(r.park)}
    <p class="rs-desc">${esc(r.desc)}</p>
    <div class="rs-stats num ${a ? '' : 'three'}">
      <div><b>${wait}</b><small>${L?.status === 'OPERATING' && L.wait != null ? 'min wait now' : 'right now'}</small></div>
      <div><b>${r.h ? r.h + 'in' : 'Any'}</b><small>height</small></div>
      ${a ? `<div><b>${a.txt}</b><small>${a.walk}</small></div>` : ''}
      <div><b>${num('n' + id, n)}</b><small>times ridden</small></div></div>
    ${rideRules(r)}
    ${plannedWhen(r)}
    ${when.length ? `<p class="muted rs-note">Ridden ${when.join(', ')}</p>` : ''}
    <div><div class="label" style="margin-bottom:4px">Eat near here</div>${nearestFood(r, ['q', 's'], 3, r.park).map(f => foodRow(f, [r])).join('')}</div>
    <div class="rs-act"><button class="btn gold" data-tick="${id}" data-date="${today}">${icon(doneOn(id, today) ? 'x' : 'check')}${doneOn(id, today) ? 'Untick today' : 'We rode it'}</button>
      <a class="btn ghost" href="#map/${r.park}" data-focus="${id}">${icon('map')}Show on map</a></div>
    <button class="btn ghost small nope" data-nope="${id}">${nope(id) ? 'Put it back in the plan' : 'Not for us, keep it out of the plan'}</button>
  </div>`;
}
// Who can ride: the height limit against the kids (Elysia 122cm = 48.0in, Mason 136cm = 53.5in), thrill level, Rider Switch, the ride's own note
function rideRules(r) {
  const rows = [['Height', r.h ? `${r.h}in (${Math.round(r.h * 2.54)}cm) minimum. ${r.h >= 47 ? 'Mason fits. Elysia only just fits, so get her measured at the entrance first' : 'Mason and Elysia both fit'}` : 'No height limit, everyone can ride']];
  if (r.t === 3) rows.push(['Thrill', 'Big thrill ride. Check the kids are happy before you queue']);
  if (r.h) rows.push(['Rider Switch', 'Free. One adult waits with anyone not riding, then swaps in without queuing again']);
  if (r.note) rows.push(['Good to know', r.note]);
  return `<div class="rules"><div class="label">Who can ride</div><dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`;
}
function vShow(id) {
  const s = SHOWB[id], { times, usual } = showTimes(s, tripNow().phase === 'on' ? orlandoDate() : ''), a = away(s);
  return `<div class="rs-hero">${pic(s, 'fill')}<form method="dialog"><button class="icon-btn rs-x" aria-label="Close">${icon('x')}</button></form></div>
  <div class="rs-body"><div class="rs-park"><i class="pdot p-${s.park}"></i>${PARKS[s.park].name} · ${esc(s.type)}</div>
    <h2 class="title">${esc(s.name)}</h2>
    <div class="kids"><span class="tag ok">Free with your park ticket</span>${s.mins ? `<span class="tag">${s.mins} min</span>` : ''}</div>
    <p class="rs-desc">${esc(s.desc)}</p>
    <dl class="kv"><dt>Cost</dt><dd><b>Free</b> for all four of you, it is included in the park ticket</dd>
      ${s.note ? `<dt>Optional extra</dt><dd>${esc(s.note)}</dd>` : ''}
      <dt>Times</dt><dd class="num">${times.length ? times.join(' · ') : 'None listed today'}<br><span class="muted">${usual ? 'Usual times from the live feed. Confirm in the Disney app on the day' : 'Live times for today'}</span></dd>
      <dt>Where</dt><dd>${esc(PARKS[s.park].name)}${a ? `, ${a.txt} from you (${a.walk})` : ''}. Tap Show on map for the exact spot</dd></dl>
    <div class="rs-act"><button class="btn gold" data-tick="${id}" data-date="${orlandoDate()}">${icon(doneOn(id, orlandoDate()) ? 'x' : 'check')}${doneOn(id, orlandoDate()) ? 'Untick today' : 'We watched it'}</button>
      <a class="btn ghost" href="#map/${s.park}" data-focus="${id}">${icon('map')}Show on map</a><a class="btn ghost" href="${dirUrl(s)}" target="_blank" rel="noopener">${icon('directions')}Directions</a></div></div>`;
}
// A sheet takes a history entry so Back closes it, instead of changing the page behind it
let sheetY = 0, sheetHash = '';
function openSheet(d) { if (!d.open) { if (!document.querySelector('dialog[open]')) { sheetY = scrollY; sheetHash = location.hash; } d.showModal(); history.pushState({ sheet: 1 }, ''); } }
// closing the last sheet leaves the page where it was (on a phone it could land back at the top)
const keepPlace = () => { if (!document.querySelector('dialog[open]') && location.hash === sheetHash && Math.abs(scrollY - sheetY) > 1) scrollTo(0, sheetY); };
let ownBack = 0; // history.back() we call ourselves when a sheet closes: its popstate must not close the sheet underneath
addEventListener('popstate', () => { if (ownBack) { ownBack--; return; } const d = [...document.querySelectorAll('dialog[open]')].pop(); if (d) { d.dataset.pop = 1; d.close(); } });
for (const d of ['#logsheet', '#ridesheet']) $(d).addEventListener('close', e => { const el = e.currentTarget; keepPlace(); requestAnimationFrame(keepPlace); if (el.dataset.pop) delete el.dataset.pop; else if (history.state?.sheet) { ownBack++; history.back(); } });
if (history.state?.sheet) history.replaceState(null, ''); // a reload keeps the old entry
function openRide(id) {
  RS = id; $('#rs').innerHTML = SHOWB[id] ? vShow(id) : vRide(id);
  const d = $('#ridesheet'); openSheet(d);
  hydrateNums(d); fetchLive(PLACE[id].park);
  const g = d.querySelector('.gallery'); // dots follow the swipe
  if (g) g.onscroll = () => { const i = Math.round(g.scrollLeft / g.clientWidth); d.querySelectorAll('.gdots i').forEach((x, j) => x.classList.toggle('on', i === j)); };
}

// ---------- map ----------
// Behaves like the Google Maps app: search box, category chips, tap a pin for a place card with Directions, blue dot, layers.
let MAP, LAYER, ME, MEC, mapPark, FOCUS = null, BASE, SEL = null, ROUTE, CAT = 'all', LOCATE = false;
const GDARK = [{ elementType: 'geometry', stylers: [{ color: '#1b2130' }] }, { elementType: 'labels.text.fill', stylers: [{ color: '#a8b0c0' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0d1017' }] }, { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#173450' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2a3142' }] }, { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1c3326' }] }];
const CATS = [['all', 'All'], ['rides', 'Rides'], ['q', 'Meals'], ['s', 'Snacks'], ['t', 'Sit-down'], ['shows', 'Shows'], ['thrill', 'Big thrills']];
const OSM = ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '&copy; OpenStreetMap contributors'];
const TILES = { map: OSM, night: OSM, sat: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', 'Imagery &copy; Esri, Maxar'] };
function loadGoogle() { // Google Maps via the official JS API inside Leaflet, only when config.js has a key
  return loadGoogle.p ||= new Promise((ok, no) => {
    window.__gm = () => { const s2 = document.createElement('script'); s2.src = 'https://unpkg.com/leaflet.gridlayer.googlemutant@0.14.1/dist/Leaflet.GoogleMutant.js'; s2.onload = ok; s2.onerror = no; document.head.append(s2); };
    const s1 = document.createElement('script'); s1.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(window.MAPS_KEY)}&loading=async&callback=__gm`; s1.onerror = no; document.head.append(s1);
  });
}
async function setMapType(t) {
  if (!TILES[t]) t = 'map';
  save('wdw.maptype', t);
  document.querySelectorAll('[data-maptype]').forEach(b => b.classList.toggle('on', b.dataset.maptype === t));
  let layer;
  if (window.MAPS_KEY) try { await loadGoogle(); layer = L.gridLayer.googleMutant({ type: t === 'sat' ? 'hybrid' : 'roadmap', styles: t === 'night' ? GDARK : [], maxZoom: 21 }); } catch (e) { console.warn('Google Maps failed, using free tiles', e); }
  layer ||= L.tileLayer(TILES[t][0], { maxZoom: 20, maxNativeZoom: 19, attribution: TILES[t][1], className: 'tiles ' + t }).on('tileerror', () => { $('#map-note').hidden = false; }).on('tileload', () => { $('#map-note').hidden = true; }); // offline: say why the picture is blank
  BASE?.remove(); BASE = layer.addTo(MAP); BASE.bringToBack?.();
}
const dirUrl = p => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=walking`; // opens the Google Maps app on a phone
const inCat = p => CAT === 'all' || (CAT === 'rides' ? !p.kind && !p.show : CAT === 'shows' ? p.show : CAT === 'thrill' ? p.t === 3 : p.kind === CAT);
function pinHTML(p, i, drop, live) {
  const sel = SEL === p.id ? 'sel' : '', lab = `<span class="pl">${esc(p.name)}</span>`;
  if (p.show) return `<div class="fpin k-sh ${sel} ${drop ? 'drop' : ''}" style="--d:${i * 25}ms">${showGlyph()}</div>${lab}`;
  if (p.kind) return `<div class="fpin k-${p.kind} ${sel} ${drop ? 'drop' : ''}" style="--d:${i * 25}ms">${foodGlyph(p.kind)}</div>${lab}`;
  const L2 = live[p.id], n = timesDone(p.id);
  const c = !L2 || L2.status !== 'OPERATING' ? 'x' : L2.wait == null ? 'g' : waitCls(L2.wait), w = L2?.status === 'OPERATING' ? (L2.wait ?? '') : '';
  return `<div class="pin w-${c} ${n ? 'done' : ''} ${sel} ${drop ? 'drop' : ''}" style="--d:${i * 25}ms">${pic(p, 'fill small')}${w !== '' ? `<b>${w}</b>` : ''}</div>${lab}`;
}
function drawPlaces(drop) {
  LAYER.clearLayers();
  const live = LIVE[mapPark]?.map || {}, list = [...RIDES, ...FOOD, ...SHOWS].filter(p => p.park === mapPark && inCat(p));
  list.forEach((p, i) => L.marker([p.lat, p.lng], { title: p.name, riseOnHover: true, zIndexOffset: SEL === p.id ? 2000 : 0,
    icon: L.divIcon({ className: 'pl-wrap', iconSize: [40, 40], iconAnchor: [20, 20], html: pinHTML(p, i, drop, live) }) })
    .on('click', e => { L.DomEvent.stopPropagation(e); selectPlace(p.id); }).addTo(LAYER));
}
function placeCard(p) {
  const a = away(p), isR = !p.kind && !p.show, L2 = isR ? LIVE[p.park]?.map[p.id] : null, sh = p.show ? showTimes(p, tripNow().phase === 'on' ? orlandoDate() : '').times : [];
  const st = p.show ? `<b class="ok">Free</b> · ${sh.length ? sh.slice(0, 4).join(' · ') : 'no times today'}` : !isR ? `<span class="muted">${KIND[p.kind]}</span>` : L2?.status === 'OPERATING' ? `<b class="ok">Open</b>${L2.wait != null ? ` · ${L2.wait} min wait` : ''}` : L2?.status ? `<b class="bad">${L2.status === 'REFURBISHMENT' ? 'Closed for repairs' : L2.status === 'DOWN' ? 'Stopped for now' : 'Closed'}</b>` : '<span class="muted">Waits load when the park opens</span>';
  return `<div class="pc-grab"></div><button class="icon-btn pc-x" data-pcx aria-label="Minimise or expand">${icon('chev')}</button>
    <div class="pc-row"><div class="pc-main"><h2>${esc(p.name)}</h2><div class="pc-sub">${esc(p.show ? p.type : isR ? p.type : p.land)} · ${PARKS[p.park].name}</div><div class="pc-stat">${st}</div>${isR ? `<div class="pc-tags">${heightTags(p)}</div>` : ''}
    ${a ? `<div class="pc-sub num">${a.txt} · ${a.walk}</div>` : ''}</div>${isR || p.show ? pic(p, 'thumb') : `<span class="fi k-${p.kind} big">${foodGlyph(p.kind)}</span>`}</div>
    <div class="pc-act"><a class="btn blue" href="${dirUrl(p)}" target="_blank" rel="noopener">${icon('directions')}Directions</a>${isR ? `<button class="btn ghost" data-ride="${p.id}">Details</button>` : p.show ? `<button class="btn ghost" data-show="${p.id}">Details</button>` : ''}</div>
    <p class="pc-desc">${esc(p.show ? p.desc : isR ? (p.note || p.desc) : p.menu)}</p>`;
}
function showCard(anim = true, mini) { // mini: just name and wait, tap to open the full card
  const p = PLACE[SEL], c = $('#pcard');
  c.hidden = !p; if (mini != null) c.classList.toggle('mini', mini); document.body.classList.toggle('has-card', !!p);
  if (p) { c.innerHTML = placeCard(p); if (anim) { c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); } }
  ROUTE?.remove(); ROUTE = null;
  if (p && POS && MAP && dist(POS, p) < 3000) ROUTE = L.polyline([[POS.lat, POS.lng], [p.lat, p.lng]], { color: '#4285f4', weight: 4, opacity: .85, dashArray: '1 9', lineCap: 'round', interactive: false }).addTo(MAP);
}
function selectPlace(id, fly = true, mini = false) {
  const p = PLACE[id]; if (!p || !MAP) return;
  SEL = id; if (!inCat(p)) { CAT = 'all'; drawCats(); }
  drawPlaces(false); showCard(true, mini);
  if (fly) { const z = Math.max(MAP.getZoom() || 0, 17.5), pt = MAP.project([p.lat, p.lng], z).add([0, matchMedia('(min-width:721px)').matches ? 0 : 90]); MAP.setView(MAP.unproject(pt, z), z, { animate: true }); }
}
const minCard = (on = true) => $('#pcard').classList.toggle('mini', on); // never closes, so the place is never lost
function drawCats() { $('#map-cats').innerHTML = CATS.map(([k, n]) => `<button class="gchip ${k === CAT ? 'on' : ''}" data-cat="${k}">${n}</button>`).join(''); }
function vMap(park) {
  mapPark = PARKS[park] ? park : mapPark || activePark();
  $('#map-parks').innerHTML = Object.entries(PARKS).map(([k, p]) => `<a class="chip ${k === mapPark ? 'on' : ''}" href="#map/${k}"><i class="pdot p-${k}"></i>${p.name}</a>`).join('') + liveDot(mapPark);
  $('#map-parks .on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  if (!window.L) { $('#map').innerHTML = '<p class="sec" style="padding:20px">Map could not load. Check the connection. <button type="button" class="btn small" onclick="location.reload()">Try again</button></p>'; document.querySelector('.map-top').style.display = document.querySelector('.map-ctl').style.display = 'none'; return; }
  const first = !MAP;
  if (first) {
    MAP = L.map('map', { zoomControl: false, zoomSnap: .25, zoomDelta: .5, attributionControl: true });
    MAP.attributionControl.setPrefix(false);
    setMapType(load('wdw.maptype', 'map'));
    LAYER = L.layerGroup().addTo(MAP);
    drawCats();
    const lab = () => $('#map').classList.toggle('labels', MAP.getZoom() >= 17); // names show once zoomed in, like Google
    MAP.on('zoomend', lab); MAP.on('click', () => minCard()); lab();
  }
  if (SEL && PLACE[SEL].park !== mapPark) { SEL = null; showCard(); }
  MAP.invalidateSize(); // the view was just shown; size must be right before any fitBounds below
  const drop = vMap.last !== mapPark; // pins drop in when a park first shows, not on every refresh
  drawPlaces(drop);
  drawTrail(drop);
  if (POS) {
    if (!ME) { ME = L.marker([POS.lat, POS.lng], { zIndexOffset: 3000, interactive: false, icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [18, 18] }) }).addTo(MAP); MEC = L.circle([POS.lat, POS.lng], { radius: POS.acc || 20, color: '#4285f4', weight: 1, opacity: .4, fillOpacity: .12, interactive: false }).addTo(MAP); }
    else { ME.setLatLng([POS.lat, POS.lng]); MEC.setLatLng([POS.lat, POS.lng]).setRadius(POS.acc || 20); }
    if (SEL) showCard(false);
  }
  const rides = RIDES.filter(r => r.park === mapPark);
  if (FOCUS && PLACE[FOCUS]?.park === mapPark) { const id = FOCUS; FOCUS = null; selectPlace(id, true, true); } // from Show on map: small card, map stays clear
  else if (first || vMap.last !== mapPark) MAP.fitBounds(L.latLngBounds(rides.map(r => [r.lat, r.lng])).pad(.08));
  if (LOCATE && POS) { LOCATE = false; MAP.flyTo([POS.lat, POS.lng], 18); }
  if (FIT_TRAIL && TRAIL) { const b = L.latLngBounds([]); TRAIL.eachLayer(m => m.getLatLng && b.extend(m.getLatLng())); if (b.isValid()) MAP.fitBounds(b.pad(.4), { maxZoom: 18 }); FIT_TRAIL = false; }
  vMap.last = mapPark;
}
// search box: rides and food from every park, tap one to fly there
function mapSearch() {
  const q = $('#map-q').value.trim().toLowerCase(), box = $('#map-res');
  $('#map-qx').hidden = !q; box.hidden = !q;
  if (!q) return;
  const hit = [...RIDES, ...FOOD, ...SHOWS].filter(p => p.name.toLowerCase().includes(q)).sort((a, b) => (b.park === mapPark) - (a.park === mapPark)).slice(0, 7);
  box.innerHTML = hit.map(p => `<li><button data-goto="${p.id}"><span class="fi ${p.show ? 'k-sh' : p.kind ? 'k-' + p.kind : 'k-r'}">${p.show ? showGlyph() : p.kind ? foodGlyph(p.kind) : icon('map')}</span><span class="ft"><b>${esc(p.name)}</b><small>${esc(p.kind ? p.land + ' · ' + KIND[p.kind] : p.type)} · ${PARKS[p.park].name}</small></span></button></li>`).join('') || '<li class="sec" style="padding:12px 16px">Nothing found</li>';
}
function goPlace(id) {
  $('#map-q').value = ''; mapSearch();
  const p = PLACE[id]; FOCUS = id;
  if (p.park !== mapPark) location.hash = '#map/' + p.park; else vMap();
}

// Our trail: the rides we logged at this park on one day, joined in the order we rode them
let TRAIL_DAY = null, TRAIL, FIT_TRAIL = false;
const spot = id => RIDE[id] || SHOWB[id]; // ticks with a pin on the map
function trailDays() { return [...new Set(LOG.filter(l => spot(l.id)?.park === mapPark).map(l => orlandoDate(new Date(l.t))))].sort(); }
function drawTrail(animate) {
  TRAIL?.remove(); TRAIL = null;
  const days = trailDays(), bar = $('#map-trail');
  if (!days.length) { bar.innerHTML = '<span class="muted">Rides and shows you tick here draw your route on the map</span>'; return; }
  if (!days.includes(TRAIL_DAY)) TRAIL_DAY = days.at(-1);
  bar.innerHTML = `<span class="sec">Our route</span>` + days.map(d => `<button class="chip ${d === TRAIL_DAY ? 'on' : ''}" data-trail="${d}">${fmtDay(d)}</button>`).join('');
  const steps = LOG.filter(l => spot(l.id)?.park === mapPark && orlandoDate(new Date(l.t)) === TRAIL_DAY).sort((a, b) => a.t - b.t);
  TRAIL = L.layerGroup().addTo(MAP);
  if (steps.length > 1) L.polyline(steps.map(l => [spot(l.id).lat, spot(l.id).lng]), { color: '#e8b64c', weight: 3, opacity: .9, dashArray: '2 7', lineCap: 'round', className: animate ? 'trail draw' : 'trail' }).addTo(TRAIL);
  steps.forEach((l, i) => L.marker([spot(l.id).lat, spot(l.id).lng], { interactive: false, zIndexOffset: 1000,
    icon: L.divIcon({ className: '', iconSize: [20, 20], iconAnchor: [-6, 26], html: `<span class="step" style="--d:${300 + i * 80}ms">${i + 1}</span>` }) }).addTo(TRAIL));
}

// ---------- journal ----------
function vJournal() {
  const kind = id => RIDE[id] ? 'r' : extra(id)?.x === 'c' ? 'c' : 's', n = k => LOG.filter(l => kind(l.id) === k).length;
  const today = orlandoDate(), byDay = {}, counts = {};
  for (const l of [...LOG].sort((a, b) => b.t - a.t)) (byDay[orlandoDate(new Date(l.t))] ||= []).push(l);
  for (const k in KV) if (/^note:\d{4}-\d\d-\d\d$/.test(k) && KV[k].v) byDay[k.slice(5)] ||= []; // a day with only a note still shows
  if (tripNow().phase === 'on') byDay[today] ||= [];                                    // today is always there to write in
  LOG.forEach(l => counts[l.id] = (counts[l.id] || 0) + 1);
  const fav = Object.entries(counts).sort((a, b) => b[1] - a[1])[0], parks = new Set(LOG.map(l => placeOf(l.id).park));
  const time = t => new Date(t).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
  const plural = (k, w) => k && `${k} ${w}${k > 1 ? 's' : ''}`;
  const empty = `<div class="card empty"><div class="collage">${RIDES.filter(r => r.k === 5 && r.img).slice(0, 6).map((r, i) => `<span class="rise" style="--i:${i}" data-ride="${r.id}" role="button">${pic(r, 'cover')}</span>`).join('')}</div>
    <h2 class="title">Nothing logged yet</h2><p class="sec">Tick a ride, show or character after you do it. Each one lands here with its photo and time, and draws your route on the map.</p></div>`;
  if (!Object.keys(byDay).length) return `<div class="stack"><h1 class="title">Our journal</h1>${empty}</div>`;
  return `<div class="stack"><h1 class="title">Our journal</h1>
    ${LOG.length ? '' : empty}
    <div class="card jstats num rise" style="--i:0${LOG.length ? '' : ';display:none'}">
      <div><b>${num('j1', n('r'))}</b><small>rides</small></div>
      <div><b>${num('j2', new Set(LOG.filter(l => RIDE[l.id]).map(l => l.id)).size)}</b><small>different rides</small></div>
      <div><b>${num('j3', parks.size)}</b><small>of 4 parks</small></div>
      ${n('s') ? `<div><b>${num('j4', n('s'))}</b><small>show${n('s') > 1 ? 's' : ''}</small></div>` : ''}
      ${n('c') ? `<div><b>${num('j5', n('c'))}</b><small>character${n('c') > 1 ? 's' : ''} met</small></div>` : ''}
      ${fav?.[1] > 1 ? `<button class="jfav" ${PLACE[fav[0]] ? `data-ride="${fav[0]}"` : ''}>${pic(placeOf(fav[0]), 'thumb')}<span><small>Favourite so far</small>${esc(placeOf(fav[0]).name)} <span class="muted">x${fav[1]}</span></span></button>` : ''}</div>
    ${Object.keys(byDay).sort().reverse().map((d, di) => {
      const ls = byDay[d], pks = [...new Set(ls.map(l => placeOf(l.id).park))], route = ls.find(l => RIDE[l.id] || SHOWB[l.id]);
      const sum = [plural(ls.filter(l => kind(l.id) === 'r').length, 'ride'), plural(ls.filter(l => kind(l.id) === 's').length, 'show'), plural(ls.filter(l => kind(l.id) === 'c').length, 'character')].filter(Boolean).join(', ');
      return `<section class="jday rise" style="--i:${di + 1}"><div class="jday-h"><h2 class="title">${fmtDay(d, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        ${ls.length ? `<span class="muted">${pks.map(p => `<i class="pdot p-${p}"></i> ${PARKS[p].name}`).join(' · ')} · ${sum}</span>` : ''}</div>
        ${ls.length ? `<div class="jstrip">${ls.map(l => { const p = placeOf(l.id), open = PLACE[l.id] ? `data-ride="${esc(l.id)}"` : ''; return `<div class="jitem"><button class="jpic" ${open}>${pic(p, 'cover')}</button>
          <input type="time" class="jtime num" data-retime="${esc(logKey(l))}" value="${time(l.t)}" aria-label="Change the time of ${esc(p.name)}">
          <div class="jname" ${open} role="button">${esc(p.name)}</div><button class="jdel" data-del="${esc(logKey(l))}" aria-label="Remove ${esc(p.name)} at ${time(l.t)}">${icon('x')}</button></div>`; }).join('')}</div>` : ''}
        <textarea class="jnote" data-note="${d}" rows="2" maxlength="2000" placeholder="A note about this day, like a first big coaster">${esc(kv('note:' + d) || '')}</textarea>
        ${route ? `<a class="btn ghost small" href="#map/${placeOf(route.id).park}" data-trailday="${d}">${icon('map')}See this day's route</a>` : ''}</section>`; }).join('')}
    <p class="foot">Notes are shared between your phones. Anyone with the link can read them, so keep booking numbers out.</p>
  </div>`;
}

// ---------- log sheet ----------
let sheetPark;
function vSheet() {
  const q = $('#log-q').value.trim().toLowerCase(), today = orlandoDate(), hit = n => n.toLowerCase().includes(q);
  $('#log-parks').innerHTML = Object.entries(PARKS).map(([k, p]) => `<button class="chip ${k === sheetPark ? 'on' : ''}" data-sheet-park="${k}"><i class="pdot p-${k}"></i>${p.name}</button>`).join('');
  const list = RIDES.filter(r => (q ? true : r.park === sheetPark) && hit(r.name)).sort((a, b) => b.k - a.k || a.name.localeCompare(b.name));
  $('#log-parks .on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  // shows: the planned ones plus anything else on today's live list; characters: today's meet-and-greets plus anyone already ticked today
  const pks = q ? Object.keys(PARKS) : [sheetPark], tag = pk => q ? ` · ${PARKS[pk].short}` : ''; // a search spans every park, so say which
  const shows = pks.flatMap(pk => { const live = LIVE[pk], known = SHOWS.filter(x => x.park === pk);
    return [...known.map(x => [x.id, x.name, `${x.type} · ${x.mins} min${tag(pk)}`]),
      ...(live?.shows || []).filter(x => !TICKETED.test(x.name) && !known.some(k => x.name.startsWith(k.name))).map(x => [`s:${pk}:${x.name}`, x.name, 'Show' + tag(pk)])]; }).filter(x => hit(x[1]));
  const chars = pks.flatMap(pk => { // today's meet-and-greets, anyone ticked today, and anyone ticked in this session (so unticking leaves the row to tick again)
    const met = [...LOG.filter(l => l.id.startsWith(`c:${pk}:`) && orlandoDate(new Date(l.t)) === today).map(l => l.id), ...[...SEEN].filter(i => i.startsWith(`c:${pk}:`))].map(i => extra(i).name);
    return [...new Set([...(LIVE[pk]?.meets || []), ...met])].filter(hit).map(n => [`c:${pk}:${n}`, n, 'Character' + tag(pk)]); });
  const row = ([id, name, sub]) => `<li class="ride tickrow ${doneOn(id, today) ? 'done' : ''}"><button class="tick" data-tick="${esc(id)}" data-date="${today}" aria-label="${doneOn(id, today) ? 'Untick' : 'Tick'} ${esc(name)}">${icon('check')}</button>
    <${SHOWB[id] ? `button class="ride-open" data-show="${id}"` : 'span class="ride-open"'}>${pic({ ...placeOf(id), id }, 'thumb')}<span class="ride-txt"><span class="rn">${esc(name)}</span><span class="rm">${esc(sub)}</span></span></${SHOWB[id] ? 'button' : 'span'}></li>`;
  const sec = (t, rows) => rows.length ? `<li class="sheet-sec label">${t}</li>${rows.map(row).join('')}` : '';
  const pre = tripNow().phase === 'pre'; // ticking is blocked until the trip starts: say so up front, circles dimmed
  $('#log-list').classList.toggle('pre', pre);
  $('#log-list').innerHTML = (pre ? '<li class="sec">Ticking starts on 17 Dec. Until then this list is just to look at.</li>' : '') + ((list.map(r => rideRow(r, today, true)).join('') + sec('Shows', shows) + sec('Characters today', chars)) || '<li class="sec">Nothing matches</li>');
  new Set(list.map(r => r.park)).forEach(p => fetchLive(p)); // search spans parks, so load their waits too
}
$('#char-add').onsubmit = e => { e.preventDefault(); const n = $('#char-q').value.trim().slice(0, 60); $('#char-q').value = ''; if (!n) return toast('Type a name first'); logRide(`c:${sheetPark}:${n[0].toUpperCase() + n.slice(1)}`); };

// ---------- router + render ----------
function route() { const [v, arg] = (location.hash.slice(1) || 'today').split('/'); return { v: ['today', 'plan', 'rides', 'map', 'journal', 'trip'].includes(v) ? v : 'today', arg }; }
function render() {
  const { v, arg } = route(); rideRow.i = 0; document.body.dataset.v = v;
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === v));
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  if (v === 'today') $('#v-today').innerHTML = vToday();
  if (v === 'plan') {
    const days = $('#days'), x = days?.scrollLeft;
    $('#v-plan').innerHTML = vPlan(arg);
    if (x != null) $('#days').scrollLeft = x; else $('#days .on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  if (v === 'trip') $('#v-trip').innerHTML = vTrip();
  if (v === 'rides') { $('#v-rides').innerHTML = vRides(arg); document.querySelectorAll('#v-rides .chip.on').forEach(c => c.scrollIntoView({ inline: 'nearest', block: 'nearest' })); } // the chosen chip is never off-screen
  if (v === 'journal' && !document.activeElement?.matches('[data-note],[data-retime]')) $('#v-journal').innerHTML = vJournal();
  if ($('#ridesheet').open && RS) $('#rs').innerHTML = SHOWB[RS] ? vShow(RS) : vRide(RS);
  document.querySelectorAll('[role=button]:not([tabindex])').forEach(e => e.tabIndex = 0);
  hydrateNums();
  reveal();
  if (v === 'map') vMap(arg);
  if ($('#logsheet').open) vSheet();
}
function needed() {
  const { v, arg } = route(), s = new Set([activePark()]);
  if (v === 'plan') { const p = parkFor(DAY[arg] ? arg : tripNow().day); if (p) s.add(p); }
  if (v === 'map') s.add(PARKS[arg] ? arg : mapPark || activePark());
  if (v === 'rides') (PARKS[arg] ? [arg] : Object.keys(PARKS)).forEach(p => s.add(p));
  if ($('#logsheet').open) s.add(sheetPark);
  return [...s];
}
function refresh(force) { for (const p of needed()) { fetchLive(p, force); fetchSched(p); } }

// Cards below the fold rise in as they scroll into view (only after navigating, not on the 2-minute refresh).
const IO = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); IO.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
function reveal() {
  if (!IO || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const v = document.querySelector('.view.on.fresh'); if (!v) return;
  IO.disconnect();
  v.querySelectorAll('.card, .rcard, .jday').forEach(c => { if (c.getBoundingClientRect().top > innerHeight) { c.classList.add('reveal'); IO.observe(c); } });
}
addEventListener('online', () => refresh(true)); addEventListener('offline', render);
function fresh() { const v = $('#v-' + route().v); v.classList.add('fresh'); clearTimeout(fresh.t); fresh.t = setTimeout(() => v.classList.remove('fresh'), 900); }
addEventListener('hashchange', () => { document.querySelectorAll('.view.fresh').forEach(x => x.classList.remove('fresh')); scrollTo(0, 0); fresh(); render(); refresh(); scrollTo(0, 0); });
// Tap the live pill: re-download the app files past the browser cache, then reload (saved rides and settings are kept)
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-refresh]'); if (!b || b.classList.contains('busy')) return;
  b.classList.add('busy'); toast('Clearing cache and reloading');
  try {
    const html = await (await fetch(location.pathname, { cache: 'reload' })).text();
    await Promise.all([...html.matchAll(/(?:src|href)="((?:app|data|config)\.js[^"]*|styles\.css[^"]*)"/g)].map(m => fetch(m[1], { cache: 'reload' })));
    if (window.caches) await Promise.all((await caches.keys()).map(k => caches.delete(k)));
  } catch {}
  location.reload();
});
document.addEventListener('click', e => {
  const mc = e.target.closest('.pcard.mini'); if (mc && !e.target.closest('a,button')) { minCard(false); return; }
  const t = e.target.closest('[data-tick],[data-nope],[data-geo],[data-sheet-park],[data-ride],[data-sort],[data-focus],[data-trail],[data-trailday],[data-del],[data-retry],[data-maptype],[data-show],[data-skip],[data-rf],[data-cat],[data-goto],[data-pcx],#map-layers,#map-locate,#map-qx');
  if (!t) return;
  if ('retry' in t.dataset) { for (const p of needed()) delete FAIL[p]; WXFAIL = false; render(); refresh(true); fetchWx(); return; }
  if (t.dataset.trail) { TRAIL_DAY = t.dataset.trail; FIT_TRAIL = true; vMap(); return; }
  if (t.dataset.trailday) { TRAIL_DAY = t.dataset.trailday; FIT_TRAIL = true; return; } // the link then opens the map
  if (t.dataset.maptype) { setMapType(t.dataset.maptype); $('#layers').hidden = true; return; }
  if (t.dataset.nope) { const id = t.dataset.nope, on = !nope(id); setKV('nope:' + id, on ? 1 : 0); toast(on ? `${RIDE[id].name} stays out of the plan from tomorrow` : `${RIDE[id].name} can go back in the plan`); render(); return; }
  if (t.dataset.skip) { setKV(`skip:${t.dataset.date}|${t.dataset.skip}`, skipped(t.dataset.skip, t.dataset.date) ? 0 : 1); render(); return; }
  if (t.dataset.show) { openRide(t.dataset.show); return; }
  if (t.dataset.rf) { DIR.f = t.dataset.rf; if ('clear' in t.dataset) DIR.notyet = false; render(); return; }
  if (t.dataset.cat) { CAT = t.dataset.cat; drawCats(); if (SEL && !inCat(PLACE[SEL])) { SEL = null; showCard(); } drawPlaces(false); return; }
  if (t.dataset.goto) { goPlace(t.dataset.goto); return; }
  if ('pcx' in t.dataset) { minCard(!$('#pcard').classList.contains('mini')); return; }
  if (t.id === 'map-layers') { $('#layers').hidden = !$('#layers').hidden; return; }
  if (t.id === 'map-qx') { $('#map-q').value = ''; mapSearch(); return; }
  if (t.id === 'map-locate') { if (POS && MAP) MAP.flyTo([POS.lat, POS.lng], 18); else { LOCATE = true; startGeo(); } return; }
  if (t.dataset.del) { const i = LOG.findIndex(l => logKey(l) === t.dataset.del); if (i < 0) return; const [gone] = LOG.splice(i, 1); GONE.push(gone); saveLog(); render();
    toast(`Removed ${placeOf(gone.id).name}`, () => { LOG.push({ ...gone, t: gone.t + 1 }); saveLog(); render(); }); return; }
  if (t.dataset.focus) { FOCUS = t.dataset.focus; $('#ridesheet').close(); if (location.hash === t.getAttribute('href')) vMap(); return; } // same address: no hashchange, so draw now
  if (t.dataset.sort) { DIR.sort = t.dataset.sort; render(); return; }
  if (t.dataset.ride) { openRide(t.dataset.ride); return; }
  if (t.dataset.tick) { if ('future' in t.dataset) return toast('You can tick this on the day'); if (t.disabled) return; const b = t.getBoundingClientRect(); if (!(t.dataset.date && doneOn(t.dataset.tick, t.dataset.date))) burst(b.left + b.width / 2, b.top + b.height / 2); logRide(t.dataset.tick, t.dataset.date || null); }
  else if ('geo' in t.dataset) startGeo();
  else { sheetPark = t.dataset.sheetPark; $('#log-q').value = ''; vSheet(); fetchLive(sheetPark); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.park) { setKV('park:' + t.dataset.park, t.value === (DAY[t.dataset.park].park || 'none') ? '' : t.value); render(); refresh(); }
  if ('notyet' in t.dataset) { DIR.notyet = t.checked; render(); }
  if (t.dataset.note) { const v = t.value.trim().slice(0, 2000); if (v !== (kv('note:' + t.dataset.note) || '')) setKV('note:' + t.dataset.note, v); }
  if (t.dataset.retime && t.value) { // move a tick to the time it really happened, same day
    const old = LOG.find(l => logKey(l) === t.dataset.retime); if (!old) return;
    let nt = Date.parse(`${orlandoDate(new Date(old.t))}T${t.value}:00-05:00`); nt = Math.min(nt, Date.now()); while (LOG.some(l => l.id === old.id && l.t === nt)) nt--;
    LOG = LOG.filter(l => l !== old); GONE.push(old); LOG.push({ id: old.id, t: nt }); saveLog(); t.blur(); render();
  }
  if (t.dataset.check) { setKV('check:' + t.dataset.check, t.checked ? 1 : 0); render(); }
});
$('#fab').onclick = () => { sheetPark = activePark(); $('#log-q').value = ''; openSheet($('#logsheet')); vSheet(); fetchLive(sheetPark); };
$('#log-q').oninput = vSheet;
for (const d of ['#logsheet', '#ridesheet']) $(d).addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#ridesheet').addEventListener('close', () => { RS = null; });
for (const d of ['#logsheet', '#ridesheet']) $(d).addEventListener('close', () => { const t = $('#toast'); if (t.parentNode === $(d)) document.body.append(t); });
$('#map-q').oninput = mapSearch;

if (load('wdw.geo', false)) startGeo();
fresh(); render(); refresh(); fetchWx();
setInterval(() => refresh(true), 120e3);
setInterval(fetchWx, 30 * 60e3);
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {})); // works offline, see sw.js
// countdown ticks every second: only its four numbers change (same rolling digits), the page is not redrawn
setInterval(() => {
  const c = $('#v-today .count'); if (!c || route().v !== 'today') return;
  if (tripNow().phase !== 'pre') return render(); // flight day arrived: swap the countdown for the day view
  untilFlight().forEach((v, i) => { const el = c.querySelector(`[data-num="c${'dhms'[i]}"]`); if (el) el.dataset.v = v; });
  hydrateNums(c);
}, 1e3);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(true); render(); } });
