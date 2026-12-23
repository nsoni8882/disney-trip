"""Consistency checks for the plan. Run: python3 tools/test_trip.py (the morning job runs it before publishing).
Fails when a day's park, rides, food, shows, Christmas extras, commute or times do not match each other, so a plan change that
forgets to recalculate something cannot ship."""
import json, re, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
days = json.load(open('days.json')); PK = json.load(open('parks.json')); FACTS = json.load(open('parkfacts.json'))
src = open('../data.js').read()
J = lambda n, nxt: json.loads(re.search(rf'const {n}=(.*?);\n(?:const {nxt}|$)', src, re.S).group(1))
RIDES, FOOD, SHOWS, DAYS = J('RIDES', 'FOOD'), J('FOOD', 'SHOWS'), J('SHOWS', 'DAYS'), J('DAYS', 'PLAN_META')
RID = {r['id'][:8]: r for r in RIDES}; FD = {f['id']: f for f in FOOD}; SH = {s['id']: s for s in SHOWS}
EV = json.load(open('events.json')) if os.path.exists('events.json') else {}
META = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
OV, NOPE = META.get('park', {}), set(META.get('nope', []))  # the family's own changes in the app (park for a day, "not for us")
NAME = {'mk': 'Magic Kingdom', 'ep': 'EPCOT', 'hs': 'Hollywood Studios', 'ak': 'Animal Kingdom'}
ONLY = {'Fantasmic': 'hs', 'Luminous': 'ep', 'Candlelight': 'ep', 'Happily Ever After': 'mk', 'Tree of Life': 'ak', 'Tower of Terror': 'hs', 'Merry Menagerie': 'ak'}
mm = lambda t: int(t[:2]) * 60 + int(t[3:5])
bad = []
def chk(ok, msg):
    if not ok: bad.append(msg)
trip = [d for d in days if d['date'] >= '2026-12-18']
chk([d['date'] for d in trip] == [f'2026-12-{n}' for n in range(18, 28)], 'days 18 to 27 missing or out of order')
for d in trip:
    dt, pk = d['date'], d.get('park'); tag = f"{dt[8:]} {pk}"
    chk(len(set(d['steps'])) == len(d['steps']), f'{tag}: a step is listed twice')
    if OV.get(dt) == 'none': chk(pk is None and not d['rides'], f'{tag}: changed to no park in the app but still has a park'); continue
    if OV.get(dt): chk(pk == OV[dt], f'{tag}: changed to {OV[dt]} in the app but planned as {pk}')
    chk(pk in PK, f'{tag}: unknown park'); 
    if pk not in PK: continue
    chk(len(d['rides']) > 0 or dt >= '2026-12-26', f'{tag}: no rides')  # 26 and 27 are catch-up days: empty until a ride is missed
    chk(len(set(d['rides'])) == len(d['rides']), f'{tag}: a ride appears twice')
    chk(set(d.get('bonus', [])) <= set(d['rides']), f'{tag}: an extra ride is not in the ride list')
    chk(set(d.get('ll', [])) <= set(d['rides']) - set(d.get('bonus', [])), f'{tag}: a Lightning Lane ride is not a planned ride')
    chk(set(d['at']) == set(d['rides']), f'{tag}: planned times do not match the ride list')
    for k in d['rides']: chk(k in RID and RID[k]['park'] == pk, f'{tag}: ride {k} is not in {pk}')
    # times: in order, inside park hours
    ts = [mm(d['at'][k]) for k in d['rides']]
    chk(ts == sorted(ts), f'{tag}: ride times not in order')
    op = [(e.split('-')) for k, e in EV.items() if k.startswith(f"{NAME[pk]}|{dt}|OPERATING")]
    ee = [(e.split('-')) for k, e in EV.items() if k.startswith(f"{NAME[pk]}|{dt}|TICKETED_EVENT|Early Entry")]
    if op and ts:
        chk(ts[0] >= mm((ee or op)[0][0]) - 5, f'{tag}: first ride {d["at"][d["rides"][0]]} is before the park opens')
        chk(ts[-1] <= mm(op[0][1]) + 5, f'{tag}: last ride starts after the park closes')
    # food, shows belong to the park
    for f in d['food']:
        for i in f[2]: chk(i in FD and FD[i]['park'] == pk, f'{tag}: food {i} ({f[0]}) is not in {pk}')
    ids = [i for f in d['food'] for i in f[2]]; chk(len(ids) == len(set(ids)), f'{tag}: the same place is suggested twice')
    for i in d['shows']:
        chk(i in SH and SH[i]['park'] == pk, f'{tag}: show {i} is not in {pk}')
        chk(int(dt[8:]) in FACTS['showDays'].get(i, [int(dt[8:])]), f'{tag}: show {i} is not on that date')
    # text names things from this park only
    text = ' '.join(d['steps'] + d['xmas'] + [f[1] for f in d['food']])
    for word, owner in ONLY.items():
        if word in text and owner != pk and not (dt == '2026-12-22' and word == 'Magic Kingdom'): chk(False, f'{tag}: mentions {word}, which belongs to {owner}')
    for other in NAME:
        if other != pk and NAME[other] in ' '.join(d['steps'] + [f[1] for f in d['food']]) and not (dt == '2026-12-22' and other == 'mk'): chk(False, f'{tag}: text names {NAME[other]}')
    for k, r in RID.items():
        if r['park'] != pk and r['name'].split(' - ')[0] in ' '.join(d['steps']): chk(False, f'{tag}: steps name {r["name"]} from {r["park"]}')
    # commute line first, and it is this park's way in
    if dt != '2026-12-27': chk(d['steps'] and d['steps'][0].startswith('Leave the hotel') and PK[pk]['go'] in d['steps'][0], f'{tag}: first step is not this park\'s commute')
    chk(d['title'].startswith(NAME[pk]), f'{tag}: title says {d["title"][:25]}')
    chk(any(f[0].startswith('Lunch') for f in d['food']), f'{tag}: no lunch')
    if pk == 'ep' and dt[8:] in ('21', '24', '25'): chk(any('Candlelight' in s for s in d['steps']), f'{tag}: Candlelight day has no Candlelight step')
    chk(sum('Candlelight' in x for x in d['xmas']) == (1 if pk == 'ep' and int(dt[8:]) in (21, 24, 25) else 0), f'{tag}: Candlelight listed on the wrong days')
# no ride on two days, and the priority rides (Kali River Rapids, Big Thunder, Winnie the Pooh) are all planned
ahead = [d for d in trip if d['date'] >= META.get('from', '2026-12-18')]  # a ride missed on a lived day comes back on a later one
allr = [k for d in ahead for k in d['rides'] if k not in d.get('again', [])]  # a second go on a ride we loved may repeat
chk(len(allr) == len(set(allr)), 'a ride is listed on more than one day: ' + ', '.join(sorted({RID[k]['name'] for k in allr if allr.count(k) > 1})))
for k in {'d58d9262', 'de3309ca', '0d94ad60'} - NOPE: chk(any(k in d['rides'] for d in trip), f'priority ride {RID[k]["name"]} is not on any day')
# every park twice, each park's days side by side unless a visit is the catch-up (26) or the last morning (27)
grid = [d for d in trip if d['date'] <= '2026-12-25']
chk(not any(k in NOPE for k in allr), 'a ride marked "not for us" is still planned')
for pk in PK if not OV else []:  # park changes made in the app may break the two-days-side-by-side pattern on purpose
    ds = [int(d['date'][8:]) for d in grid if d['park'] == pk]
    chk(len(ds) == 2 and ds[1] - ds[0] == 1, f'{pk}: days {ds} are not two days side by side')
# the app's copy (data.js) is the same plan
for d in trip:
    a = next(x for x in DAYS if x['date'] == d['date'])
    chk(a['park'] == d['park'] and [r[:8] for r in a['rides']] == d['rides'] and a['steps'] == d['steps'], f"{d['date'][8:]}: data.js is out of date, run gen.py")
if bad: print('FAILED:'); [print(' -', b) for b in bad]; sys.exit(1)
print('ok:', len(trip), 'days consistent')
