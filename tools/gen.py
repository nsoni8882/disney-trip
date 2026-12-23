import json,urllib.request,os,datetime
os.chdir(os.path.dirname(os.path.abspath(__file__)))
P={'mk':'75ea578a-adc8-4116-a54d-dccb60765ef9','ep':'47f90d2c-e191-4239-a466-5892ef59a88b','hs':'288747d1-8b4f-4a64-867e-ea7c9b27bad8','ak':'1c84a229-8862-4648-9c71-378ddd2c7693'}
# prefix: (min height inches, thrill 1-3, kid priority 1-5, note)
C={
# Magic Kingdom
'9d4d5229':(38,2,5,'Family coaster. Queue builds fast, go first'),
'86a41273':(0,1,5,'Short ride, long queue all day. Go early or late'),
'5a43d1a7':(48,3,5,'Fast launch coaster. Elysia just makes 48in'),
'b2260923':(44,3,5,'Coaster in the dark'),
'de3309ca':(40,2,5,'Priority ride. Runaway mine train, great for both kids'),
'73cb9445':(40,2,5,'Log flume with a big drop. You will get wet'),
'352feb94':(0,1,5,'Boat ride, one small drop'),
'2551a77d':(0,1,4,'Spooky but gentle'),
'796b0a25':(0,1,3,'Jungle Cruise in its Christmas version'),
'0d94ad60':(0,1,4,'Priority ride. Pooh and friends'),
'f5aad2d4':(0,1,2,'Boat ride, fast moving queue'),
'7c5e1e02':(0,1,3,'3D film, good sit down'),
'72c7343a':(0,1,5,'Laser shooting, compete for the high score'),
'ffcfeaa2':(0,1,3,'Hardly any wait, a nice rest'),
'f163ddcd':(32,1,3,'Under 54in, so an adult rides with each child'),
'd9d12438':(0,1,2,''),
'e8f0b426':(0,1,3,'Comedy show, good sit down'),
'6fd1e225':(0,1,2,'Show, good sit down'),
'0f57cecf':(0,1,2,'Show, good sit down'),
'30fe3c64':(0,1,2,'Walk-through, lots of stairs'),
'e39b831b':(0,1,2,'Steam train round the park'),
'8183f3f2':(0,1,1,'Show'),
'2ebfb38c':(0,1,1,'Show'),
# EPCOT
'e3549451':(42,3,5,'Spinning coaster, the big one in EPCOT'),
'37ae57c5':(40,2,5,'Design a car then race it'),
'1e735ffb':(0,1,5,'3D trackless ride, near the Skyliner entrance'),
'8d7ccdb1':(0,1,5,'Boat ride with a small drop'),
'81b15dfd':(40,2,5,'Hang-glider ride: you lift up in front of a giant screen and feel the motion'),
'5b6475ad':(44,3,5,'Pick Orange, the intense one (44in): the kids love motion thrills. Green is the gentle option'),
'480fde8f':(0,1,3,'Slow ride inside the big ball'),
'fb076275':(0,1,3,'Clamshell ride, then the aquarium'),
'75449e85':(0,1,3,''),
'8f353879':(0,1,2,'Gentle boat ride through greenhouses'),
'61fb49f8':(0,1,1,'Film'),
'1f542745':(0,1,1,'Show'),
'35ed719b':(0,1,2,'Short films, good sit down'),
'ee070d46':(0,1,1,'Film'),
# Hollywood Studios
'1a2e70d9':(40,2,5,'The best ride in the park. The line is long all day, it is worth it'),
'399aa0a1':(38,2,5,'Family coaster, perfect for both kids'),
'6e118e37':(0,1,5,'Trackless ride into a cartoon'),
'20b5daa8':(0,1,5,'4D shooting game'),
'34c4916b':(38,2,5,'Fly the Falcon. Mason pilots'),
'd56506e2':(32,1,2,'Gentle spinner for little ones, only if the line is short'),
'3b290419':(40,2,5,'Motion simulator'),
'6f6998e8':(40,3,5,'Sudden drops in the dark. A family favourite'),
'e516f303':(48,3,5,'Fast launch with loops. Elysia just makes 48in. A family favourite'),
'9211adc9':(0,1,2,'Short film, good sit down'),
# Animal Kingdom
'24cf863c':(44,2,5,'Best ride in the park. Go first'),
'7a5af3b7':(0,1,4,'Gentle boat ride'),
'32e01181':(0,1,5,'Animals are most awake in the morning'),
'64a6915f':(44,3,5,'Coaster that goes backwards'),
'd58d9262':(38,2,4,'Priority ride. You will get soaked, so it is planned for a warm afternoon'),
'1b15c77b':(0,1,4,'Zootopia show ride'),
'e7976e25':(0,1,3,'Gorillas, walk at your own pace'),
'1a8ea967':(0,1,3,'Tigers, walk at your own pace'),
'4f391f0e':(0,1,2,'Train to Conservation Station'),
# added so the Rides list has every ride; those not in the plan are listed in NOPLAN
'924a3b2c':(35,2,3,'Small coaster, only 35in. A good first coaster for Elysia'),
'890fa430':(0,1,2,'Flying ride, the queue gets long'),
'96455de6':(0,1,2,'Flying ride'),
'273ddb8d':(0,1,1,''),
'0aae716c':(0,1,2,''),
'3cba0cb4':(0,1,2,''),
'e76c93df':(0,1,2,''),
'de737ffc':(0,1,2,''),
'f010bc01':(0,1,1,'Splash play area, you will get wet'),
'22f48b73':(0,1,2,''),
'dae68dee':(0,1,2,'Water you can touch and walk through'),
'57acb522':(0,1,2,''),
'8c8cd77d':(0,1,1,''),
'482169b9':(0,1,1,''),
'd7669edc':(0,1,1,''),
'd5dfc051':(0,1,2,''),
'91237556':(0,1,1,''),
}
# NOPLAN: rides shown in the Rides list but never put on a day. To drop a ride from the plan, add its id here (do NOT delete it from C)
NOPLAN={'0aae716c', '22f48b73', '273ddb8d', '3cba0cb4', '482169b9', '57acb522', '890fa430', '8c8cd77d', '91237556', '96455de6', 'd5dfc051', 'd7669edc', 'dae68dee', 'de737ffc', 'e76c93df', 'f010bc01'}
D=json.load(open('descs.json'))
FIX=json.load(open('coords.json'))  # OpenStreetMap positions, the feed's own are off by up to 100m for some rides (pin sat on a neighbour)
def at(x,k):  # [lat,lng] for entity k: OSM fix if listed, else the feed's
  f=FIX.get(k); return (round(f[0],5),round(f[1],5)) if f else (round(x['location']['latitude'],5),round(x['location']['longitude'],5))
import os
IMG=json.load(open('images.json')) if os.path.exists('images.json') else {}
GAL=json.load(open('gallery.json')) if os.path.exists('gallery.json') else {}
rides=[]
for park,pid in P.items():
  for x in json.load(open(f'c_{pid}.json'))['children']:
    k=x['id'][:8]
    if x['entityType']!='ATTRACTION' or k not in C: continue
    h,t,kp,note=C[k]; L=x['location']
    name=x['name'].replace('’',"'").replace('™','')
    rides.append(dict(id=x['id'],park=park,name=name,lat=at(x,k)[0],lng=at(x,k)[1],h=h,t=t,k=kp,note=note,type=D[k][0],desc=D[k][1],img=IMG.get(k),gal=GAL.get(k,[])[1:5],**({'np':1} if k in NOPLAN else {})))
assert len(rides)==len(C), (len(rides),len(C))
full={r['id'][:8]:r['id'] for r in rides}
days=json.load(open('days.json'))
for d in days:
  d['rides']=[full[k] for k in d.get('rides',[]) if k in full]
  if 'at' in d: d['at']={full[k]:v for k,v in d['at'].items() if k in full}  # planned start time of each ride, from plan.py
  if 'bonus' in d: d['bonus']=[full[k] for k in d['bonus'] if k in full]  # extras, only if there is energy left
  if 'again' in d: d['again']=[full[k] for k in d['again'] if k in full]  # thrill rides already ridden, offered a second time
  if 'll' in d: d['ll']=[full[k] for k in d['ll'] if k in full]  # Lightning Lane order, biggest wait saved first
fd=[]
for k,pk,land,kind,menu in json.load(open('food.json')):
  for x in json.load(open(f"c_{P[pk]}.json"))['children']:
    if x['id'][:8]==k:
      L=x['location']; fd.append(dict(id=k,park=pk,name=x['name'].replace('’',"'").replace('®','').replace('™',''),lat=round(L['latitude'],5),lng=round(L['longitude'],5),land=land,kind=kind,menu=menu))
assert len(fd)==len(json.load(open('food.json')))
sh=[]
LV={}
for pk,pid in P.items():
  for x in json.load(urllib.request.urlopen(f'https://api.themeparks.wiki/v1/entity/{pid}/live'))['liveData']: LV[x['id']]=x
for k,pk,kind,mins,pref,desc,note in json.load(open('shows.json')):
  for x in json.load(open(f"c_{P[pk]}.json"))['children']:
    if x['id'][:8]==k:
      L=x['location']; t=sorted(set(z['startTime'][11:16] for z in LV[x['id']].get('showtimes',[])))
      sh.append(dict(id=k,park=pk,name=x['name'].replace('’',"'").replace('™','').split(' at ')[0],lat=at(x,k)[0],lng=at(x,k)[1],show=True,type=kind,mins=mins,pref=pref,desc=desc,note=note,t=t,img=IMG.get(k)))
assert len(sh)==len(json.load(open('shows.json')))
out='// Generated from api.themeparks.wiki on '+datetime.date.today().strftime('%d %b %Y')+' by tools/gen.py, rebuilt each morning by .github/workflows/replan.yml. h = min height in inches, t = thrill 1-3, k = kid priority 1-5\n'
import showpics
SP,PP=showpics.urls()
out+='const SHOWPIC='+json.dumps(SP)+';\nconst PARKPIC='+json.dumps(PP)+';\n'
out+='const PARKS='+json.dumps(json.load(open('parks.json')),indent=1)+';\n'
out+='const RIDES='+json.dumps(rides,ensure_ascii=False)+';\n'
out+='const FOOD='+json.dumps(fd,ensure_ascii=False)+';\n'
out+='const SHOWS='+json.dumps(sh,ensure_ascii=False)+';\n'
out+='const DAYS='+json.dumps(days,indent=1,ensure_ascii=False)+';\n'
out+='const PLAN_META='+(open('meta.json').read() if os.path.exists('meta.json') else 'null')+';\n'
open('../data.js','w').write(out)
print(len(rides),'rides')
