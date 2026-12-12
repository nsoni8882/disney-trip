'use strict';
// Data: PARKS, RIDES, DAYS from data.js. Live: api.themeparks.wiki (waits, hours) + open-meteo (weather).
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const TZ = 'America/New_York';
const DEPART = new Date('2026-12-17T14:30:00Z'); // 14:30 London (GMT)
const RIDE = Object.fromEntries(RIDES.map(r => [r.id, r]));
const DAY = Object.fromEntries(DAYS.map(d => [d.date, d]));
const KID_MIN_IN = 48; // Elysia 122cm = 48.0in, Mason 136cm = 53.5in

// ---------- storage ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
let LOG = load('wdw.log', []);          // [{id, t}]
let OVR = load('wdw.park', {});          // {date: park|'none'}
let CHECK = load('wdw.check', {});

const orlandoDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d);
const fmtDay = (iso, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const hhmm = iso => iso ? iso.slice(11, 16) : '';
function tripNow() {
  const t = orlandoDate();
  if (t < DAYS[0].date) return { phase: 'pre', day: '2026-12-18' };
  if (t > DAYS.at(-1).date) return { phase: 'post', day: DAYS.at(-1).date };
  return { phase: 'on', day: t };
}
const parkFor = date => { const o = OVR[date]; return o === 'none' ? null : (o || DAY[date]?.park || null); };
const timesDone = id => LOG.filter(l => l.id === id).length;
const doneOn = (id, date) => LOG.some(l => l.id === id && orlandoDate(new Date(l.t)) === date);

// ---------- live data ----------
const LIVE = {}, SCHED = {};
let WX = null, POS = null;
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url); return r.json(); }
async function fetchLive(park, force) {
  const c = LIVE[park];
  if (c && !force && Date.now() - c.at < 120e3) return c;
  try {
    const j = await getJSON(`https://api.themeparks.wiki/v1/entity/${PARKS[park].id}/live`);
    const map = {};
    for (const x of j.liveData || []) map[x.id] = { status: x.status, wait: x.queue?.STANDBY?.waitTime ?? null };
    LIVE[park] = { at: Date.now(), map };
    render();
  } catch (e) { console.warn(e); }
  return LIVE[park];
}
async function fetchSched(park) {
  if (SCHED[park]) return;
  SCHED[park] = [];
  try { SCHED[park] = (await getJSON(`https://api.themeparks.wiki/v1/entity/${PARKS[park].id}/schedule`)).schedule || []; render(); }
  catch (e) { console.warn(e); delete SCHED[park]; }
}
async function fetchWx() {
  try {
    WX = await getJSON('https://api.open-meteo.com/v1/forecast?latitude=28.3667&longitude=-81.5468&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset&timezone=America%2FNew_York&forecast_days=16');
    render();
  } catch (e) { console.warn(e); }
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
  return { hi: Math.round(d.temperature_2m_max[i]), lo: Math.round(d.temperature_2m_min[i]), rain: d.precipitation_probability_max[i], code: d.weather_code[i], sunset: hhmm(d.sunset[i]) };
}

// ---------- geo ----------
function dist(a, b) { // metres
  const R = 6371e3, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function startGeo() {
  if (!navigator.geolocation) return toast('Location is not available on this device');
  save('wdw.geo', true);
  navigator.geolocation.watchPosition(p => {
    const n = { lat: p.coords.latitude, lng: p.coords.longitude };
    const moved = !POS || dist(POS, n) > 25;
    POS = n;
    if (moved) render();
  }, e => { toast(e.code === 1 ? 'Location blocked. Allow it in your browser settings' : 'Could not get your location'); save('wdw.geo', false); }, { enableHighAccuracy: true, maximumAge: 15e3 });
}
const nearPark = () => POS && Object.keys(PARKS).find(k => dist(POS, PARKS[k]) < 1500);
const activePark = () => nearPark() || parkFor(tripNow().day) || 'mk';

// ---------- logging ----------
function logRide(id, date) {
  if (date && doneOn(id, date)) { // untick: remove the latest log of this ride on that day
    const i = LOG.findLastIndex(l => l.id === id && orlandoDate(new Date(l.t)) === date);
    const [gone] = LOG.splice(i, 1); save('wdw.log', LOG); render();
    return toast(`Removed ${RIDE[id].name}`, () => { LOG.push(gone); save('wdw.log', LOG); render(); });
  }
  // ticking a ride on another day's plan logs it on that day (noon Orlando), so it shows as done there
  const entry = { id, t: !date || date === orlandoDate() ? Date.now() : Date.parse(date + 'T12:00:00-05:00') };
  LOG.push(entry); save('wdw.log', LOG); render();
  toast(`Logged ${RIDE[id].name}`, () => { LOG = LOG.filter(l => l !== entry); save('wdw.log', LOG); render(); });
}
let toastTimer;
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (undo ? '<button>Undo</button>' : '');
  if (undo) t.querySelector('button').onclick = () => { undo(); t.classList.remove('on'); };
  t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 4000);
}

// ---------- pieces ----------
function waitHTML(r) {
  const L = LIVE[r.park]?.map[r.id];
  if (!LIVE[r.park]) return `<b class="muted">--</b>`;
  if (!L || !L.status) return `<b class="muted">--</b><small>No data</small>`;
  if (L.status === 'OPERATING') {
    if (L.wait == null) return `<b><i class="dot g"></i>Open</b><small>No queue time</small>`;
    const c = L.wait < 20 ? 'g' : L.wait < 45 ? 'a' : 'r';
    return `<b><i class="dot ${c}"></i>${L.wait}</b><small>min wait</small>`;
  }
  return `<b class="muted"><i class="dot x"></i>${L.status === 'REFURBISHMENT' ? 'Refurb' : L.status === 'DOWN' ? 'Down' : 'Closed'}</b>`;
}
function rideRow(r, date) {
  const n = timesDone(r.id), done = date ? doneOn(r.id, date) : n > 0;
  const tags = (r.h ? `<span class="tag">${r.h}in</span>` : '') + (r.t === 3 ? '<span class="tag big">Big thrill</span>' : '');
  return `<li class="ride ${done ? 'done' : ''}">
    <button class="tick" data-tick="${r.id}" data-date="${date || ''}" aria-label="${done ? 'Untick' : 'Mark ridden'} ${esc(r.name)}">${icon('check')}</button>
    <div><div class="rn">${esc(r.name)}${n ? `<small class="num">x${n}</small>` : ''}</div>
      <div class="rm">${tags}${esc(r.note)}</div></div>
    <div class="wait">${waitHTML(r)}</div></li>`;
}
function plan(date) {
  const park = parkFor(date), d = DAY[date];
  if (!park) return { park, base: [], carry: [] };
  const base = park === d.park ? d.rides.map(id => RIDE[id])
    : RIDES.filter(r => r.park === park && r.k >= 3).sort((a, b) => b.k - a.k);
  const seen = new Set(base.map(r => r.id));
  const carry = [];
  for (const p of DAYS) if (p.date < date && p.date < orlandoDate() && parkFor(p.date) === park) // only days already gone
    for (const id of p.rides) if (!seen.has(id) && !timesDone(id) && RIDE[id].park === park) { seen.add(id); carry.push(RIDE[id]); }
  return { park, base, carry };
}
function recommend(park, date) {
  const live = LIVE[park]?.map; if (!live) return [];
  const planned = new Set(plan(date).base.concat(plan(date).carry).map(r => r.id));
  const here = nearPark() === park ? POS : null;
  return RIDES.filter(r => r.park === park && r.k >= 2 && r.h <= KID_MIN_IN && live[r.id]?.status === 'OPERATING')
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

// ---------- views ----------
function vToday() {
  const now = tripNow(), date = now.day, park = activePark(), d = DAY[date];
  const wx = WX?.current, near = nearPark();
  let h = '<div class="stack">';
  if (now.phase === 'pre') {
    const ms = DEPART - Date.now(), D = Math.floor(ms / 864e5), H = Math.floor(ms / 36e5) % 24, M = Math.floor(ms / 6e4) % 60;
    h += `<div class="card hero">${sky}<div class="label">Thu 17 Dec, VS91 from Heathrow at 14:30</div>
      <h1 class="title">Until we fly to Orlando</h1>
      <div class="count num" id="count"><div><b>${D}</b><small>days</small></div><div><b>${H}</b><small>hours</small></div><div><b>${M}</b><small>minutes</small></div></div></div>`;
  } else {
    h += `<div class="card hero">${sky}<div class="label">${fmtDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}${now.phase === 'post' ? ' (trip finished)' : ''}</div>
      <h1 class="title">${esc(d?.title || 'Orlando')}</h1>
      <div class="meta"><a href="#plan/${date}">See the full plan for today</a></div></div>`;
  }
  h += '<div class="grid2">';
  // up next
  h += `<div class="card"><div class="label"><span>${now.phase === 'pre' ? 'Live right now' : 'Up next'} at ${PARKS[park].name}${near ? ', near you' : ''}</span>
    ${POS ? '' : `<button class="btn ghost small" data-geo>${icon('locate')}Use my location</button>`}</div>`;
  const picks = recommend(park, date);
  if (!LIVE[park]) h += '<p class="sec">Loading live wait times</p>';
  else if (!picks.length) h += `<p class="sec">Nothing open at ${PARKS[park].name} right now. Live waits appear when the park opens.</p>`;
  else h += '<div class="next">' + picks.map((p, i) => `<div class="pick ${i ? '' : 'first'}">
      <div><h3>${esc(p.r.name)}</h3></div>
      <div class="big"><b>${p.wait ?? '--'}</b><small>min wait</small></div>
      <div class="why">${esc(p.why)}</div>
      ${i ? '' : `<div class="act"><button class="btn small" data-tick="${p.r.id}" data-date="${orlandoDate()}">${icon('check')}We rode it</button></div>`}</div>`).join('') + '</div>';
  h += `<p class="foot">Picks weigh live wait, walking distance${POS ? '' : ' (turn on location)'}, what the kids will like, and what you have not ridden yet. Every ride suits both kids by height (Elysia 122cm, Mason 136cm).</p></div>`;
  // weather
  h += '<div class="card"><div class="label">Weather at Disney</div>';
  if (!wx) h += '<p class="sec">Loading</p>';
  else {
    const [txt, ic] = WMO(wx.weather_code), td = wxDay(orlandoDate());
    const nowH = WX.hourly.time.findIndex(t => t >= new Date().toLocaleString('sv', { timeZone: TZ }).slice(0, 13).replace(' ', 'T'));
    const hrs = nowH < 0 ? [] : WX.hourly.time.slice(nowH, nowH + 10).map((t, j) => ({ t: t.slice(11, 13), temp: Math.round(WX.hourly.temperature_2m[nowH + j]), rain: WX.hourly.precipitation_probability[nowH + j] }));
    h += `<div class="wx">${icon(ic)}<div><b>${Math.round(wx.temperature_2m)}°C</b></div><div class="sec">${txt}${td ? `<br><span class="muted num">High ${td.hi}° · low ${td.lo}° · sunset ${td.sunset}</span>` : ''}</div></div>
      <div class="hours num">${hrs.map(x => `<div>${x.t}:00<b>${x.temp}°</b><span class="${x.rain >= 40 ? 'rain' : ''}">${x.rain}%</span></div>`).join('')}</div>
      <p class="foot" style="margin-top:12px">Orlando time. Percent is chance of rain.</p>`;
  }
  h += '</div></div>';
  // today's checklist snapshot
  const pk = parkFor(date);
  if (pk) {
    const p = plan(date), left = p.base.concat(p.carry).filter(r => !doneOn(r.id, date) && !timesDone(r.id));
    h += `<div class="card"><div class="label"><span>${now.phase === 'pre' ? `First park day, ${fmtDay(date)}` : 'Still to ride today'}: ${PARKS[pk].name}</span><a href="#plan/${date}" class="muted">Full plan</a></div>
      <ul class="rides">${left.slice(0, 6).map(r => rideRow(r, orlandoDate())).join('') || '<li class="sec">Everything on today\'s plan is ticked off.</li>'}</ul></div>`;
  }
  return h + '</div>';
}

function vPlan(sel) {
  const now = tripNow(), today = orlandoDate();
  sel = DAY[sel] ? sel : now.day;
  const d = DAY[sel], park = parkFor(sel);
  let h = '<div class="stack"><nav class="days" id="days">' + DAYS.map(x => {
    const pk = parkFor(x.date), w = wxDay(x.date);
    return `<a class="stub ${x.date === sel ? 'on' : ''} ${x.date === today ? 'today' : ''}" href="#plan/${x.date}">
      <span class="dow">${fmtDay(x.date, { weekday: 'short' })}</span><span class="d">${+x.date.slice(8)}</span>
      <span class="pk"><i class="pdot p-${pk || 'none'}"></i>${pk ? PARKS[pk].short : x.date === DAYS[0].date || x.date === DAYS.at(-1).date ? 'Fly' : 'Rest'}</span>
      <span class="tmp">${w ? `${w.hi}°` : '&nbsp;'}</span></a>`;
  }).join('') + '</nav>';

  const w = wxDay(sel), hr = park ? hoursFor(park, sel) : {};
  h += `<div class="card"><div class="dayhead"><div>
      <div class="label">${fmtDay(sel, { weekday: 'long', day: 'numeric', month: 'long' })} · day ${DAYS.indexOf(d) + 1} of ${DAYS.length}</div>
      <h2 class="title">${esc(park === d.park ? d.title : park ? PARKS[park].name : d.title)}</h2></div>
      <select class="parksel" data-park="${sel}" aria-label="Park for this day">
        ${[['none', 'No park'], ...Object.entries(PARKS).map(([k, p]) => [k, p.name])].map(([k, n]) => `<option value="${k}" ${(park || 'none') === k ? 'selected' : ''}>${n}</option>`).join('')}
      </select></div>
    <div class="meta num">
      ${hr.open ? `<span>${icon('clock')}${hr.early ? `Early entry ${hhmm(hr.early.openingTime)} · ` : ''}Open ${hhmm(hr.open.openingTime)} to ${hhmm(hr.open.closingTime)}</span>` : park ? `<span>${icon('clock')}Loading hours</span>` : ''}
      ${w ? `<span>${icon(WMO(w.code)[1])}${w.hi}° / ${w.lo}°, rain ${w.rain}%</span>` : `<span class="muted">${icon('cloud')}Forecast appears 16 days ahead</span>`}
      ${park ? `<span>${icon('map')}${esc(PARKS[park].go)}</span>` : ''}
    </div>
    ${hr.party ? `<p class="warn" style="margin-top:12px">Closes at ${hhmm(hr.open?.closingTime)} for a ticketed event. Plan to leave before then.</p>` : ''}
    <ol class="steps" style="margin-top:12px">${(park === d.park || !d.park ? d.steps : [`Plan changed to ${PARKS[park]?.name || 'no park'}. Rides below are the best for the kids at this park.`]).map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`;

  if (park) {
    const p = plan(sel), left = [...p.base, ...p.carry].filter(r => !doneOn(r.id, sel)).length;
    h += `<div class="card"><div class="label"><span>Rides, in order</span><span class="num">${p.base.length + p.carry.length - left} of ${p.base.length + p.carry.length} done</span></div>
      <ul class="rides">${p.base.map(r => rideRow(r, sel)).join('')}</ul>
      ${p.carry.length ? `<div class="carry"><div class="label">Missed on earlier ${PARKS[park].name} days</div><ul class="rides">${p.carry.map(r => rideRow(r, sel)).join('')}</ul></div>` : ''}
      <p class="foot">Waits are live now${LIVE[park] ? `, updated ${new Date(LIVE[park].at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : ''}. Tick a ride to log it for this day.</p></div>`;
  }
  return h + '</div>';
}

function vTrip() {
  const parkDays = new Set(LOG.map(l => orlandoDate(new Date(l.t))).filter(d => d >= DAYS[0].date));
  const byPark = Object.fromEntries(Object.keys(PARKS).map(k => [k, LOG.filter(l => RIDE[l.id]?.park === k).length]));
  const items = [['esta', 'ESTA approved for all four passports'], ['passports', 'Passports valid and packed'], ['insurance', 'Travel insurance details saved on phone'], ['mde', 'My Disney Experience app: hotel and tickets linked, family added'], ['ll', 'Lightning Lane: Disney hotel guests can book ahead from 7 days before check-in'], ['checkin', 'Online check-in with Virgin Atlantic'], ['transfer', 'Heathrow transfer booked (estate or MPV, 10:15 pickup)'], ['layers', 'Warm layers and ponchos (Orlando evenings in December can be cool)'], ['power', 'Phone power banks and US plug adapters']];
  return `<div class="stack">
  <div class="card"><div class="label">Our rides so far</div><div class="stat num">
    <div><b>${LOG.length}</b><small>rides logged</small></div>
    ${Object.entries(byPark).map(([k, n]) => `<div><b>${n}</b><small>${PARKS[k].name}</small></div>`).join('')}
    <div><b>${parkDays.size}</b><small>of 14 ticket days used</small></div></div></div>
  <div class="grid2">
    <div class="card"><div class="label">Flights, Virgin Atlantic, Economy Classic</div>
      <div class="flight"><div><div class="code">LHR</div><div class="muted">T3 · 14:30</div></div><div class="mid">VS91<hr>Thu 17 Dec</div><div class="r"><div class="code">MCO</div><div class="muted">19:10</div></div></div>
      <div class="flight"><div><div class="code">MCO</div><div class="muted">20:45</div></div><div class="mid">VS92<hr>Sun 27 Dec</div><div class="r"><div class="code">LHR</div><div class="muted">09:50 Mon 28</div></div></div>
      <p class="foot" style="margin-top:8px">Check-in desks open 3 hours before and close 60 minutes before departure. One checked bag per adult.</p></div>
    <div class="card"><div class="label">Hotel, 10 nights</div>
      <h2 class="title">Disney's Caribbean Beach Resort</h2>
      <dl class="kv" style="margin-top:12px"><dt>Address</dt><dd>900 Cayman Way, Lake Buena Vista</dd><dt>Room</dt><dd>Preferred location</dd><dt>Dates</dt><dd>17 to 27 Dec</dd><dt>Getting around</dt><dd>Skyliner to EPCOT and Hollywood Studios, buses to Magic Kingdom and Animal Kingdom</dd></dl></div>
  </div>
  <div class="grid2">
    <div class="card"><div class="label">Tickets and dining</div>
      <dl class="kv"><dt>Tickets</dt><dd>14-Day Disney Magic Ticket x4, 14 park days within 18 days from 17 Dec</dd><dt>Dining</dt><dd>Free Quick Service Dining Plan, per person per night. Check credits in My Disney Experience</dd><dt>Heights</dt><dd>Elysia 122cm (48in) and Mason 136cm (53.5in) can ride every ride. Elysia only just makes 48in rides, so wear normal shoes</dd></dl></div>
    <div class="card"><div class="label">Help in Orlando</div>
      <div class="contact"><span>Virgin Holidays resort team<br><span class="muted">8am to 8pm, every day</span></span><a class="btn ghost small" href="tel:+14078561177">${icon('phone')}Call</a></div>
      <div class="contact"><span>Resort team on WhatsApp</span><a class="btn ghost small" href="https://wa.me/447360544350">Message</a></div>
      <div class="contact"><span>24 hour UK emergency line<br><span class="muted">Accident, illness, missed connection</span></span><a class="btn ghost small" href="tel:+443444724920">${icon('phone')}Call</a></div>
      <div class="contact"><span>US emergency services</span><a class="btn ghost small" href="tel:911">${icon('phone')}911</a></div></div>
  </div>
  <div class="card checklist"><div class="label">Before we fly</div>
    ${items.map(([k, t]) => `<label><input type="checkbox" data-check="${k}" ${CHECK[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
  <p class="foot">Live waits and park hours from themeparks.wiki, weather from Open-Meteo. Rides you log are saved on this phone.</p>
  </div>`;
}

// ---------- map ----------
let MAP, LAYER, ME, mapPark;
function vMap(park) {
  mapPark = PARKS[park] ? park : mapPark || activePark();
  $('#map-parks').innerHTML = Object.entries(PARKS).map(([k, p]) => `<a class="chip ${k === mapPark ? 'on' : ''}" href="#map/${k}"><i class="pdot p-${k}"></i>${p.name}</a>`).join('');
  if (!window.L) { $('#map').innerHTML = '<p class="sec" style="padding:20px">Map could not load. Check the connection.</p>'; return; }
  const first = !MAP;
  if (first) {
    MAP = L.map('map', { zoomControl: false, zoomSnap: .25 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors', className: 'osm' }).addTo(MAP);
    LAYER = L.layerGroup().addTo(MAP);
  }
  setTimeout(() => MAP.invalidateSize(), 0);
  LAYER.clearLayers();
  const rides = RIDES.filter(r => r.park === mapPark), live = LIVE[mapPark]?.map || {};
  for (const r of rides) {
    const L2 = live[r.id], n = timesDone(r.id);
    const c = !L2 || L2.status !== 'OPERATING' ? '#6c7588' : L2.wait == null || L2.wait < 20 ? '#6fcf97' : L2.wait < 45 ? '#e9c15a' : '#ec6a5e';
    L.circleMarker([r.lat, r.lng], { radius: 8, fillColor: c, fillOpacity: .95, color: n ? '#e8b64c' : '#0d1017', weight: n ? 3 : 2 })
      .bindPopup(`<div class="pop"><b>${esc(r.name)}</b><span class="muted">${L2?.status === 'OPERATING' ? (L2.wait != null ? `${L2.wait} min wait` : 'Open') : esc((L2?.status || 'No data').toLowerCase())}${r.h ? ` · ${r.h}in` : ''}${n ? ` · ridden ${n}x` : ''}</span><br><button class="btn small" data-tick="${r.id}" data-date="${orlandoDate()}">${icon('check')}We rode it</button></div>`)
      .addTo(LAYER);
  }
  if (POS) { if (!ME) ME = L.marker([POS.lat, POS.lng], { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [16, 16] }) }).addTo(MAP); else ME.setLatLng([POS.lat, POS.lng]); }
  if (first || vMap.last !== mapPark) MAP.fitBounds(L.latLngBounds(rides.map(r => [r.lat, r.lng])).pad(.08));
  vMap.last = mapPark;
}

// ---------- log sheet ----------
let sheetPark;
function vSheet() {
  const q = $('#log-q').value.trim().toLowerCase(), today = orlandoDate();
  $('#log-parks').innerHTML = Object.entries(PARKS).map(([k, p]) => `<button class="chip ${k === sheetPark ? 'on' : ''}" data-sheet-park="${k}"><i class="pdot p-${k}"></i>${p.name}</button>`).join('');
  const list = RIDES.filter(r => (q ? true : r.park === sheetPark) && r.name.toLowerCase().includes(q)).sort((a, b) => b.k - a.k || a.name.localeCompare(b.name));
  $('#log-list').innerHTML = list.map(r => rideRow(r, today)).join('') || '<li class="sec">No ride matches</li>';
  new Set(list.map(r => r.park)).forEach(p => fetchLive(p)); // search spans parks, so load their waits too
}

// ---------- router + render ----------
function route() { const [v, arg] = (location.hash.slice(1) || 'today').split('/'); return { v: ['today', 'plan', 'map', 'trip'].includes(v) ? v : 'today', arg }; }
function render() {
  const { v, arg } = route();
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === v));
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  if (v === 'today') $('#v-today').innerHTML = vToday();
  if (v === 'plan') {
    const days = $('#days'), x = days?.scrollLeft;
    $('#v-plan').innerHTML = vPlan(arg);
    if (x != null) $('#days').scrollLeft = x; else $('#days .on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  if (v === 'trip') $('#v-trip').innerHTML = vTrip();
  if (v === 'map') vMap(arg);
  if ($('#logsheet').open) vSheet();
}
function needed() {
  const { v, arg } = route(), s = new Set([activePark()]);
  if (v === 'plan') { const p = parkFor(DAY[arg] ? arg : tripNow().day); if (p) s.add(p); }
  if (v === 'map') s.add(PARKS[arg] ? arg : mapPark || activePark());
  if ($('#logsheet').open) s.add(sheetPark);
  return [...s];
}
function refresh(force) { for (const p of needed()) { fetchLive(p, force); fetchSched(p); } }

addEventListener('hashchange', () => { render(); refresh(); scrollTo(0, 0); });
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tick],[data-geo],[data-sheet-park]');
  if (!t) return;
  if (t.dataset.tick) logRide(t.dataset.tick, t.dataset.date || null);
  else if ('geo' in t.dataset) startGeo();
  else { sheetPark = t.dataset.sheetPark; $('#log-q').value = ''; vSheet(); fetchLive(sheetPark); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.park) { OVR[t.dataset.park] = t.value; if (t.value === (DAY[t.dataset.park].park || 'none')) delete OVR[t.dataset.park]; save('wdw.park', OVR); render(); refresh(); }
  if (t.dataset.check) { CHECK[t.dataset.check] = t.checked; save('wdw.check', CHECK); }
});
$('#fab').onclick = () => { sheetPark = activePark(); $('#log-q').value = ''; $('#logsheet').showModal(); vSheet(); fetchLive(sheetPark); };
$('#log-q').oninput = vSheet;
$('#logsheet').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#map-locate').onclick = () => { if (POS && MAP) MAP.setView([POS.lat, POS.lng], 18); else startGeo(); };

if (load('wdw.geo', false)) startGeo();
render(); refresh(); fetchWx();
setInterval(() => refresh(true), 120e3);
setInterval(fetchWx, 30 * 60e3);
setInterval(() => { if (route().v === 'today' && tripNow().phase === 'pre' && !$('#logsheet').open) render(); }, 30e3);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(true); render(); } });
