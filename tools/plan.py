"""Builds the ride order for every park day and writes it into days.json (rides, at, title, steps).
Run: python3 plan.py && python3 gen.py (the GitHub Action .github/workflows/replan.yml does this every morning; PLAN_TODAY=2026-12-22 simulates another day). Needs the live themeparks.wiki API (waits, forecast, hours).
Model: value of a ride = kid priority^1.6 x type weight; cost = walking + forecast wait at the moment we would arrive.
A beam search picks the best ride sequence per time block (morning rides, slower afternoon, evening before the show)."""
import json, re, math, urllib.request, itertools, os, datetime, zoneinfo
import extras
os.chdir(os.path.dirname(os.path.abspath(__file__)))
NOW = datetime.datetime.fromisoformat(os.environ['PLAN_NOW']).replace(tzinfo=zoneinfo.ZoneInfo('America/New_York')) if os.environ.get('PLAN_NOW') else datetime.datetime.now(zoneinfo.ZoneInfo('America/New_York'))  # PLAN_NOW='2026-12-19 14:10' simulates another clock
TODAY = os.environ.get('PLAN_TODAY') or NOW.strftime('%Y-%m-%d')
# the job runs every 30 min from 6am to 9pm. From 7am today is under way: only its rides still to do are replanned (from now, from the last ride ticked); the order of the other days is replanned with the ticks so far
INTRADAY = not os.environ.get('PLAN_TODAY') and NOW.hour >= 7
FROM = max((NOW + datetime.timedelta(days=1)).strftime('%Y-%m-%d') if INTRADAY else TODAY, '2026-12-18')  # days before this are frozen: they were lived, not replanned
LL_DAYS = {'2026-12-24', '2026-12-25', '2026-12-26'}  # 23 Dec, owner: Animal Kingdom is done, Magic Kingdom on these three days with a Lightning Lane Multi Pass each day (TRON and Seven Dwarfs stay standby)
OFF = '2026-12-23'  # Disney Springs and pool day, chosen 18 Dec: warmest dry day of the trip, Santa is at Disney Springs until the 24th, a rest after five park days. A park picked for it in the app still wins
P = {'mk': '75ea578a-adc8-4116-a54d-dccb60765ef9', 'ep': '47f90d2c-e191-4239-a466-5892ef59a88b', 'hs': '288747d1-8b4f-4a64-867e-ea7c9b27bad8', 'ak': '1c84a229-8862-4648-9c71-378ddd2c7693'}
NAME = {'mk': 'Magic Kingdom', 'ep': 'EPCOT', 'hs': 'Hollywood Studios', 'ak': 'Animal Kingdom'}
src = open('../data.js').read()
J = lambda n, nxt: json.loads(re.search(rf'const {n}=(.*?);\n(?:const {nxt}|$)', src, re.S).group(1))
RIDES, SHOWS, FOOD, PARKS = J('RIDES', 'FOOD'), J('SHOWS', 'DAYS'), J('FOOD', 'SHOWS'), json.loads(re.search(r'const PARKS=(.*?);\nconst RIDES', src, re.S).group(1))
get = lambda u: json.load(urllib.request.urlopen(u))
ELYSIA_MAX_IN = 48
# how crowded each trip day is vs the Saturday the forecast was taken on (my estimates: Christmas week is busier)
CROWD = {'18': 1.0, '19': 1.05, '20': 1.0, '21': 1.1, '22': 1.1, '23': 1.25, '24': 1.2, '25': 1.25, '26': 1.4, '27': 1.25}
MUL = {'Show': .25, '3D show': .25, 'Live show': .25, 'Film': .2, '4D film': .25, '4D show': .3, 'Walk-through': .55, 'Animal trail': .55,
       'Train': .45, 'Tram': .5, 'Carousel': .4, 'Play area': .7}
SIT = {'Show', '3D show', 'Live show', 'Film', '4D film', '4D show'}
DUR = {'Coaster': 4, 'Dark ride': 7, 'Boat ride': 10, 'Spinner': 3, 'Safari': 22, 'Flying ride': 7, 'Simulator': 6, 'Walk-through': 20,
       'Animal trail': 25, 'Train': 20, 'Play area': 25, '4D film': 15, 'Show': 20, 'Live show': 20, '3D show': 15, '4D show': 20, 'Film': 15,
       'Tram': 10, 'Drop ride': 4, 'River raft': 8, 'Log flume': 8, 'Go-karts': 6, 'Car ride': 6, 'Carousel': 3, '3D dark ride': 8, '3D game': 8}
mm = lambda hm: int(hm[:2]) * 60 + int(hm[3:5])
fmt = lambda m: f"{(m // 60) % 12 or 12}:{m % 60:02d} {'am' if m % 1440 < 720 else 'pm'}"
def dist(a, b):  # metres, x1.3 because paths are not straight
    dy, dx = (a['lat'] - b['lat']) * 111000, (a['lng'] - b['lng']) * 98000
    return math.hypot(dx, dy) * 1.3
THRILL = {1: 1, 2: 1.5, 3: 2}  # the family loves motion thrills (Tower of Terror, Rock 'n' Roller, Smugglers Run on 18 Dec) far more than gentle rides
MUST = {'d58d9262', 'de3309ca', '0d94ad60'}  # the family's priority rides: Kali River Rapids, Big Thunder Mountain Railroad, Winnie the Pooh. They must land on a day, so they count double and may queue longer
BIG = lambda r: r['id'][:8] in MUST or r['t'] >= 2  # rides that must land on a day, even with a long line
val = lambda r: r['k'] ** 2.2 * MUL.get(r['type'], 1) * THRILL[r['t']] * (2 if r['id'][:8] in MUST else 1) * (.6 if r.get('spill') else 1)
WET = {'d58d9262', '73cb9445'}  # Kali River Rapids, Tiana's: only once it has warmed up
# ---- live snapshot: status, wait now, hourly forecast
LIVE, SCHED = {}, {}
for pk, pid in P.items():
    for x in get(f'https://api.themeparks.wiki/v1/entity/{pid}/live')['liveData']: LIVE[x['id']] = x
    SCHED[pk] = [e for e in get(f'https://api.themeparks.wiki/v1/entity/{pid}/schedule/2026/12')['schedule']]
# ---- weather (Open-Meteo, no key): rain drives indoor picks, warmth gates the wet rides
WX = {}
try:
    w = get('https://api.open-meteo.com/v1/forecast?latitude=28.38&longitude=-81.55&hourly=temperature_2m,precipitation_probability&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=16')['hourly']
    for t, T, pp in zip(w['time'], w['temperature_2m'], w['precipitation_probability']): WX[(t[:10], int(t[11:13]))] = (T, pp or 0)
except Exception as e: print('no weather:', e)
rain = lambda date, m: WX.get((date, int(m // 60)), (75, 0))[1] >= 50
def wet_ok(date, a):  # soaking rides: warm enough, and not first thing
    if 13 * 60 <= a <= 16 * 60: return True  # the warmest hours: a thrill ride is never dropped for weather alone, bring ponchos
    return (WX[(date, int(a // 60))][0] >= 68 and a >= 11 * 60 + 30) if (date, int(a // 60)) in WX else a >= 12 * 60 + 30  # 68F: warm enough for a British family
INDOOR = SIT | {'Dark ride', 'Simulator', '3D dark ride', '3D game', 'Walk-through'}
INDOOR_IDS = {'b2260923', 'e516f303', 'e3549451'}  # Space Mountain, Rock n Roller Coaster, Cosmic Rewind: coasters under a roof
# ---- what is closed: CLOSED only means shut right now (park closed, or a ride that closes at dusk), so only REFURBISHMENT is kept in status.json
def park_open(pk):
    for e in SCHED[pk]:
        if e['type'] == 'OPERATING' and datetime.datetime.fromisoformat(e['openingTime']) <= NOW < datetime.datetime.fromisoformat(e['closingTime']): return True
    return False
PREV_ST = json.load(open('status.json')) if os.path.exists('status.json') else {}
ST = {}
for r in RIDES:
    s_ = LIVE[r['id']]['status']
    ST[r['id'][:8]] = 'REFURBISHMENT' if s_ == 'REFURBISHMENT' else 'OK'  # CLOSED only means shut right now (Safari and the trails close at dusk), so it is not remembered
def curve(r):  # {hour: wait minutes} for a ride
    x = LIVE[r['id']]
    if x.get('forecast'): return {int(f['time'][11:13]): f['waitTime'] for f in x['forecast']}
    w = x.get('queue', {}).get('STANDBY', {}).get('waitTime') or 10
    return {h: w * s for h, s in SHAPE.items()}
fcs = [{int(f['time'][11:13]): f['waitTime'] for f in x['forecast']} for x in LIVE.values() if x.get('forecast')]
hrs = sorted({h for c in fcs for h in c})
SHAPE = {h: (sum(c.get(h, 0) for c in fcs) / len(fcs)) / (max(sum(c.get(g, 0) for c in fcs) / len(fcs) for g in hrs) or 1) for h in hrs}
CUR = {r['id']: curve(r) for r in RIDES}
def wait(r, t, date, early):
    c = CUR[r['id']]; h = t / 60; lo, hi = int(h), int(h) + 1
    a, b = c.get(lo, c.get(max(c), 0) if lo > max(c) else c.get(min(c), 0)), c.get(hi, c.get(lo, 0))
    w = a + (b - a) * (h - lo)
    if early: w = max(3, 0.3 * c.get(9, w))  # Early Entry: only resort guests, short lines
    return max(3, w * CROWD[date[8:]])
def hours(pk, date):
    es = [e for e in SCHED[pk] if e['date'] == date]
    op = next(e for e in es if e['type'] == 'OPERATING')
    ee = next((e for e in es if 'Early' in (e.get('description') or '')), None)
    return (mm(ee['openingTime'][11:16]) if ee else mm(op['openingTime'][11:16])), mm(op['openingTime'][11:16]), mm(op['closingTime'][11:16])
LOW = {}
def low(r, date, pk):  # shortest line of the day for a ride while its park is open (Early Entry not counted)
    k = (r['id'], date)
    if k not in LOW: _, op, cl = hours(pk, date); LOW[k] = min(wait(r, m, date, False) for m in range(op, cl, 30))
    return LOW[k]
NOPE, OV = set(), {}  # from the app's shared settings: rides marked "not for us" (id prefixes), park changes {date: park or 'none'}
def usable(r):
    return ST.get(r['id'][:8], 'OK') == 'OK' and r['h'] <= ELYSIA_MAX_IN and not r.get('np')  # np = in the Rides list but kept off the plan (gen.py NOPLAN)  # DOWN = a breakdown right now, normally back within hours
# ---- one block of rides
LAMBDA = .12
RATE = .2  # value points a spare minute is worth, so a beam does not drop the states that still have time  # one minute of walking or waiting costs this many value points
def block(pool, t0, t1, pos, date, park, early_until, sit_ok, anchor=None, width=300):
    pool = list({r['id']: r for r in pool}.values())  # one entry per ride
    beam, best = [(0, t0, pos, ())], (0, ())
    for _ in range(14):
        nxt = {}
        for sc, t, p, seq in beam:
            for r in pool:
                if r['id'] in {x['id'] for x in seq}: continue
                a = t + dist(p, r) / 70; w = wait(r, a, date, a < early_until)
                wet_day = rain(date, a)
                if r['type'] in SIT and not (sit_ok or wet_day): continue
                if wet_day and r['type'] not in INDOOR and r['id'][:8] not in INDOOR_IDS: continue  # rain: indoor only
                if r['id'][:8] in WET and not wet_ok(date, a): continue
                if a < 10 * 60 and r['k'] < 4: continue  # the quiet first hours go to the headliners
                if w > max(90 if BIG(r) else 75 if a < 10 * 60 and r['k'] == 5 else 55 if a < 15 * 60 and r['k'] == 5 else 50 if a < 15 * 60 else 40,
                           low(r, date, park) * 1.15 if BIG(r) else 0): continue  # no queue is worth more than this; a thrill ride may queue up to 90 min (Christmas week), or near its shortest line of the day if that is longer
                end = a + w + DUR.get(r['type'], 8) + 3
                if end > t1: continue
                mean = sum(CUR[r['id']].values()) / len(CUR[r['id']]) * CROWD[date[8:]]  # going when the line is shorter than its day average is a saving
                s2 = sc + val(r) - LAMBDA * (dist(p, r) / 70 + w) + LAMBDA * max(0, mean - w)
                key = (frozenset(x['id'] for x in seq + (r,)), r['id'])
                if key not in nxt or nxt[key][0] < s2: nxt[key] = (s2, end, r, seq + (r,))
        if not nxt: break
        beam = sorted(nxt.values(), key=lambda x: -(x[0] + RATE * (t1 - x[1])))[:width]  # time left is worth keeping
        beam = [(s, t, r, q) for s, t, r, q in beam]
        for s, t, r, q in beam:
            f = s - (LAMBDA * dist(r, anchor) / 70 if anchor else 0)
            if f > best[0]: best = (f, q)
    return list(best[1])
def timeline(seq, t0, pos, date, early_until):
    t, out = t0, []
    for r in seq:
        a = t + dist(pos, r) / 70; w = wait(r, a, date, a < early_until)
        out.append((r, round(a), round(w))); t = a + w + DUR.get(r['type'], 8) + 3; pos = r
    return out, t
# ---- day plans
EVENT = {  # evening anchor per park and date: show id, minutes before it we want to be walking there (facts from days.json / show times)
    'mk': ('22b78ed9', 45), 'ep': ('3dbf1ff2', 30), 'hs': ('42328c39', 75), 'ak': ('2a55aee6', 20)}
def plan_day(date, pk, pool, early_ok=True, evening=True, rest_from=None, end_rides=None, now=None, pos0=None):  # now: minute of day when replanning the rest of today, from pos0 (the last ride ticked)
    ee, op, cl = hours(pk, date)
    gate = {'lat': PARKS[pk]['lat'], 'lng': PARKS[pk]['lng']}
    sh = {s['id']: s for s in SHOWS}
    anchor = sh[EVENT[pk][0]]
    # the queue-heavy headliner (line averages 50+ min) takes the first Early Entry slot, the only time it is short
    t_am, p_am = (ee, gate) if now is None else (max(ee, now), pos0 or gate)
    heavy = [] if now is not None else [r for r in pool if r['id'][:8] not in WET and r['type'] not in SIT and r['k'] >= 4 and sum(CUR[r['id']].values()) / len(CUR[r['id']]) * CROWD[date[8:]] >= 50 and wait(r, ee + dist(gate, r) / 70, date, True) <= 45]
    first = max(heavy, key=lambda r: sum(CUR[r['id']].values()) / len(CUR[r['id']])) if heavy else None
    am = ([first] if first else []) + block([r for r in pool if not first or r['id'] != first['id']], t_am + (round(dist(gate, first) / 70 + wait(first, ee, date, True) + DUR.get(first['type'], 8) + 3) if first else 0), 12 * 60, first or p_am, date, pk, op, False)
    tl, t = timeline(am, t_am, p_am, date, op)
    used = {r['id'] for r, _, _ in tl}
    left = [r for r in pool if r['id'] not in used]
    pm_end = end_rides or 15 * 60
    pos = tl[-1][0] if tl else p_am
    t_pm = max(13 * 60, now or 0)
    pm = block(left, t_pm, pm_end, pos, date, pk, 0, True)
    tl2, t2 = timeline(pm, t_pm, pos, date, 0)
    used |= {r['id'] for r, _, _ in tl2}
    tl3 = []
    if evening and pk != 'ak':
        left = [r for r in pool if r['id'] not in used]
        ev0 = max(16 * 60 + 40, now or 0); at = mm(sh[EVENT[pk][0]]['pref']) if False else None
        t_anchor = {'mk': 20 * 60, 'ep': 21 * 60 + 15, 'hs': 18 * 60 + 30}[pk]
        if date[8:] in ('21', '24', '25') and pk == 'ep': t_anchor = 16 * 60 + 45  # Candlelight first, fireworks after
        ev = block(left, ev0, t_anchor - EVENT[pk][1], pos if not tl2 else tl2[-1][0], date, pk, 0, True, anchor)
        tl3, _ = timeline(ev, ev0, pos if not tl2 else tl2[-1][0], date, 0)
    tl4 = []
    if evening and pk == 'hs':  # after Fantasmic the Sunset Blvd rides are quiet, Tower of Terror has its holiday projections
        used |= {r['id'] for r, _, _ in tl3}
        left = [r for r in pool if r['id'] not in used]; p0 = tl3[-1][0] if tl3 else (tl2[-1][0] if tl2 else gate)
        t4 = max(19 * 60 + 15, now or 0); l4 = block(left, t4, cl - 20, anchor, date, pk, 0, True)
        tl4, _ = timeline(l4, t4, anchor, date, 0)
    return tl + tl2 + tl3 + tl4
CTX = {}  # 'now': minute of day, set when today is replanned
BONUS = {}  # date -> ride ids that are extras: squeezed into a rest slot or after the fireworks, only if the family still has energy
AGAIN = {}  # date -> extras that are a second go on a thrill ride already ridden on the trip
def bonus(date, pk, tl, left):
    """Extra rides from what no day has taken, same distance and wait rules as the main plan, placed in the gaps (afternoon rest, late evening)."""
    cl = hours(pk, date)[2]; dn = date[8:]; gate = {'lat': PARKS[pk]['lat'], 'lng': PARKS[pk]['lng']}
    wins = {'ak': [(14 * 60 + 40, 17 * 60 + 30)], 'mk': [(15 * 60, 16 * 60 + 40), (20 * 60 + 50, cl - 20)], 'ep': [] if dn in ('21', '24', '25') else [(15 * 60, 16 * 60 + 40)], 'hs': [(15 * 60, 16 * 60 + 40)]}[pk]
    if date == TODAY and CTX.get('now') is not None: wins = [(max(a, CTX['now']), b) for a, b in wins if b > CTX['now'] + 20]  # today: only what is still ahead
    out = []
    for t0, t1 in wins:
        pos = next((r for r, a, w in reversed(tl + out) if a < t0), gate)
        seq = block(left, t0, t1, pos, date, pk, 0, True, width=150)
        got, _ = timeline(seq, t0, pos, date, 0); out += got
        left = [r for r in left if r['id'] not in {x['id'] for x in seq}]
    return out
def steps(date, pk, tl, base):
    bon = BONUS.get(date, set()); ex = [x for x in tl if x[0]['id'][:8] in bon]; tl = [x for x in tl if x[0]['id'][:8] not in bon]
    am = [x for x in tl if x[1] < 12 * 60]; pm = [x for x in tl if 12 * 60 <= x[1] < 15 * 60 + 30]; ev = [x for x in tl if 15 * 60 + 30 <= x[1] < 19 * 60]; late = [x for x in tl if x[1] >= 19 * 60]
    ag = AGAIN.get(date, set()); nm = lambda r: r['name'] + (' again' if r['id'][:8] in ag else '')
    ee = hours(pk, date)[0]; j = lambda xs: ', '.join(f"{nm(r)} (about {w} min wait)" if w >= 15 else nm(r) for r, _, w in xs)
    out = []
    h = [m for m in range(ee * 0 + hours(pk, date)[1], hours(pk, date)[2], 60) if rain(date, m)]
    if h: out.append(f"Rain likely around {fmt(h[0] // 60 * 60)} to {fmt(h[-1] // 60 * 60 + 60)} (up to {max(WX[(date, m // 60)][1] for m in h)}%). The plan puts indoor rides then. Bring ponchos")
    if am: out.append(f"{'Early Entry ' if ee < hours(pk, date)[1] and am[0][1] < hours(pk, date)[1] else 'From '}{fmt(am[0][1])}. Rides in this order: {j(am)}")
    if pm: out.append(f"After lunch, slow down: {j(pm)}, then a show or a rest")
    if ev: out.append(f"Evening, before the show: {j(ev)}")
    if late: out.append((f"After Fantasmic, the Sunset Boulevard lines are short: " if pk == 'hs' else "Late evening, after the show: ") + j(late))
    if not tl: out.append('Catch-up day: every ride is already on an earlier day. Anything missed comes back here after the next morning refresh. Otherwise a free day for the pool or a favourite you want again')
    ll = [x for x in sorted(tl, key=lambda x: (-x[2], x[1])) if date in LL_DAYS and x[2] >= 20 and 'RETURN_TIME' in LIVE[x[0]['id']].get('queue', {})][:3]
    if ll: out.insert(0, 'Lightning Lane Multi Pass: in the Disney app, book ' + ', '.join(f"{nm(r)} (arrival near {fmt(a)})" for r, a, w in ll) + '. After riding one, book the next ride marked Lightning Lane below. TRON and Seven Dwarfs Mine Train are not in the pass: standby')
    if ex: out.append(f"Only if there is energy left, a few extra rides: {j(ex)}")
    return out + base
# ---- which park on which day: each park twice, the two days side by side, unless that costs us a big event or a short party-night day
DAY_LIST = [f'2026-12-{d}' for d in range(18, 27)]  # 26 is a full park day since a day went to Disney Springs
GROUP = 6      # hours-equivalent bonus for each pair of back-to-back days in the same park (the family asked for parks grouped)
CANDLE = 3     # EPCOT Candlelight Processional nights (21, 24, 25): a visit that lands on one is worth this much
def day_quality(pk, date):  # useful hours that day, scaled down by the crowd, plus the event bonus
    ee, op, cl = hours(pk, date)
    q = (min(cl, 22 * 60) - ee) / 60 / CROWD[date[8:]]
    if pk == 'ep' and date[8:] in ('21', '24', '25'): q += CANDLE
    if pk == 'mk' and cl < 19 * 60: q -= 20  # Magic Kingdom shuts at 6pm for the Christmas party: no fireworks, no evening
    if warm(date): q += WETQ * sum(r['park'] == pk and r['id'][:8] in WET and r['id'] not in DONE for r in RIDES)  # Kali River Rapids or Tiana's still to ride: a warm day for that park
    return q
WETQ = 2; DONE = set()  # DONE: rides already ridden, set by main()
warm = lambda date: (date, 12) not in WX or any(WX[(date, h)][0] >= 68 for h in range(12, 17) if (date, h) in WX)
def park_order(days, frm, ov={}):
    D = {d['date']: d for d in days}
    past = [D[d].get('park') for d in DAY_LIST if d < frm]
    forced = {d: ov[d] for d in DAY_LIST if d >= frm and d in ov}  # days the family changed in the app ('none' = no park)
    future = [d for d in DAY_LIST if d >= frm and d not in forced]
    need = {pk: max(0, 2 - past.count(pk) - list(forced.values()).count(pk)) for pk in P}
    best = None
    for combo in itertools.product(P, repeat=len(future)):
        extra = sum(max(0, combo.count(pk) - need[pk]) for pk in P)  # a third visit only when the forced days leave no other way
        if extra and sum(need.values()) >= len(future): continue
        pick = {**forced, **dict(zip(future, combo))}
        seq = [x for x in ([past[-1]] if past else []) + [pick[d] for d in DAY_LIST if d >= frm] if x != 'none']  # a day off between two days in one park still keeps them together
        sc = sum(day_quality(pk, d) for pk, d in zip(combo, future)) + GROUP * sum(a == b for a, b in zip(seq, seq[1:])) - 50 * extra
        if best is None or sc > best[0]: best = (sc, combo)
    pick = {**forced, **dict(zip(future, best[1]))}
    print('park order:', [(d[8:], pick[d]) for d in sorted(pick)], round(best[0], 1))
    return [(d, pick[d]) for d in sorted(pick) if pick[d] != 'none']
def main():
    if FROM > '2026-12-27': print('trip is over, nothing to plan'); return
    days = json.load(open('days.json'))
    D = {d['date']: d for d in days}
    GEN = re.compile(r'^(Lightning Lane|Early Entry|From \d|After lunch, slow down|Evening, before the show|After Fantasmic|Rain likely|Late evening, after the show|Only if there is energy|Catch-up day)')
    for d in days:
        if d['date'] >= FROM: d['steps'] = [x for x in d['steps'] if not GEN.match(x)]  # makes a rerun give the same result; lived days keep their text
    KV, log = {}, []
    frozen = {k for d in days if d['date'] < FROM for k in d.get('rides', []) + d.get('shows', [])}  # no tick data: assume lived days went as planned
    try:  # what we really rode, ticked in the app and kept by the trip-ticks Worker; rides missed on past days go back into the pool
        st = json.load(urllib.request.urlopen(urllib.request.Request(os.environ.get('TICKS_URL', 'https://trip-ticks.nikunj-sap.workers.dev/ticks'), headers={'User-Agent': 'trip-replan'})))  # Cloudflare refuses urllib's default agent
        log, KV = st['log'], st.get('kv', {})
        frozen = {e['id'][:8] for e in log if e['t'] >= 1797483600000}  # 17 Dec 2026 00:00 Orlando, earlier ticks were tests
        print('ticks:', len(log), 'rides ridden on the trip:', len(frozen))
    except Exception as e: print('no ticks, assuming past days went as planned:', e)
    # shared settings from the app: rides marked "not for us", and park changes for a day
    NOPE.update(k[5:13] for k, x in KV.items() if k.startswith('nope:') and x.get('v'))
    OV.update({k[5:]: x['v'] for k, x in KV.items() if k.startswith('park:') and x.get('v') in (*P, 'none') and FROM <= k[5:] <= '2026-12-27'})
    OV.setdefault(OFF, 'none')
    for d_ in LL_DAYS: OV.setdefault(d_, 'mk')  # a park picked in the app still wins
    print('not for us:', sorted(NOPE), 'park changes:', OV)
    rode = {r['id'] for r in RIDES if r['id'][:8] in frozen}
    done = set(rode)
    allp = {pk: [r for r in RIDES if r['park'] == pk and usable(r) and r['id'][:8] not in NOPE] for pk in P}
    TP = None  # today's park when its remaining rides are replanned from now
    pk_t = D.get(TODAY, {}).get('park')
    if INTRADAY and TODAY in DAY_LIST and TODAY not in (OFF, '2026-12-27') and pk_t:
        R8 = {r['id'][:8]: r for r in RIDES}; tz = zoneinfo.ZoneInfo('America/New_York'); ee_t = hours(pk_t, TODAY)[0]
        tk = {}  # ride id (8) -> minute of day it was ticked today
        for e in sorted(log, key=lambda e: e['t']):
            t_ = datetime.datetime.fromtimestamp(e['t'] / 1000, tz)
            if t_.strftime('%Y-%m-%d') == TODAY and e['id'][:8] in R8 and R8[e['id'][:8]]['park'] == pk_t: tk[e['id'][:8]] = (t_.hour * 60 + t_.minute, R8[e['id'][:8]])
        pos0 = max(tk.values(), key=lambda x: x[0])[1] if tk else None  # we are at the ride ticked last
        t_now = NOW.hour * 60 + NOW.minute; CTX['now'] = t_now
        kept = [(R8[k], max(ee_t, tk[k][0]), 0) for k in D[TODAY]['rides'] if k in tk]  # planned rides already ridden today stay in the list, at the time they were ticked
        cand = [r for r in allp[pk_t] if r['id'][:8] in D[TODAY]['rides'] and r['id'][:8] not in D[TODAY].get('bonus', []) and r['id'] not in rode]  # what was planned for today and is not ridden yet
        tl_t = plan_day(TODAY, pk_t, cand, now=t_now, pos0=pos0, **(dict(end_rides=14 * 60 + 30) if pk_t == 'ak' else {}))
        if kept or tl_t:
            TP = sorted(kept + tl_t, key=lambda x: x[1]); done |= {r['id'] for r, _, _ in tl_t}
            print('today replanned from', fmt(t_now), 'after', pos0['name'] if pos0 else 'the gate', ':', [(r['name'][:22], fmt(a)) for r, a, _ in tl_t])
    if TP is None and INTRADAY and TODAY in D:  # nothing to replan: today's rides still ahead stay on today; one whose time passed over an hour ago without a tick goes back into the pool
        t_now = NOW.hour * 60 + NOW.minute
        ahead = {k for k, t in D[TODAY].get('at', {}).items() if mm(t) >= t_now - 60}
        done |= {r['id'] for r in RIDES if r['id'][:8] in ahead}
        print('today still ahead:', sorted(ahead))
    pools = {pk: [r for r in allp[pk] if r['id'] not in done] for pk in P}
    DONE.update(rode)
    tmr = (NOW + datetime.timedelta(days=1)).strftime('%Y-%m-%d')
    lock = {d: D[d]['park'] for d in (TODAY, tmr) if d in D and d >= FROM and D[d].get('park') and (d == TODAY or NOW.hour >= 18)}  # the family has already seen which park, so it does not flip overnight
    sched = park_order(days, FROM, {d: v for d, v in {**lock, **OV}.items() if d in DAY_LIST})
    res, byp = {}, {}
    for d, pk in sched: byp.setdefault(pk, []).append(d)
    for pk, ds in byp.items():
        pool = pools[pk]; kw = dict(end_rides=14 * 60 + 30) if pk == 'ak' else {}
        n = len(ds)
        if n == 1: res[ds[0]] = plan_day(ds[0], pk, pool, **kw); continue
        big = [r for r in pool if r['type'] not in SIT]
        a, b = max(itertools.combinations(big, 2), key=lambda x: dist(*x))
        order = sorted(pool, key=lambda r: dist(a, r) - dist(b, r)); tot_v, acc, parts = sum(val(r) for r in pool), 0, [[] for _ in ds]
        for r in order:  # split the park along its longest axis into one share per day, equal in value
            parts[min(int(acc / tot_v * n), n - 1)].append(r); acc += val(r)
        best = None
        for dord in (itertools.permutations(ds) if n == 2 else [ds]):  # three or more days: in date order, so a second go only follows the first
            for ch in (itertools.permutations(parts) if n == 2 else [[pool] + [[] for _ in ds[1:]]]):  # three or more days: each day takes what the one before left (new rides early), later days add second goes
                out, carry, seen = {}, [], {}  # carry: what an earlier day could not fit, it moves on; seen: rides planned on an earlier day
                for dd, P1 in zip(dord, ch):
                    again = [dict(r, spill=1) for r in seen.values() if r['t'] >= 2] if n > 2 else []  # three days in one park: later days get second goes on the earlier days' thrill rides
                    out[dd] = plan_day(dd, pk, P1 + carry + again, **kw)
                    u = {r['id'] for r, _, _ in out[dd]}; carry = [r for r in P1 + carry if r['id'] not in u]
                    seen.update({r['id']: r for r, _, _ in out[dd] if not r.get('spill')})
                tot = sum(val(r) for tl in out.values() for r, _, _ in tl)
                if best is None or tot > best[0]: best = (tot, out)
        for dd, tl in best[1].items(): AGAIN[dd] = {r['id'][:8] for r, _, _ in tl if r.get('spill')}
        res.update(best[1])
    done |= {r['id'] for tl in res.values() for r, _, _ in tl}
    if TP: res[TODAY] = TP; sched.insert(0, (TODAY, pk_t))  # after the other days, so they never see today's rides as free
    for date, pk in sched:  # extras for each day, only from rides no day has taken
        again = [dict(r, spill=1) for r in allp[pk] if r['id'] in rode and r['t'] >= 2]  # a second go on a thrill ride we already rode, worth a bit less than a new ride
        ex = bonus(date, pk, res[date], [r for r in allp[pk] if r['id'] not in done and r['id'] not in {x['id'] for x, _, _ in res[date]}] + [r for r in again if r['id'] not in {x['id'] for x, _, _ in res[date]}])  # not a second go on a ride already in this day's list
        AGAIN[date] = AGAIN.get(date, set()) | {r['id'][:8] for r, _, _ in ex if r['id'] in rode}
        BONUS[date] = {r['id'][:8] for r, _, _ in ex}; res[date] = sorted(res[date] + ex, key=lambda x: x[1]); done |= {r['id'] for r, _, _ in ex}
    # 27 Dec: leave Disney by 16:30; EPCOT morning only
    p27 = OV.get('2026-12-27', 'ep')
    if '2026-12-27' >= FROM and p27 != 'none':
        left = [r for r in pools[p27] if r['id'] not in done]
        ee, op, cl = hours(p27, '2026-12-27'); gate = {'lat': PARKS[p27]['lat'], 'lng': PARKS[p27]['lng']}
        again = [dict(r, spill=1) for r in allp[p27] if r['id'] in rode and r['t'] >= 2]  # last morning: second goes on the thrill rides we loved
        res['2026-12-27'] = plan_day('2026-12-27', p27, left + again, evening=False, end_rides=13 * 60)  # from Early Entry to noon: the heavy headliner not ridden yet (Cosmic Rewind) goes first, while its line is short
        AGAIN['2026-12-27'] = {r['id'][:8] for r, _, _ in res['2026-12-27'] if r['id'] in rode}
        sched.append(('2026-12-27', p27))
    for date, v in OV.items():  # a day changed to no park: a rest day, nothing planned
        if v == 'none' and date == OFF: D[date].update(springs(date)); continue
        if v == 'none':
            d = D[date]; keep = [x for x in d['steps'] if re.search(r'Check out|VS92|Leave Disney', x)]
            d.update(park=None, rides=[], bonus=[], at={}, shows=[], xmas=[], food=[], title='Rest day', steps=keep + ['Rest day, no park planned. The pool, the resort or Disney Springs'])
    for date, pk in sched:
        d, tl = D[date], res[date]
        d['park'] = pk
        n = [x for x in days if x.get('park') == pk and x['date'] <= date]
        d['rides'] = [r['id'][:8] for r, _, _ in tl]
        d['bonus'] = sorted(BONUS.get(date, ())); d['again'] = sorted(AGAIN.get(date, ())); d.pop('travel', None)
        d['ll'] = [r['id'][:8] for r, a, w in sorted(tl, key=lambda x: (-x[2], x[1])) if date in LL_DAYS and r['id'][:8] not in BONUS.get(date, ()) and w >= 20 and 'RETURN_TIME' in LIVE[r['id']].get('queue', {})]  # Lightning Lane order: biggest standby wait saved first; the app shows the first 3 not yet ridden, then the next one
        d['at'] = {r['id'][:8]: f"{a // 60:02d}:{a % 60:02d}" for r, a, _ in tl}
        if date != TODAY: d['title'] = f"{NAME[pk]}, visit {len(n)}: {tl[0][0]['name'].split(' - ')[0]} first" if tl else NAME[pk]
        if not tl: print('WARNING: no rides left for', date)
        base = [x for x in d['steps'] if re.search(r'Leave|leave|Check out|VS92|Midday|break|pool|bags|hotel', x)] if date != '2026-12-27' else d['steps']
        g = steps(date, pk, tl, [])
        if date != '2026-12-27':  # commute, meals, shows and Christmas extras all follow from this park and ride order
            ee_, op_, cl_ = hours(pk, date)
            x = extras.build(date, pk, [y for y in tl if y[0]['id'][:8] not in BONUS.get(date, ())], ee_, op_, cl_, PARKS, FOOD, SHOWS, dist, fmt, frozen)
            d['steps'] = x['head'] + g + x['tail']; d['food'], d['shows'], d['xmas'] = x['food'], x['shows'], x['xmas']
        else: d['steps'] = base[:1] + g + base[1:]
        print(date, pk, [(r['name'][:22], fmt(a), w) for r, a, w in tl])
    placed = {k for d in days if d['date'] >= FROM for k in d.get('rides', [])}
    MISSING.extend(r['name'].split(' - ')[0] for pk in P for r in allp[pk] if r['t'] >= 2 and r['id'] not in done | rode and r['id'][:8] not in placed)
    if MISSING: print('WARNING: thrill rides on no day:', MISSING)
    json.dump(days, open('days.json', 'w'), indent=1, ensure_ascii=False)
    notes(sched)
MISSING = []  # thrill rides no day could fit (weather, closures): named in the plan notes so nobody wonders where they went
def springs(date):
    """The day off: pool at the hotel in the warmest hours, then Disney Springs for Santa, the Christmas Tree Stroll and the snowfall after dark.
    Facts: disneysprings.com (Santa near Disney's Pin Traders with a virtual queue, to 24 Dec), the 2026 tree stroll and snowfall guides. Times are about."""
    hot = [WX[(date, h)] for h in range(11, 15) if (date, h) in WX]
    wx = f" Forecast about {round((max(t for t, _ in hot) - 32) * 5 / 9)}°C" + (f", rain up to {max(p for _, p in hot)}%: if it rains, swap and do Disney Springs first" if max(p for _, p in hot) >= 50 else ", the warmest part of the day") if hot else ''
    return dict(park=None, rides=[], bonus=[], again=[], at={}, shows=[], title='Disney Springs and pool day', steps=[
        'No alarm today: sleep in. Breakfast at Centertown Market, the hotel food court',
        f'About 10:30 am to 2:30 pm: swim at the hotel. The main pool at Old Port Royale has the pirate fort and water slides.{wx}',
        'Lunch at Centertown Market, then showers and change',
        'About 3 pm: free Disney bus from the hotel to Disney Springs (about 20 min)',
        "As soon as you arrive, join Santa's virtual queue (Disney Springs page: near Disney's Pin Traders, Marketplace side, until 24 Dec, subject to availability). Today beats tomorrow, his last day",
        'Christmas Tree Stroll: pick up the free sticker map (The LEGO Store is one of the pick-up shops), find the themed trees, new this year Bluey and Monsters, Inc., and hand it in for a prize. About 1 to 2 hours',
        'Shopping: World of Disney for souvenirs, The LEGO Store, the Hallmark Holiday Pop-Up',
        'After sunset (about 5:30 pm): snow falls round the Town Center Christmas tree about every half hour. The trees are lit too',
        'Dinner at Disney Springs, or back at Centertown Market, which always takes the meal credit',
        'Bus back to the hotel by about 8:30 pm. Early night: tomorrow is a park day'],
        xmas=['Santa at Disney Springs, last day 24 Dec: join the virtual queue when you get there',
              'Christmas Tree Stroll, free, with a sticker map and a prize',
              'Snowfall round the Town Center tree after dark, about every half hour',
              'Holiday live music and roaming entertainment round Disney Springs'],
        food=[['Breakfast, when you wake', 'Centertown Market, the hotel food court. Uses a meal credit', []],
              ['Lunch, about 1pm', 'Centertown Market, near the pool', []],
              ['Dinner, about 6:30', 'Disney Springs (ask whether they take the meal credit) or Centertown Market back at the hotel', []]],
        travel=[['Take', 'Free Disney bus from Caribbean Beach to Disney Springs'], ['Time', 'About 20 min'], ['Back', 'From the Caribbean Beach stop at the Disney Springs bus station']])
def notes(sched):
    """What changed since the last run, for the line under the plan: reopened/closed rides, new events, changed hours, rain."""
    ns, names = [], {r['id'][:8]: r['name'].split(' - ')[0] for r in RIDES}
    for k, v in ST.items():
        was = PREV_ST.get(k)
        if was and was != v: ns.append(f"{names[k]} is now {'open again' if v == 'OK' else 'closed, taken out of the plan'}")
    ev, old = {}, json.load(open('events.json')) if os.path.exists('events.json') else {}
    for pk in P:
        for e in SCHED[pk]:
            if '2026-12-17' <= e['date'] <= '2026-12-27': ev[f"{NAME[pk]}|{e['date']}|{e['type']}|{e.get('description') or ''}"] = f"{e['openingTime'][11:16]}-{e['closingTime'][11:16]}"
    if old:
        for k, v in ev.items():
            pk, dt, ty, ds = k.split('|')
            if k not in old: ns.append(f"New at {pk} on {dt[8:]} Dec: {ds or ty.lower().replace('_', ' ')} {v}")
            elif old[k] != v: ns.append(f"{pk} hours on {dt[8:]} Dec changed to {v}")
    json.dump(ev, open('events.json', 'w'), indent=0)
    json.dump(ST, open('status.json', 'w'), indent=0, sort_keys=True)
    wet = sorted({d[8:] for (d, h), (T, p) in WX.items() if d >= FROM and d <= '2026-12-27' and p >= 60 and 9 <= h <= 20})
    if wet: ns.append(f"Rain likely on {', '.join(wet)} Dec, the plan favours indoor rides at those times")
    if MISSING: ns.insert(0, f"No day left that fits {', '.join(MISSING)}. Ride it if you pass by with a short line, or switch a day's park in the app")
    json.dump({'at': NOW.strftime('%Y-%m-%d %H:%M'), 'from': FROM, 'notes': ns[:6], 'nope': sorted(NOPE), 'park': OV}, open('meta.json', 'w'), indent=0)
    print('notes:', ns)
if __name__ == '__main__': main()
