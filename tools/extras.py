"""Everything on a day that depends on its park and ride timeline: food, shows, Christmas extras, commute and rest lines.
plan.py calls build() for every replanned day, so changing the plan recalculates all of it. Meals sit near where the ride order puts us at that time."""
import json, re
FACTS = json.load(open('parkfacts.json'))
mm = lambda hm: int(hm[:2]) * 60 + int(hm[3:5])
def commute(PARKS, pk):  # minutes door to gate, from parks.json
    m = re.search(r'(\d+) min door to gate', ' '.join(x[1] for x in PARKS[pk]['how']))
    return int(m.group(1)) if m else 40
def near(items, pos, n, dist, used, within=400):  # nearest n not already used for another meal today; at least 2 if the park has them
    xs = [f for f in sorted(items, key=lambda f: dist(pos, f)) if f['id'] not in used]
    out = [f['id'] for f in xs if dist(pos, f) <= within][:n]
    out += [f['id'] for f in xs if f['id'] not in out][:max(0, min(n, 2) - len(out))]
    used.update(out); return out
def where(tl, t, gate):  # where the ride order has us at minute t
    p = gate
    for r, a, w in tl:
        if a <= t: p = r
    return p
def build(date, pk, tl, ee, op, cl, PARKS, FOOD, SHOWS, dist, fmt, seen=frozenset()):  # seen: ids ticked on the trip (rides and shows)
    dn = int(date[8:]); gate = {'lat': PARKS[pk]['lat'], 'lng': PARKS[pk]['lng']}
    fd = [f for f in FOOD if f['park'] == pk]; q = [f for f in fd if f['kind'] == 'q']; s = [f for f in fd if f['kind'] == 's']
    sh = {x['id']: x for x in SHOWS}
    busy = dn in (25, 26)
    leave = ee - commute(PARKS, pk)
    anchor = {'mk': '22b78ed9', 'ep': '3dbf1ff2', 'hs': '42328c39'}.get(pk)
    used = set()
    evening = pk != 'ak'  # same rule plan.py uses for its evening block
    candle = pk == 'ep' and dn in (21, 24, 25)
    # ---- food
    food = [[f"Breakfast, {fmt(leave - 30)[:-3]}", f"Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at {fmt(leave)[:-3]} for Early Entry at {fmt(ee)[:-3]}" if ee < op else f"Hotel food court (Centertown Market) or groceries from the room. Leave at {fmt(leave)[:-3]}, the park opens at {fmt(op)[:-3]}", []]]
    p = where(tl, 10 * 60, gate)
    food.append(["Snack, about 10am", f"Near {p['name'].split(' - ')[0]}" if p is not gate else 'Near the entrance', near(s or q, p, 2, dist, used)])
    lt = 11 * 60 if busy else 11 * 60 + 30
    p = where(tl, lt, gate)
    food.append([f"Lunch, {fmt(lt)[:-3]}", ("Busiest week of the year, so eat early or after 1:30pm. " if busy else "Eat before the noon rush. ") + (f"Near {p['name'].split(' - ')[0]}" if p is not gate else 'Near the entrance'), near(q, p, 3, dist, used)])
    ap = sh.get(anchor)
    if evening and ap:
        dt = 17 * 60 + 45 if candle else 17 * 60
        food.append([f"Dinner, {fmt(dt)[:-3]}", ('After Candlelight, which ends about 5:30. ' if candle else f"Before {ap['name']}. ") + 'Counter service takes a meal credit', near(q, ap, 3, dist, used, 600)])
        if pk in ('mk', 'ep'): food.append(['Treat before the fireworks', 'Eat it on the way to the viewing spot', near(s, ap, 2, dist, used, 500)])
    else:
        food.append(["Dinner, 5:30", "Rest first. Hotel food court, or a counter-service place at Disney Springs. Centertown Market uses a meal credit", []])
    # ---- shows (this park's, within hours and valid that date), anchor kept, time order
    ok = [x for x in SHOWS if x['park'] == pk and dn in FACTS['showDays'].get(x['id'], [dn]) and ee - 30 <= mm(x['pref']) <= cl
          and (x['id'] not in seen or x['id'] == anchor)]  # a show already watched is not suggested again; the evening spectacular stays, the day is timed round it
    ok.sort(key=lambda x: x['pref']); keep = [x for x in ok if x['id'] == anchor] + [x for x in ok if x['id'] != anchor]
    shows = [x['id'] for x in sorted(keep[:6], key=lambda x: x['pref'])]
    # ---- Christmas extras
    xmas = [x['t'] for x in FACTS[pk]['xmas'] if dn in x.get('days', [dn])]
    if pk == 'hs': xmas.append(f"Hollywood Studios is open to {fmt(cl)} tonight" + (' (no Jollywood party)' if cl >= 20 * 60 else ', it closes early for the Jollywood Nights party'))
    # ---- commute and rest lines
    head = [f"Leave the hotel at {fmt(leave)}: {PARKS[pk]['go']}"]
    end = max((a + w + 8 for _, a, w in tl), default=ee)
    tail = []
    if evening:
        tail.append("A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break")
        if candle: tail.append("Candlelight Processional at 4:45 pm: join the queue about an hour before")
        if ap: tail.append(f"{ap['name']} at {fmt(mm(ap['pref']))}: be in place about 45 min early")
    else:
        tail.append(f"Leave by about {fmt(max(end, 13 * 60))} for the pool and a rest, early dinner at the hotel")
    tail += FACTS['dateNotes'].get(date, [])
    return dict(food=food, shows=shows, xmas=xmas, head=head, tail=tail)
