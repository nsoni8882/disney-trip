// Generated from api.themeparks.wiki on 23 Dec 2026 by tools/gen.py, rebuilt each morning by .github/workflows/replan.yml. h = min height in inches, t = thrill 1-3, k = kid priority 1-5
const SHOWPIC=[["Dapper Dans", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/dapper-dans/DapperDans-16x9.jpg"], ["Casey's Corner", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/magic-kingdom/caseys-corner-pianist/caseys-corner-pianist-00.jpg"], ["Ariel at Her Grotto", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/magic-kingdom/character-meet-ariel-grotto-fantasyland/meet-ariel-character-grotto-16x9.jpg"], ["Daring Disney Pals", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/magic-kingdom/character-meet-minnie-daisy-donald-goofy/character-meet-and-greet-minnie-daisy-petes-silly-slideshow-00.jpg"], ["Dashing Disney Pals", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/magic-kingdom/character-meet-goofy-donald/character-meet-and-greet-goofy-donald-petes-silly-slideshow-00.jpg"], ["Cinderella and Princess Tiana", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet/Cinderella_Tiana_PFTH_2026-16x9.jpg"], ["Princess Fairytale Hall", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet/PFTH_Marquee-16x9.jpg"], ["Santa Claus in Storybook", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/mickeys-very-merry-christmas-party/MK16-MMMC1105-398-Edit_1-16x9.jpg"], ["Mickey at Town Square", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet-greet/Meet-Mickey-at-Town-Square-16x9.jpg"], ["Flag Retreat", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/cinderella-castle/0506ZK_0106MS-16x9.jpg"], ["Pluto", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet-greet/Pluto_02-16x9.jpg"], ["Anna and Elsa", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet-greet/Anna-and-Elsa-New-Look-02-full-outside-16x9.jpg"], ["JAMMitors", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/jammin-gardeners/2025_JAMMitors_MDX_Final-16x9.jpg"], ["Rose & Crown", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/dining/rose-crown/2022_Rose_Crown_Kelly_Richards_MDX_FINAL-16x9.jpg"], ["Matsuriza|Daruma", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/epcot/matsuriza/matsuriza-00.jpg"], ["Voices of Liberty", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/voices-of-liberty/VoicesofLiberty-Amy-011725-8-16x9.jpg"], ["Canad", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/2019-Canadian-Holiday-Voyageurs-16x9.jpg"], ["Legendary Warrior", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/epcot/character-meet-mulan/character-meet-mulan-02.jpg"], ["Figment", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/imageworks/Figment-16x9.jpg"], ["Princess Aurora", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/epcot/character-meet-aurora-france/character-meet-aurora-france-00.jpg"], ["Three Caballeros", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/epcot/character-meet-donald-duck-mexico/character-meet-donald-duck-mexico-00.jpg"], ["Mexico|Mariachi|Encanto", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/gran-fiesta-tour/240824WS-_5880-1-1-16x9.jpg"], ["Acrobatico", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/2025-Acrobatico-Final-MDX.jpg"], ["Joy at Pixar", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/summer/2024-activations-announcement/Joy_at_Pixar_Plaza-16x9.jpg"], ["Clubhouse", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/disney-jr-mickey-mouse-clubhouse-live/Clubhouse-Live-8-L-16x9.jpg"], ["Olaf", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/character-experience/hollywood-studios/character-meet-olaf-frozen/character-meet-olaf-frozen-03.jpg"], ["First Order", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/mdx/tiles/First-Order-Searches-for-the-Resistance-Media-16x9.jpg"], ["Villains", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/disney-villains-unfairly-ever/0616ZL_4209OK_mm_R2-16x9.jpg"], ["Edna", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/campaign/pixar/DHS19-Edna0117-1031-16x9.jpg"], ["Record Setters", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/Record-Setters-final-16x9.jpg"], ["Movie Magic", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/disney-movie-magic/new-disney-movie-magic-chinese-theater-16x9.jpg"], ["Wonderful World of Animation", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/entertainment/hollywood-studios/wonderful-world-of-animation/wonderful-world-of-animation-16x9_1.jpg"], ["Green Army", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/entertainment/hollywood-studios/green-army-drum-corps/green-army-men-drum-corps-16x9.jpg"], ["Hollygroove", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/Hollygroove-Swingin-final-16x9.jpg"], ["Walt Disney Presents", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/walt-disney-presents/240824WS-_4269-1-16x9.jpg"], ["Toys in Toy Story", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/toystory-holiday-16x9.jpg"], ["Adventurers Outpost", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet-greet/MM-AO-Updated-Feb-2026-16x9.jpg"], ["Viva Gaia", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/performers/Viva-Gaia-16x9.jpg"], ["Burudika", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/animal-kingdom/burudika/burudika-03.jpg"], ["Winged Encounters", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/animal-kingdom/winged-encounters/wdw-kingdom-flight-00.jpg"], ["Feathered Friends", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/feathered-friends-in-flight/DSC_1721_Hero-16x9.jpg"], ["Tam Tam", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/gallery/entertainment/animal-kingdom/tam-tam-congo/tam-tam-congo-gallery01.jpg"], ["Eco-Rhythmics", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/Eco-Rythmics-Updated-Feb-2026-1x1.jpg"], ["Moana", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/meet-greet/Moana-at-DAK-16x9.jpg"], ["Zoogether", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/zootopia-better-zoogether/DAK-Zootopia-Nick-Judy-11.12.25-19-1-16x9.jpg"], ["Santa|Christmas|Hanukkah|Holiday|Noel|P\u00e8re", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"]];
const PARKPIC={"mk": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/cinderella-castle/0506ZK_0106MS-16x9.jpg", "ep": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/spaceship-earth/Spaceship-Earth-16x9.jpg", "hs": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/fantasmic/1024ZO_3792AFN_xak-16x9.jpg", "ak": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tree-of-life/0926ZP_2586DR_xak-16x9.jpg"};
const PARKS={
 "mk": {
  "id": "75ea578a-adc8-4116-a54d-dccb60765ef9",
  "name": "Magic Kingdom",
  "short": "MK",
  "lat": 28.4182,
  "lng": -81.5812,
  "go": "Bus from Caribbean Beach (about 25 min)",
  "how": [
   [
    "Take",
    "Free Disney bus from the Caribbean Beach bus stop to Magic Kingdom. No Skyliner or monorail needed"
   ],
   [
    "Time",
    "About 25 min on the bus, about 45 min door to gate"
   ],
   [
    "Leave",
    "About 1 hour before Early Entry. Buses start about 1 hour before it"
   ],
   [
    "Back",
    "Buses run until about 1 hour after close. After fireworks the queue is long, so leave early or wait it out"
   ]
  ]
 },
 "ep": {
  "id": "47f90d2c-e191-4239-a466-5892ef59a88b",
  "name": "EPCOT",
  "short": "EP",
  "lat": 28.372,
  "lng": -81.5494,
  "go": "Skyliner, change at Riviera for the International Gateway (by France)",
  "how": [
   [
    "Take",
    "Disney Skyliner from the Caribbean Beach station, change gondolas at Riviera. Free. Arrives at the International Gateway, the back door by France"
   ],
   [
    "Time",
    "About 15 min in the air, about 30 min door to gate. Walk to the front of the park from World Showcase"
   ],
   [
    "Leave",
    "About 45 min before Early Entry"
   ],
   [
    "Back",
    "Skyliner runs until 90 min after close (1 hour on late-evening nights). The Epcot bus to the hotel is the backup"
   ]
  ]
 },
 "hs": {
  "id": "288747d1-8b4f-4a64-867e-ea7c9b27bad8",
  "name": "Hollywood Studios",
  "short": "HS",
  "lat": 28.3575,
  "lng": -81.56,
  "go": "Skyliner, direct line from the resort",
  "how": [
   [
    "Take",
    "Disney Skyliner, direct from the Caribbean Beach station. Free. Runs from 1 hour before Early Entry until 90 min after close"
   ],
   [
    "Time",
    "About 6 min in the gondola, about 20 min door to gate with the walk and queue"
   ],
   [
    "Leave",
    "About 30 min before Early Entry. The queue grows fast after that"
   ],
   [
    "Back",
    "Skyliner keeps running 90 min after close. Wait out the first rush instead of queuing"
   ]
  ]
 },
 "ak": {
  "id": "1c84a229-8862-4648-9c71-378ddd2c7693",
  "name": "Animal Kingdom",
  "short": "AK",
  "lat": 28.358,
  "lng": -81.5901,
  "go": "Bus from Caribbean Beach (about 20 min)",
  "how": [
   [
    "Take",
    "Free Disney bus from the Caribbean Beach bus stop to Animal Kingdom"
   ],
   [
    "Time",
    "About 20 min on the bus, about 40 min door to gate"
   ],
   [
    "Leave",
    "About 45 min before Early Entry"
   ],
   [
    "Back",
    "Buses run until about 1 hour after close"
   ]
  ]
 }
};
const RIDES=[{"id": "796b0a25-c51e-456e-9bb8-50a324e301b3", "park": "mk", "name": "Jingle Cruise", "lat": 28.41798, "lng": -81.58344, "h": 0, "t": 1, "k": 3, "note": "Jungle Cruise in its Christmas version", "type": "Boat ride", "desc": "A river boat past elephants, hippos and tigers, with a skipper telling silly jokes the whole way. The jokes are the point, so listen out. Decorated for Christmas as the Jingle Cruise during the trip.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/attraction/jingle-cruise-16x9.jpg", "gal": []}, {"id": "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48", "park": "mk", "name": "The Barnstormer", "lat": 28.42056, "lng": -81.57843, "h": 35, "t": 2, "k": 3, "note": "Small coaster, only 35in. A good first coaster for Elysia", "type": "Coaster", "desc": "A mini coaster that dives through a red barn, with banked turns and a quick drop. Gentle for a coaster but still a real one, and the carts are small. A good first coaster, but the queue is often long for a short ride.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/barnstormer-starring-the-great-goofini/barnstormer-starring-great-goofini-00.jpg", "gal": []}, {"id": "9d4d5229-7142-44b6-b4fb-528920969a2c", "park": "mk", "name": "Seven Dwarfs Mine Train", "lat": 28.42063, "lng": -81.58005, "h": 38, "t": 2, "k": 5, "note": "Family coaster. Queue builds fast, go first", "type": "Coaster", "desc": "Ride swaying mine carts through the Seven Dwarfs' glittering diamond mine, past singing dwarfs and sparkling jewels. Then the cars swing round the hill outside. It is fast and smooth with no big drops, so it suits most kids, and the queue is long.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/7-dwarfs-mine-train/mine-train-selects-sdmt-marketing-16x9.jpg", "gal": []}, {"id": "de737ffc-306b-4f32-8bbb-34e5d370ec8f", "park": "mk", "name": "A Pirate's Adventure ~ Treasures of the Seven Seas", "lat": 28.41837, "lng": -81.58467, "h": 0, "t": 1, "k": 2, "note": "", "type": "Walk-through", "desc": "A treasure hunt through Adventureland, with a map and pirate games. Kids follow clues around the land. It is outside, so it is best on a cool day.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/a-pirates-adventure/240824WS-_6602-1-16x9.jpg", "gal": [], "np": 1}, {"id": "e76c93df-31af-49a5-8e2f-752c76c937c9", "park": "mk", "name": "Enchanted Tales with Belle", "lat": 28.42116, "lng": -81.58113, "h": 0, "t": 1, "k": 2, "note": "", "type": "Walk-through", "desc": "A short live show where guests play parts in the story of Belle and the Beast. Kids are picked from the audience to act. Seats are indoors, so it is cool and calm.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/magic-kingdom/enchanted-tales-with-belle/mk-belle-enchanted-tales-meet-16x9.jpg", "gal": [], "np": 1}, {"id": "de3309ca-97d5-4211-bffe-739fed47e92f", "park": "mk", "name": "Big Thunder Mountain Railroad", "lat": 28.42031, "lng": -81.58472, "h": 40, "t": 2, "k": 5, "note": "Priority ride. Runaway mine train, great for both kids", "type": "Coaster", "desc": "A runaway mine train rattles through red desert rocks, past goats, dinosaur bones and a flooded mining town. It is bumpy, loud and fun, and you will see the whole thing from a long way off. No loops and no steep drops.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/big-thunder-mountain-railroad/big-thunder-mountain-railroad-00.jpg", "gal": []}, {"id": "f5aad2d4-a419-4384-bd9a-42f86385c750", "park": "mk", "name": "\"it's a small world\"", "lat": 28.4208, "lng": -81.58204, "h": 0, "t": 1, "k": 2, "note": "Boat ride, fast moving queue", "type": "Boat ride", "desc": "A slow boat past hundreds of singing dolls from countries around the world, dressed in costumes from each place. It is cool, calm and a good rest. The song will stay in your head all day.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/its-a-small-world/its-a-small-world-00.jpg", "gal": []}, {"id": "890fa430-89c0-4a3f-96c9-11597888005e", "park": "mk", "name": "Dumbo the Flying Elephant", "lat": 28.42051, "lng": -81.57895, "h": 0, "t": 1, "k": 2, "note": "Flying ride, the queue gets long", "type": "Flying ride", "desc": "Spin and steer your own flying elephant, up and down with a lever. The ride goes round slowly and kids love working the height. It is a short, gentle ride for the youngest ones.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/dumbo-the-flying-elephant/dumbo-the-flying-elephant-00.jpg", "gal": [], "np": 1}, {"id": "30fe3c64-af71-4c66-a54b-aa61fd7af177", "park": "mk", "name": "Swiss Family Treehouse", "lat": 28.41822, "lng": -81.58298, "h": 0, "t": 1, "k": 2, "note": "Walk-through, lots of stairs", "type": "Walk-through", "desc": "Climb the giant treehouse of the shipwrecked Swiss Family Robinson, with rooms built among the branches. You walk through and can look round at your own pace. There are lots of stairs, so it is not for tired legs.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/swiss-family-treehouse/swiss-family-treehouse-00.jpg", "gal": []}, {"id": "86a41273-5f15-4b54-93b6-829f140e5161", "park": "mk", "name": "Peter Pan's Flight", "lat": 28.42026, "lng": -81.58189, "h": 0, "t": 1, "k": 5, "note": "Short ride, long queue all day. Go early or late", "type": "Dark ride", "desc": "Board a flying pirate ship and soar over moonlit London to Never Land with Peter, Wendy and Captain Hook. The ship hangs from the track, so it feels like you are really flying. It is gentle and short, and the town below is lovely to look at.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/peter-pans-flight/240824WS-_7106-1-16x9.jpg", "gal": []}, {"id": "96455de6-f4f1-403c-9391-bf8396979149", "park": "mk", "name": "The Magic Carpets of Aladdin", "lat": 28.41843, "lng": -81.58347, "h": 0, "t": 1, "k": 2, "note": "Flying ride", "type": "Flying ride", "desc": "Carpets that rise and dip in a circle, with spitting camels to dodge. You steer the height with a lever and try to avoid the water. A short, light ride for small kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-magic-carpets-of-aladdin/magic-carpets-of-aladdin-00.jpg", "gal": [], "np": 1}, {"id": "0f57cecf-5502-4503-8bc3-ba84d3708ace", "park": "mk", "name": "Country Bear Musical Jamboree", "lat": 28.41879, "lng": -81.58372, "h": 0, "t": 1, "k": 2, "note": "Show, good sit down", "type": "Show", "desc": "A band of singing bears performs Disney songs, country-and-western style. Seats are indoors and the songs are easy to follow, so it is a good rest.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/country-bear-jamboree/240824WS-_6849-1-16x9-16x9.jpg", "gal": []}, {"id": "72c7343a-f7fb-4f66-95df-c91016de7338", "park": "mk", "name": "Buzz Lightyear's Space Ranger Spin", "lat": 28.41802, "lng": -81.57978, "h": 0, "t": 1, "k": 5, "note": "Laser shooting, compete for the high score", "type": "Dark ride", "desc": "Shoot laser blasters at Zurg's targets to score points while you spin your car. Everyone gets a score at the end, so it is a fun family contest. Aim at the biggest targets for the most points.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/buzz-lightyears-space-ranger-spin/0317ZK_1918AFN_R2_xak-16x9.jpg", "gal": []}, {"id": "6fd1e225-53a0-4a80-a577-4bbc9a471075", "park": "mk", "name": "Walt Disney's Enchanted Tiki Room", "lat": 28.41843, "lng": -81.58389, "h": 0, "t": 1, "k": 2, "note": "Show, good sit down", "type": "Show", "desc": "Singing birds, flowers and tiki gods in a cool, shady theatre. It is one of the park's oldest shows. A calm, air-conditioned rest, good for toddlers.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/walt-disneys-enchanted-tiki-room/enchanted-tiki-room-00.jpg", "gal": []}, {"id": "f010bc01-b450-4476-a5f3-a5f2813104b2", "park": "mk", "name": "Casey Jr. Splash 'N' Soak Station", "lat": 28.42092, "lng": -81.57868, "h": 0, "t": 1, "k": 1, "note": "Splash play area, you will get wet", "type": "Play area", "desc": "A water play area in Storybook Circus. Kids can run through fountains and cool off. Bring a change of clothes, and a towel if you can.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/casey-jr-splash-n-soak-station/casey-jr-splash-n-soak-station-00.jpg", "gal": [], "np": 1}, {"id": "f163ddcd-43e1-488d-8276-2381c1db0a39", "park": "mk", "name": "Tomorrowland Speedway", "lat": 28.41937, "lng": -81.5793, "h": 32, "t": 1, "k": 3, "note": "Under 54in, so an adult rides with each child", "type": "Go-karts", "desc": "Drive a real petrol car around a track. Kids under 54in drive with a grown-up beside them. It is loud, slow and the cars are on rails, so no steering skills are needed.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tomorrowland-speedway/240824WS-_8945-1-16x9.jpg", "gal": []}, {"id": "273ddb8d-e7b5-4e34-8657-1113f49262a5", "park": "mk", "name": "Prince Charming Regal Carrousel", "lat": 28.42017, "lng": -81.58125, "h": 0, "t": 1, "k": 1, "note": "", "type": "Carousel", "desc": "The classic Cinderella-era carousel with painted horses and a golden canopy. It turns gently and plays old Disney tunes. Everyone can ride and there is hardly ever a wait.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/prince-charming-regal-carrousel/prince-charming-regal-carrousel-00.jpg", "gal": [], "np": 1}, {"id": "0aae716c-af13-4439-b638-d75fb1649df3", "park": "mk", "name": "Mad Tea Party", "lat": 28.42002, "lng": -81.57982, "h": 0, "t": 1, "k": 2, "note": "", "type": "Spinner", "desc": "Sit in a giant teacup and spin it as fast as you dare by turning the wheel in the middle. The faster you spin, the dizzier you get. It is short and silly, and each cup spins at its own pace.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/mad-tea-party/mad-tea-party-00.jpg", "gal": [], "np": 1}, {"id": "e39b831b-7731-49bb-815b-289b4f49a9fd", "park": "mk", "name": "Walt Disney World Railroad - Main Street, U.S.A.", "lat": 28.41654, "lng": -81.5812, "h": 0, "t": 1, "k": 2, "note": "Steam train round the park", "type": "Train", "desc": "A real steam train around the whole park, stopping at Main Street, Frontierland and Fantasyland. It is a good way to rest and get across the park. Hardly any queue outside busy times.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/magic-kingdom-railroad/1028ZN_1854RW_DZ_r1-16x9.jpg", "gal": []}, {"id": "b2260923-9315-40fd-9c6b-44dd811dbe64", "park": "mk", "name": "Space Mountain", "lat": 28.41915, "lng": -81.57725, "h": 44, "t": 3, "k": 5, "note": "Coaster in the dark", "type": "Coaster", "desc": "A rocket coaster in almost total darkness, with stars flashing past. You cannot see the track, so every turn and small drop is a surprise. No loops, but it feels fast and is a good first big coaster for brave kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/space-mountain/mine-train-selects-space_wdw_marketing-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/space-mountain/space-mountain-00.jpg"]}, {"id": "8183f3f2-1b59-4b9c-b634-6a863bdf8d84", "park": "mk", "name": "Walt Disney's Carousel of Progress", "lat": 28.41779, "lng": -81.57884, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "A turning theatre showing how a family's home changed over 100 years of inventions. Each scene shows a new gadget. It is cool and calm and a good rest, and a favourite for parents.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/walt-disneys-carousel-of-progress/walt-disney-carousel-of-progress-00.jpg", "gal": []}, {"id": "7c5e1e02-3a44-4151-9005-44066d5ba1da", "park": "mk", "name": "Mickey's PhilharMagic", "lat": 28.41995, "lng": -81.58167, "h": 0, "t": 1, "k": 3, "note": "3D film, good sit down", "type": "3D show", "desc": "A 3D film where Donald Duck chases Mickey's magic hat through famous Disney songs. There are splashes, smells and wind to match the action. It is cool, indoors and short, a good break from the crowds.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/mickeys-philharmagic/mickeys-philharmagic-00.jpg", "gal": []}, {"id": "ffcfeaa2-1416-4920-a1ed-543c1a1695c4", "park": "mk", "name": "Tomorrowland Transit Authority PeopleMover", "lat": 28.41849, "lng": -81.57918, "h": 0, "t": 1, "k": 3, "note": "Hardly any wait, a nice rest", "type": "Tram", "desc": "A slow tram high above Tomorrowland that even passes inside Space Mountain. You get a good look at the whole land from above. Hardly ever a queue, so it is a good rest for tired legs.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tomorrowland-transit-authority-peoplemover/240824WS-_0708-GF-16x9.jpg", "gal": []}, {"id": "e8f0b426-7645-4ea3-8b41-b94ae7091a41", "park": "mk", "name": "Monsters, Inc. Laugh Floor", "lat": 28.41819, "lng": -81.57993, "h": 0, "t": 1, "k": 3, "note": "Comedy show, good sit down", "type": "Live show", "desc": "A live comedy show with Mike Wazowski. The monsters chat with the audience, maybe even you. Jokes work for kids and adults, and it is indoors and cool.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/gallery/attractions/magic-kingdom/monsters-inc-laugh-floor/monsters-inc-laugh-floor-gallery02.jpg", "gal": []}, {"id": "2ebfb38c-5cb5-4de1-86c0-f7af14188022", "park": "mk", "name": "The Hall of Presidents", "lat": 28.41968, "lng": -81.58208, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "Every American president appears as a lifelike moving figure on one stage. Lincoln and others speak. It is cool and calm indoors, more for adults, and the kids may like the figures.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-hall-of-presidents/hall-of-presidents-04.jpg", "gal": []}, {"id": "d9d12438-d999-4482-894b-8955fdb20ccf", "park": "mk", "name": "Astro Orbiter", "lat": 28.41849, "lng": -81.57899, "h": 0, "t": 1, "k": 2, "note": "", "type": "Spinner", "desc": "Pilot a rocket high above Tomorrowland, circling a giant model of the planets. A lever makes your rocket rise and dip. The views are great, but the queue is long for a short ride, so go early.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/astro-orbiter/astro-orbiter-00.jpg", "gal": []}, {"id": "5a43d1a7-ad53-4d25-abfe-25625f0da304", "park": "mk", "name": "TRON Lightcycle / Run", "lat": 28.42051, "lng": -81.57672, "h": 48, "t": 3, "k": 5, "note": "Fast launch coaster. Elysia just makes 48in", "type": "Coaster", "desc": "Sit on a motorbike-style seat and launch at high speed under a glowing blue canopy, racing through the Grid. The bikes lean into the turns, so it feels very fast. It is the fastest ride in Magic Kingdom and the seats are close to the ground.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_Sprint_1280x720-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_LAUNCH-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_DUEL-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_MOMENTUM-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_LAUNCH-1x1.jpg"]}, {"id": "73cb9445-0695-47a3-87ce-d08ae36b5f3c", "park": "mk", "name": "Tiana's Bayou Adventure", "lat": 28.41924, "lng": -81.58506, "h": 40, "t": 2, "k": 5, "note": "Log flume with a big drop. You will get wet", "type": "Log flume", "desc": "Float in a log through the bayou with Princess Tiana and her animal friends, with toe-tapping music all the way. At the end you plunge down a big drop with a splash. Expect to get wet, more so in the front seat.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_2252AFN_R2_xak-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_3255AFN_R2_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_5050AFN_R2_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-standard-assets/disney-world/tianas-bayou-adventure/background/decorative-ruler-1x.png", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-standard-assets/disney-world/tianas-bayou-adventure/character/bears-1x.png"]}, {"id": "2551a77d-023f-4ab1-9a19-8afec0190f39", "park": "mk", "name": "Haunted Mansion", "lat": 28.42085, "lng": -81.5829, "h": 0, "t": 1, "k": 4, "note": "Spooky but gentle", "type": "Dark ride", "desc": "Ride a black Doom Buggy through a house of 999 happy haunts, with a ballroom of dancing ghosts. It is funny more than scary and there is a graveyard of singing statues at the end. Short queue-friendly ride that most kids like.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-haunted-mansion/haunted-mansion-00.jpg", "gal": []}, {"id": "0d94ad60-72f0-4551-83a6-ebaecdd89737", "park": "mk", "name": "The Many Adventures of Winnie the Pooh", "lat": 28.41996, "lng": -81.58035, "h": 0, "t": 1, "k": 4, "note": "Priority ride. Pooh and friends", "type": "Dark ride", "desc": "Bounce through the Hundred Acre Wood in a giant honey pot with Pooh, Tigger and friends on a very blustery day. The pots bounce and sway gently. Sweet, slow and perfect for little ones.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-many-adventures-of-winnie-the-pooh/many-adventures-of-winnie-the-pooh-00.jpg", "gal": []}, {"id": "352feb94-e52e-45eb-9c92-e4b44c6b1a9d", "park": "mk", "name": "Pirates of the Caribbean", "lat": 28.41797, "lng": -81.58423, "h": 0, "t": 1, "k": 5, "note": "Boat ride, one small drop", "type": "Boat ride", "desc": "Drift through a pirate attack on a Caribbean town, with cannons firing, treasure and Captain Jack Sparrow. There is one short drop in the dark and the boats are slow. It is the ride that inspired the films, and the queue is as good as the ride.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/pirates-of-the-caribbean/WDW_POC_pirates_16x9.png", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/pirates-of-the-caribbean/pirates-of-the-caribbean-00.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/a-pirates-adventure/240824WS-_6602-1-16x9.jpg"]}, {"id": "3cba0cb4-e2a6-402c-93ee-c11ffcb127ef", "park": "mk", "name": "Under the Sea - Journey of The Little Mermaid", "lat": 28.42133, "lng": -81.57988, "h": 0, "t": 1, "k": 2, "note": "", "type": "Dark ride", "desc": "Ride a clamshell through scenes from The Little Mermaid, with Ariel, Sebastian and Ursula. It is a short, gentle dark ride with songs you will know. Most families skip the queue and come back later.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/under-the-sea-journey-of-the-little-mermaid/under-the-sea-journey-of-the-little-mermaid-new-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/under-the-sea-journey-of-the-little-mermaid/journey-of-the-little-mermaid-02.jpg"], "np": 1}, {"id": "fb076275-0570-4d62-b2a9-4d6515130fa3", "park": "ep", "name": "The Seas with Nemo & Friends", "lat": 28.37533, "lng": -81.55089, "h": 0, "t": 1, "k": 3, "note": "Clamshell ride, then the aquarium", "type": "Dark ride", "desc": "Ride a clamshell through the reef with Nemo and Dory, then see real sharks, turtles and manatees in a huge aquarium. The ride is short and gentle, and the aquarium is the best part. You can stay as long as you like.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/the-sea-with-nemo-and-friends/240824WS-300219-1-1-16x9.jpg", "gal": []}, {"id": "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0", "park": "ep", "name": "Remy's Ratatouille Adventure", "lat": 28.36792, "lng": -81.55286, "h": 0, "t": 1, "k": 5, "note": "3D trackless ride, near the Skyliner entrance", "type": "3D dark ride", "desc": "Shrink to the size of a rat and scurry through a Paris restaurant with Remy, wearing 3D glasses. The kitchen is huge and the ride is gentle and smooth. A favourite with kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/remy-s-ratatouille-adventure/0629ZP_1967CM_xak-1-16x9.jpg", "gal": []}, {"id": "482169b9-2889-4747-8aef-f9d13a37d940", "park": "ep", "name": "Awesome Planet", "lat": 28.3743, "lng": -81.55214, "h": 0, "t": 1, "k": 1, "note": "", "type": "Film", "desc": "A short film about nature in The Land pavilion. It is cool and calm indoors, and has a little humour. Good for a rest and the queue is short.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/epcot/the-land-awesome-planet/Awesome-Planet-16x9.jpg", "gal": [], "np": 1}, {"id": "75449e85-c410-4cef-a368-9d2ea5d52b58", "park": "ep", "name": "Journey Into Imagination With Figment", "lat": 28.37261, "lng": -81.55153, "h": 0, "t": 1, "k": 3, "note": "", "type": "Dark ride", "desc": "Explore the five senses with Figment, a cheeky purple dragon. It is silly and gentle, with one smelly surprise. Good for small kids, and a short wait.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/journey-into-imagination-with-figment/journey-into-imagination-with-figment-00.jpg", "gal": []}, {"id": "1f542745-cda1-4786-a536-5fff373e5964", "park": "ep", "name": "The American Adventure", "lat": 28.36778, "lng": -81.54938, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "Benjamin Franklin and Mark Twain tell the story of America with moving figures. It is a calm, cool show indoors. More for adults.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/american-adventure/american-adventure-00.jpg", "gal": []}, {"id": "37ae57c5-feaf-4e47-8f27-4b385be200f0", "park": "ep", "name": "Test Track", "lat": 28.37286, "lng": -81.54722, "h": 40, "t": 2, "k": 5, "note": "Design a car then race it", "type": "Car ride", "desc": "Design your own car on a screen, then ride it at up to 65 mph around a track outside the building. It is one of the fastest rides at EPCOT. The queue moves faster if you skip the design part.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/test-track/0926ZL_07796OK_xak-16x9.jpg", "gal": []}, {"id": "35ed719b-f7f0-488f-8346-4fbf8055d373", "park": "ep", "name": "Disney and Pixar Short Film Festival", "lat": 28.37263, "lng": -81.55115, "h": 0, "t": 1, "k": 2, "note": "Short films, good sit down", "type": "4D film", "desc": "Pixar short films in 4D, with splashes and puffs of wind. It is cool, short and fun for all ages.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/disney-pixar-short-film-festival/disney-pixar-short-film-festival-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-woody-entrance-16x9.jpg"]}, {"id": "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0", "park": "ep", "name": "Frozen Ever After", "lat": 28.3708, "lng": -81.54623, "h": 0, "t": 1, "k": 5, "note": "Boat ride with a small drop", "type": "Boat ride", "desc": "Sail through Arendelle with Anna, Elsa and Olaf while Elsa sings Let It Go. There is one short backwards slide and a small drop. The scenery is lovely and the queue is long.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/frozen-ever-after/HKDL_World-of-Frozen_Frozen-Ever-After_Hero-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/special-events/frozen-summer-celebration/frozen-summer-celebration-00-b.jpg"]}, {"id": "57acb522-a6fc-4aa4-a80e-21f21f317250", "park": "ep", "name": "Turtle Talk With Crush", "lat": 28.37525, "lng": -81.55105, "h": 0, "t": 1, "k": 2, "note": "", "type": "Show", "desc": "Chat live with Crush the sea turtle. He answers the kids' questions on screen as if he was in the room. It is cool, indoors and very funny for small kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/gallery/attractions/epcot/turtle-talk-with-crush/turtle-talk-with-crush-gallery01.jpg", "gal": [], "np": 1}, {"id": "ee070d46-6a64-41c0-9f12-69dcfcca10a0", "park": "ep", "name": "Reflections of China", "lat": 28.36995, "lng": -81.54594, "h": 0, "t": 1, "k": 1, "note": "Film", "type": "Film", "desc": "A 360-degree film of China's landscapes and cities. You stand and turn as the film surrounds you. It is cool, calm and short, and a rest from the sun.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/reflections-of-china/reflections-of-china-00.jpg", "gal": []}, {"id": "480fde8f-fe58-4bfb-b3ab-052a39d4db7c", "park": "ep", "name": "Spaceship Earth", "lat": 28.37529, "lng": -81.5494, "h": 0, "t": 1, "k": 3, "note": "Slow ride inside the big ball", "type": "Dark ride", "desc": "A slow ride up inside the giant silver ball, through the story of how people learned to share ideas. It spins you gently through scenes from cavemen to computers. A calm ride with a view of the park at the end.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/spaceship-earth/Spaceship-Earth-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/spaceship-earth/Project-Tomorrow-Inventing-the-Wonders-of-the-Future.jpg"]}, {"id": "dae68dee-dfba-4128-b594-6aa12add1070", "park": "ep", "name": "Journey of Water, Inspired by Moana", "lat": 28.37469, "lng": -81.55038, "h": 0, "t": 1, "k": 2, "note": "Water you can touch and walk through", "type": "Walk-through", "desc": "A walk-through water trail based on Moana. Kids can follow the path and play with the water along the way. They may get a little wet.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_1863AS-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_0417AS-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_1942AS-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/graphics/wave-pattern-1920-desktop_2x.png", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/graphics/decorative-ruler-desktop.png"], "np": 1}, {"id": "8c8cd77d-97f6-4309-b285-42aad90e9f15", "park": "ep", "name": "Beauty and the Beast Sing-Along", "lat": 28.36873, "lng": -81.55318, "h": 0, "t": 1, "k": 1, "note": "", "type": "Film", "desc": "A sing-along film in the France pavilion. It is short, cool and shows places and food from across France. A calm rest, mostly for adults.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/epcot/beauty-and-the-beast-sing-along/Beauty-and-the-Beast-Sing-Along-16x9.jpg", "gal": [], "np": 1}, {"id": "61fb49f8-e62f-4e1c-ae0e-8ab9929037bc", "park": "ep", "name": "Canada Far and Wide in Circle-Vision 360", "lat": 28.37187, "lng": -81.55174, "h": 0, "t": 1, "k": 1, "note": "Film", "type": "Film", "desc": "A 360-degree film of Canada's mountains, cities and wildlife. You stand up while the film surrounds you. It is cool, calm and short, and has a surprise at the end.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/epcot/canada-far-and-wide/canada-far-and-wide-16x9.jpg", "gal": []}, {"id": "22f48b73-01df-460e-8969-9eb2b4ae836c", "park": "ep", "name": "Gran Fiesta Tour Starring The Three Caballeros", "lat": 28.37192, "lng": -81.54687, "h": 0, "t": 1, "k": 2, "note": "", "type": "Boat ride", "desc": "A slow boat ride through Mexico with the Three Caballeros. The ride is inside the pyramid, so it is dark and cool. It is short, gentle and good for a rest.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/gran-fiesta-tour/240824WS-_5880-1-1-16x9.jpg", "gal": [], "np": 1}, {"id": "5b6475ad-4e9a-4793-b841-501aa382c9c0", "park": "ep", "name": "Mission: SPACE", "lat": 28.37413, "lng": -81.54698, "h": 44, "t": 3, "k": 5, "note": "Pick Orange, the intense one (44in): the kids love motion thrills. Green is the gentle option", "type": "Simulator", "desc": "Train as astronauts on a mission. Green team is a gentle orbit of Earth. Orange team spins for real and is intense, so choose carefully with the kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/mission-space/mission-space-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/mission-space/mission-space-03.jpg"]}, {"id": "e3549451-b284-453d-9c31-e3b1207abd79", "park": "ep", "name": "Guardians of the Galaxy: Cosmic Rewind", "lat": 28.37552, "lng": -81.54695, "h": 42, "t": 3, "k": 5, "note": "Spinning coaster, the big one in EPCOT", "type": "Coaster", "desc": "A spinning coaster in the dark that races across space with the Guardians to 80s songs. It starts with a backwards launch and each car spins. It is fast and loud, and the queue is long.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0426ZO_0083KP_R2_xak-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/GOTG-CR-HR-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/DYS_GOTG_CosmicRewind_Composite_R4_AA_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0422ZO_1598KP_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0422ZO_1194KP_xak-16x9.jpg"]}, {"id": "81b15dfd-cf6a-466f-be59-3dd65d2a2807", "park": "ep", "name": "Soarin' Across America", "lat": 28.37359, "lng": -81.55225, "h": 40, "t": 2, "k": 5, "note": "Hang-glider ride: you lift up in front of a giant screen and feel the motion", "type": "Flying ride", "desc": "Hang-glide in front of a giant dome screen, feeling the wind and smelling the scenery as you fly across America. Your feet dangle as you are lifted up. It is gentle and calm, and a favourite for all ages.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/soarin-across-america/SAA_Logo-16x9-16x9.jpg", "gal": []}, {"id": "8f353879-d6ac-4211-9352-4029efb47c18", "park": "ep", "name": "Living with the Land – Glimmering Greenhouses", "lat": 28.37397, "lng": -81.55284, "h": 0, "t": 1, "k": 2, "note": "Gentle boat ride through greenhouses", "type": "Boat ride", "desc": "A boat past rainforest scenes and EPCOT's real greenhouses, where giant vegetables grow. You see how food is grown in new ways. It is slow and calm.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/living-with-the-land/1212ZN_0125AFN_JB_R1-3-16x9.jpg", "gal": []}, {"id": "399aa0a1-98e2-4d2b-b297-2b451e9665e1", "park": "hs", "name": "Slinky Dog Dash", "lat": 28.35625, "lng": -81.56279, "h": 38, "t": 2, "k": 5, "note": "Family coaster, perfect for both kids", "type": "Coaster", "desc": "Ride Slinky Dog round Andy's backyard on a family coaster with two launches. It is fast and smooth with no big drops. The toys are huge, and the whole family can ride it.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-slinky-dog-ride-16x9.jpg", "gal": []}, {"id": "d56506e2-6ad3-443a-8065-fea37987248d", "park": "hs", "name": "Alien Swirling Saucers", "lat": 28.35565, "lng": -81.56273, "h": 32, "t": 1, "k": 2, "note": "Gentle spinner for little ones, only if the line is short", "type": "Spinner", "desc": "The little green aliens' flying saucers whip you round under the Claw. It is short and giggly, and the ride spins in all directions. Good for small kids and the queue is short.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/alien-saucer-swirl/240824WS-_3839-1-16x9.jpg", "gal": []}, {"id": "6e118e37-5002-408d-9d88-0b5d9cdb5d14", "park": "hs", "name": "Mickey & Minnie's Runaway Railway", "lat": 28.35626, "lng": -81.56045, "h": 0, "t": 1, "k": 5, "note": "Trackless ride into a cartoon", "type": "Dark ride", "desc": "Step inside a Mickey cartoon and ride Goofy's train through wild, wacky scenes. Everything is bright, silly and moving. It is gentle, so it works for small kids, and the queue is often short.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/underwater-mickey-minnie-runaway-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-mickey-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-minnie-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-donald-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-goofy-blue-1x1.jpg"]}, {"id": "1a2e70d9-50d5-4140-b69e-799e950f7d18", "park": "hs", "name": "Star Wars: Rise of the Resistance", "lat": 28.35429, "lng": -81.56048, "h": 40, "t": 2, "k": 5, "note": "The best ride in the park. The line is long all day, it is worth it", "type": "Dark ride", "desc": "Get captured by the First Order, walk through a real-size Star Destroyer and escape in a trackless vehicle. Your ship moves freely around the scenery. Often called the best ride at Disney, and the queue is long, so go at opening.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/rise-resistance-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/courtyard-wide-galaxys-edge-16x9.jpg"]}, {"id": "3b290419-8ca2-44bc-a710-a6c83fca76ec", "park": "hs", "name": "Star Tours – The Adventures Continue", "lat": 28.35523, "lng": -81.5587, "h": 40, "t": 2, "k": 5, "note": "Motion simulator", "type": "Simulator", "desc": "A 3D flight through famous Star Wars planets. A different trip every time you ride. The seat tilts and bumps, which can feel a little rough. Good for fans and short in the queue.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disneyland/attractions/star-tours/startours-andor-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/star-tours-the-adventures-continue/star-tours-00.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/overview-galaxys-edge-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/star-wars-jedi-training/star-wars-jedi-training-05.jpg"]}, {"id": "34c4916b-989b-4ff1-a7e3-a6a846a3484f", "park": "hs", "name": "Millennium Falcon: Smugglers Run", "lat": 28.35352, "lng": -81.5617, "h": 38, "t": 2, "k": 5, "note": "Fly the Falcon. Mason pilots", "type": "Simulator", "desc": "Fly the Millennium Falcon on a mission. Pilots steer, gunners shoot and engineers fix the ship, so each person has a job. The ride is rough in places, and your crew decides how well it goes.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/smugglers-run/smugglers-run-mando-grogu-16x9.jpg", "gal": []}, {"id": "6f6998e8-a629-412c-b964-2cb06af8e26b", "park": "hs", "name": "The Twilight Zone Tower of Terror", "lat": 28.36002, "lng": -81.55994, "h": 40, "t": 3, "k": 5, "note": "Sudden drops in the dark. A family favourite", "type": "Drop ride", "desc": "Board a haunted hotel lift that drops and shoots back up in the dark, again and again. The drops are different each time. Very scary for some children, so check they are happy first.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/the-twilight-zone-tower-of-terror/twilight-zone-tower-of-terror-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/photopass/attractions/tower-of-terror-guests-photo-pass-16x9.jpg"]}, {"id": "d7669edc-eaa1-4af2-bbb5-6e98df564166", "park": "hs", "name": "Walt Disney Presents", "lat": 28.35722, "lng": -81.56122, "h": 0, "t": 1, "k": 1, "note": "", "type": "Walk-through", "desc": "A small museum of Walt Disney and his films. You see props, models and old drawings. It is cool and quiet and more for adults.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/walt-disney-presents/240824WS-_4269-1-16x9.jpg", "gal": [], "np": 1}, {"id": "9211adc9-b296-4667-8e97-b40cf76108e4", "park": "hs", "name": "Vacation Fun - An Original Animated Short with Mickey & Minnie", "lat": 28.35632, "lng": -81.55903, "h": 0, "t": 1, "k": 2, "note": "Short film, good sit down", "type": "Film", "desc": "A short, funny Mickey and Minnie cartoon in a cool cinema. You wear 3D glasses and the show has water and wind effects. It is cool and calm, and a good rest.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/vacation-fun/vacation-fun-theater-16x9.jpg", "gal": []}, {"id": "20b5daa8-e1ea-436f-830c-2d7d18d929b5", "park": "hs", "name": "Toy Story Mania!", "lat": 28.35602, "lng": -81.56133, "h": 0, "t": 1, "k": 5, "note": "4D shooting game", "type": "3D game", "desc": "Shoot targets in 3D carnival games with Woody and Buzz. Parents against kids for the high score. It moves slowly and gets easier as you go.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/toy-story-mania/toy-story-mania-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/toy-story-land/0428ZO_0257AS_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-slinky-dog-ride-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/destinations/toy-story-land-campaign/wdwc-woodys-square-lunch-box-tarts-hero-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/destinations/toy-story-land-campaign/tsl-merch-storycard-toy-story-backbpack-16x9.jpg"]}, {"id": "e516f303-e82d-4fd3-8fbf-8e6ab624cf89", "park": "hs", "name": "Rock 'n' Roller Coaster Starring The Muppets", "lat": 28.35964, "lng": -81.56152, "h": 48, "t": 3, "k": 5, "note": "Fast launch with loops. Elysia just makes 48in. A family favourite", "type": "Coaster", "desc": "Launch from 0 to 57 mph in under 3 seconds into loops and corkscrews in the dark, with the Muppets. It is the most thrilling coaster at Hollywood Studios. Not for the faint-hearted.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/rock-n-roller-coaster-starring-the-muppets/0602ZK_2930AFN_A_xak-16x9.jpg", "gal": []}, {"id": "d58d9262-ec95-4161-80a0-07ca43b2f5f3", "park": "ak", "name": "Kali River Rapids", "lat": 28.35939, "lng": -81.5882, "h": 38, "t": 2, "k": 4, "note": "Priority ride. You will get soaked, so it is planned for a warm afternoon", "type": "River raft", "desc": "A round raft through jungle rapids and under a waterfall. You will get soaked, so bring a poncho or wear clothes that dry fast. A fun ride for all the family on a warm day.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kali-river-rapids/kali-river-rapids-07.jpg", "gal": []}, {"id": "4f391f0e-52be-4f9d-99d6-b3ae0373b43c", "park": "ak", "name": "Wildlife Express Train", "lat": 28.35981, "lng": -81.59142, "h": 0, "t": 1, "k": 2, "note": "Train to Conservation Station", "type": "Train", "desc": "A short train ride to Conservation Station, past the animals' backstage homes. You can see where they sleep and eat. It is calm and shady, and good for small kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/wildlife-express-train/wildlife-express-train-00.jpg", "gal": []}, {"id": "1b15c77b-0311-4171-8e59-7f38e6d60754", "park": "ak", "name": "Zootopia: Better Zoogether!", "lat": 28.35776, "lng": -81.59049, "h": 0, "t": 1, "k": 4, "note": "Zootopia show ride", "type": "4D show", "desc": "A 4D show where Judy Hopps and Nick Wilde take you on a tour of Zootopia's animals. It is cool, indoors and short, with wind and water effects. Good for a rest.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/zootopia-better-zoogether/4853600_Zootopia_BETTER_TOGETHER_Key_Visual_jrod_16x9-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/zootopia-better-zoogether/Zootopia-Meet-and-Greet-Characters-16x9.jpg"]}, {"id": "e7976e25-4322-4587-8ded-fb1d9dcbb83c", "park": "ak", "name": "Gorilla Falls Exploration Trail", "lat": 28.35995, "lng": -81.59215, "h": 0, "t": 1, "k": 3, "note": "Gorillas, walk at your own pace", "type": "Animal trail", "desc": "A walking trail to see gorillas, hippos underwater, meerkats and colourful birds. You can go at your own pace. It is shady in places, and quiet in the afternoon.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/gorilla-falls-exploration-trail/DAK22-Gorillas0223-4909-16x9.jpg", "gal": []}, {"id": "7a5af3b7-9bc1-4962-92d0-3ea9c9ce35f0", "park": "ak", "name": "Na'vi River Journey", "lat": 28.35476, "lng": -81.59219, "h": 0, "t": 1, "k": 4, "note": "Gentle boat ride", "type": "Boat ride", "desc": "A gentle boat through a glowing rainforest at night, ending with a giant singing Na'vi shaman. The plants glow in the dark. It is calm and beautiful, with a long queue.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/navi-river-journey/240824WS-_8751-1-1-16x9.jpg", "gal": []}, {"id": "1a8ea967-229a-42a0-8290-59b036c84e14", "park": "ak", "name": "Maharajah Jungle Trek", "lat": 28.35981, "lng": -81.5892, "h": 0, "t": 1, "k": 3, "note": "Tigers, walk at your own pace", "type": "Animal trail", "desc": "A walking trail through temple ruins to see tigers, giant bats and birds. You can go at your own pace. The animals are close, so watch quietly and you will see more.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/maharajah-jungle-trek/0807ZN_3868_JK_JB-16x9.jpg", "gal": []}, {"id": "24cf863c-b6ba-4826-a056-0b698989cbf7", "park": "ak", "name": "Avatar Flight of Passage", "lat": 28.35486, "lng": -81.59283, "h": 44, "t": 2, "k": 5, "note": "Best ride in the park. Go first", "type": "Flying ride", "desc": "Sit astride a banshee and fly over the floating mountains of Pandora. You feel it breathe beneath you, and the screen makes you feel like you are flying. Very popular, so go early.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/flight-of-passage/flight-of-passage-in-ride-16x9.jpg", "gal": []}, {"id": "32e01181-9a5f-4936-8a77-0dace1de836c", "park": "ak", "name": "Kilimanjaro Safaris", "lat": 28.35973, "lng": -81.59241, "h": 0, "t": 1, "k": 5, "note": "Animals are most awake in the morning", "type": "Safari", "desc": "Bump along in an open truck across the savanna to see real lions, giraffes, elephants, rhinos and hippos. The animals are free to roam. The best time is first thing in the morning, when they are most active.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kilimanjaro-safaris/kilimanjaro-safaris-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kilimanjaro-safaris/kilimanjaro-safaris-02.jpg"]}, {"id": "64a6915f-a835-4226-ba5c-8389fc4cade3", "park": "ak", "name": "Expedition Everest - Legend of the Forbidden Mountain", "lat": 28.35861, "lng": -81.5872, "h": 44, "t": 3, "k": 5, "note": "Coaster that goes backwards", "type": "Coaster", "desc": "A train climbs the mountain, the track breaks, and you race backwards in the dark before meeting the Yeti. The ride is fast, with twists and drops. It is rough in places, and the queue is long.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/expedition-everest/expedition-everest-day-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/photopass/attractions/everest-guests-photopass-16x9.jpg"]}, {"id": "d5dfc051-f951-40ac-8774-3e9961331ab9", "park": "ak", "name": "Bluey's Wild World at Conservation Station", "lat": 28.36533, "lng": -81.58872, "h": 0, "t": 1, "k": 2, "note": "", "type": "Play area", "desc": "A Bluey play world at Conservation Station. Kids can play the games from the show. It is a good break for little ones and a short wait.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/animal-care-at-conservation-station/Newt_-Emperor_Cast-Member-Animal-Keeper-Marietta-Cox-Holding-Newt_DAK-Conservation-Station_April-2025-16x9.jpg", "gal": [], "np": 1}, {"id": "91237556-7557-4b18-88a8-581254de96c6", "park": "ak", "name": "Jumping Junction", "lat": 28.36535, "lng": -81.58885, "h": 0, "t": 1, "k": 1, "note": "", "type": "Play area", "desc": "A play area with kangaroos and wallabies nearby. Kids can climb and run, and the animals are close. A good break for little ones and shady in the afternoon.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/jumping-junction/Kangaroos_Wallabies_LM-40-16x9.jpg", "gal": [], "np": 1}];
const FOOD=[{"id": "ab1b9ce7", "park": "mk", "name": "Pecos Bill Tall Tale Inn and Cafe", "lat": 28.41889, "lng": -81.5844, "land": "Frontierland", "kind": "q", "menu": "Burgers, chicken, fajitas and a big toppings bar. Lots of seats"}, {"id": "5135ff2e", "park": "mk", "name": "Cosmic Ray's Starlight Café", "lat": 28.41948, "lng": -81.57987, "land": "Tomorrowland", "kind": "q", "menu": "Chicken, burgers and sandwiches. The biggest counter in the park, quick service"}, {"id": "5af2c3a9", "park": "mk", "name": "Columbia Harbour House", "lat": 28.42003, "lng": -81.58251, "land": "Liberty Square", "kind": "q", "menu": "Fish, nuggets and soup. The upstairs rooms are calm, good for a rest"}, {"id": "4bbaa21d", "park": "mk", "name": "Pinocchio Village Haus", "lat": 28.42041, "lng": -81.58143, "land": "Fantasyland", "kind": "q", "menu": "Flatbreads and nuggets, right beside it's a small world"}, {"id": "4c1ccb9e", "park": "mk", "name": "The Friar's Nook", "lat": 28.42017, "lng": -81.58072, "land": "Fantasyland", "kind": "q", "menu": "Mac and cheese, hot dogs and tots"}, {"id": "48d0c81e", "park": "mk", "name": "Casey's Corner", "lat": 28.41811, "lng": -81.58128, "land": "Main Street", "kind": "q", "menu": "Hot dogs and fries, with a piano player"}, {"id": "ab89d1f3", "park": "mk", "name": "Gaston's Tavern", "lat": 28.42132, "lng": -81.58046, "land": "Fantasyland", "kind": "s", "menu": "Giant cinnamon roll"}, {"id": "a5098eb1", "park": "mk", "name": "Sunshine Tree Terrace", "lat": 28.41843, "lng": -81.58251, "land": "Adventureland", "kind": "s", "menu": "Citrus swirl and cold treats"}, {"id": "5f42b43a", "park": "mk", "name": "Sleepy Hollow", "lat": 28.41928, "lng": -81.58201, "land": "Liberty Square", "kind": "s", "menu": "Waffles and sweets"}, {"id": "be2c6511", "park": "mk", "name": "Golden Oak Outpost", "lat": 28.4186, "lng": -81.58473, "land": "Frontierland", "kind": "s", "menu": "Chicken nuggets and fries"}, {"id": "1b9a6231", "park": "mk", "name": "The Lunching Pad", "lat": 28.41842, "lng": -81.57925, "land": "Tomorrowland", "kind": "s", "menu": "Snacks and treats"}, {"id": "819fd147", "park": "mk", "name": "Main Street Confectionery", "lat": 28.41712, "lng": -81.58102, "land": "Main Street", "kind": "s", "menu": "Sweets and candy"}, {"id": "e847a8bd", "park": "mk", "name": "Be Our Guest Restaurant", "lat": 28.42125, "lng": -81.58071, "land": "Fantasyland", "kind": "t", "menu": "Dinner inside the Beast's castle. Book in the app"}, {"id": "6ea670b8", "park": "mk", "name": "Jungle Navigation Co. LTD Skipper Canteen", "lat": 28.41849, "lng": -81.58259, "land": "Adventureland", "kind": "t", "menu": "Silly skipper jokes with your meal. Book in the app"}, {"id": "c7444c22", "park": "ep", "name": "Connections Eatery", "lat": 28.37434, "lng": -81.54847, "land": "World Celebration", "kind": "q", "menu": "Pizza, burgers, wraps and bowls. Lots of seats near the front"}, {"id": "d3461b18", "park": "ep", "name": "Pizza al Taglio", "lat": 28.36751, "lng": -81.54814, "land": "Italy", "kind": "q", "menu": "Big pizza slices to go"}, {"id": "3f3ef6db", "park": "ep", "name": "Sommerfest", "lat": 28.36812, "lng": -81.5469, "land": "Germany", "kind": "q", "menu": "Bratwurst, pretzels and strudel"}, {"id": "ce284609", "park": "ep", "name": "Regal Eagle Smokehouse: Craft Drafts & Barbecue", "lat": 28.36758, "lng": -81.549, "land": "American Adventure", "kind": "q", "menu": "Barbecue ribs, brisket and chicken tenders. Big dining hall"}, {"id": "67186665", "park": "ep", "name": "Yorkshire County Fish Shop", "lat": 28.37028, "lng": -81.55177, "land": "United Kingdom", "kind": "q", "menu": "Fish and chips"}, {"id": "74f13ee5", "park": "ep", "name": "Tangierine Café: Flavors of the Medina", "lat": 28.3683, "lng": -81.55184, "land": "Morocco", "kind": "q", "menu": "Shawarma and hummus platters"}, {"id": "0b543ab9", "park": "ep", "name": "Crêpes À Emporter by La Crêperie de Paris", "lat": 28.36854, "lng": -81.5536, "land": "France", "kind": "s", "menu": "Crêpes to go, sweet or savoury"}, {"id": "85352291", "park": "ep", "name": "Karamell-Küche", "lat": 28.36836, "lng": -81.54695, "land": "Germany", "kind": "s", "menu": "Caramel sweets"}, {"id": "0e673d4b", "park": "ep", "name": "Fife & Drum Tavern", "lat": 28.36793, "lng": -81.54912, "land": "American Adventure", "kind": "s", "menu": "Turkey legs and snacks"}, {"id": "d4179c4c", "park": "ep", "name": "Garden Grill Restaurant", "lat": 28.37404, "lng": -81.55232, "land": "The Land", "kind": "t", "menu": "Family-style meal with Chip 'n' Dale while the room turns. Book in the app"}, {"id": "38892221", "park": "ep", "name": "Coral Reef Restaurant", "lat": 28.3751, "lng": -81.55046, "land": "The Seas", "kind": "t", "menu": "Sit beside the giant aquarium. Book in the app"}, {"id": "eb6a60d7", "park": "ep", "name": "Akershus Royal Banquet Hall", "lat": 28.37059, "lng": -81.54673, "land": "Norway", "kind": "t", "menu": "Princess meal, Elysia would love it. Book in the app, sells out"}, {"id": "83edcec8", "park": "hs", "name": "Backlot Express", "lat": 28.35589, "lng": -81.55839, "land": "Echo Lake", "kind": "q", "menu": "Burgers, chicken tenders and salads. Plenty of seats"}, {"id": "07b8c193", "park": "hs", "name": "Woody's Lunch Box", "lat": 28.35575, "lng": -81.56218, "land": "Toy Story Land", "kind": "q", "menu": "Grilled cheese, brisket and tots in a giant lunchbox"}, {"id": "451855cc", "park": "hs", "name": "Docking Bay 7 Food and Cargo", "lat": 28.35409, "lng": -81.56164, "land": "Galaxy's Edge", "kind": "q", "menu": "Star Wars food: chicken, ribs, noodle salad. Mobile order"}, {"id": "4ea1129c", "park": "hs", "name": "Ronto Roasters", "lat": 28.35434, "lng": -81.56165, "land": "Galaxy's Edge", "kind": "q", "menu": "The big Ronto wrap, quick"}, {"id": "a595b641", "park": "hs", "name": "Catalina Eddie's", "lat": 28.35891, "lng": -81.56028, "land": "Sunset Boulevard", "kind": "q", "menu": "Pizza slices near Tower of Terror"}, {"id": "a8804f66", "park": "hs", "name": "Rosie's All-American Café", "lat": 28.35882, "lng": -81.56027, "land": "Sunset Boulevard", "kind": "q", "menu": "Burgers and chicken tenders, good before Fantasmic"}, {"id": "1ae86482", "park": "hs", "name": "ABC Commissary", "lat": 28.35606, "lng": -81.55987, "land": "Echo Lake", "kind": "q", "menu": "Burgers and bowls, indoors"}, {"id": "6a696644", "park": "hs", "name": "Milk Stand", "lat": 28.35431, "lng": -81.5623, "land": "Galaxy's Edge", "kind": "s", "menu": "Blue or green milk"}, {"id": "43891eb1", "park": "hs", "name": "Kat Saka's Kettle", "lat": 28.35432, "lng": -81.56147, "land": "Galaxy's Edge", "kind": "s", "menu": "Flavoured popcorn"}, {"id": "d9dbd260", "park": "hs", "name": "Sci-Fi Dine-In Theater Restaurant", "lat": 28.3559, "lng": -81.55949, "land": "Commissary Lane", "kind": "t", "menu": "Eat in a little car at a drive-in. Book in the app"}, {"id": "c600282c", "park": "hs", "name": "50's Prime Time Café", "lat": 28.35744, "lng": -81.55888, "land": "Echo Lake", "kind": "t", "menu": "Comfort food where 'Mom' tells you to eat your veg. Book in the app"}, {"id": "7aa4f221", "park": "ak", "name": "Satu'li Canteen", "lat": 28.35603, "lng": -81.59244, "land": "Pandora", "kind": "q", "menu": "Build-a-bowl with chicken, beef or shrimp. The best counter in the park"}, {"id": "6730b8bb", "park": "ak", "name": "Flame Tree Barbecue", "lat": 28.35734, "lng": -81.58954, "land": "Discovery Island", "kind": "q", "menu": "Ribs, chicken and pulled pork at waterside tables"}, {"id": "625821c3", "park": "ak", "name": "Pizzafari", "lat": 28.35722, "lng": -81.59129, "land": "Discovery Island", "kind": "q", "menu": "Pizza and salads indoors, cool and quiet"}, {"id": "665cc4c1", "park": "ak", "name": "Harambe Market", "lat": 28.35916, "lng": -81.59137, "land": "Africa", "kind": "q", "menu": "Grilled chicken and ribs, near the Safari"}, {"id": "859a02c9", "park": "ak", "name": "Zuri's Sweet Shop", "lat": 28.35907, "lng": -81.59161, "land": "Africa", "kind": "s", "menu": "Ice cream and cupcakes"}, {"id": "d58db4d0", "park": "ak", "name": "Tusker House Restaurant", "lat": 28.35858, "lng": -81.5921, "land": "Africa", "kind": "t", "menu": "Buffet with Donald, Daisy, Mickey and Goofy. Book in the app"}, {"id": "224d803c", "park": "ak", "name": "Rainforest Cafe at Disney's Animal Kingdom", "lat": 28.35478, "lng": -81.59039, "land": "Park entrance", "kind": "t", "menu": "Jungle meal with moving animals, just outside the gate"}];
const SHOWS=[{"id": "22b78ed9", "park": "mk", "name": "Happily Ever After", "lat": 28.41917, "lng": -81.5812, "show": true, "type": "Fireworks", "mins": 18, "pref": "20:00", "desc": "Castle projections, music and fireworks over Cinderella Castle. Best views are Main Street or the hub in front of the castle. Arrive 45 minutes early.", "note": "", "t": [], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/cinderella-castle/MK17-HappilyEverAfter0507-263_1-16x9.jpg"}, {"id": "d69261dc", "park": "mk", "name": "Disney Starlight: Dream the Night Away", "lat": 28.41686, "lng": -81.58119, "show": true, "type": "Parade", "mins": 25, "pref": "18:45", "desc": "Night parade of glowing floats and characters. Find a spot on the route 30 minutes early.", "note": "", "t": ["18:45", "21:45"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/starlight/0712ZL_0760OK_JB-16x9.jpg"}, {"id": "46a67154", "park": "mk", "name": "Frozen Holiday Surprise", "lat": 28.41921, "lng": -81.5812, "show": true, "type": "Show", "mins": 20, "pref": "18:15", "desc": "Anna, Elsa and Olaf bring a holiday story and songs to the castle stage.", "note": "", "t": ["18:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/mickeys-very-merry-christmas-party/event-guide/2025/1219ZN_4617SD_JRoh-1-16x9.jpg"}, {"id": "4c31b3ad", "park": "mk", "name": "Mickey's Magical Friendship Faire", "lat": 28.41917, "lng": -81.5812, "show": true, "type": "Show", "mins": 15, "pref": "11:35", "desc": "Mickey and friends in a short song and dance show on the castle stage.", "note": "", "t": ["10:00", "11:10", "12:50", "14:00", "16:10"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/mickeys-magical-friendship-faire1/0803ZN_2161JK_JB-16x9.jpg"}, {"id": "ee56b2f3", "park": "mk", "name": "Disney Festival of Fantasy Parade", "lat": 28.41895, "lng": -81.58379, "show": true, "type": "Parade", "mins": 20, "pref": "14:00", "desc": "Big daytime parade with floats from Disney films, along Main Street to Liberty Square.", "note": "", "t": [], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/entertainment/magic-kingdom/festival-fantasy-parade/festival-of-fantasy-pinocchio-16x9.jpg"}, {"id": "f819079e", "park": "mk", "name": "Disney Adventure Friends Cavalcade", "lat": 28.41686, "lng": -81.58119, "show": true, "type": "Parade", "mins": 15, "pref": "11:05", "desc": "A short cavalcade of characters through the park.", "note": "", "t": [], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/disney-adventure-cavalcade/0804ZN_0015_JK_JB-16x9.jpg"}, {"id": "15041177", "park": "ep", "name": "Candlelight Processional", "lat": 28.36834, "lng": -81.54944, "show": true, "type": "Show", "mins": 40, "pref": "18:30", "desc": "A celebrity narrator tells the Christmas story with a choir and orchestra at America Gardens Theatre. Arrive 45 minutes early for a seat.", "note": "Optional paid dining package gives a guaranteed seat. Price is in the Disney app.", "t": ["16:45", "18:30", "20:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1216ZN_0899KP_JB_R2-16x9.jpg"}, {"id": "3dbf1ff2", "park": "ep", "name": "Luminous The Symphony of Us", "lat": 28.36976, "lng": -81.54712, "show": true, "type": "Fireworks", "mins": 15, "pref": "21:15", "desc": "Fireworks and music over World Showcase Lagoon. Good views from around the lagoon.", "note": "", "t": ["21:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/luminous-the-symphony-of-us/0215ZM_0426SD_R2_xak-16x9.jpg"}, {"id": "60cd5f33", "park": "ep", "name": "JOYFUL! A Celebration of the Season", "lat": 28.37363, "lng": -81.54975, "show": true, "type": "Show", "mins": 20, "pref": "14:00", "desc": "Live holiday music and dancing on the World Showcase stage.", "note": "", "t": ["14:00", "15:05", "16:10", "17:10"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1210ZL_1783AFN_xak-1-16x9.jpg"}, {"id": "016df02f", "park": "ep", "name": "See Santa Claus in Communicore Hall", "lat": 28.37378, "lng": -81.55003, "show": true, "type": "Character", "mins": 20, "pref": "10:00", "desc": "Visit Santa Claus in CommuniCore Hall.", "note": "", "t": ["10:00", "11:30", "13:00", "14:30", "16:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1209ZL_3629AFN_xak-1-16x9.jpg"}, {"id": "f8dfc8f9", "park": "ep", "name": "United Kingdom Pavilion – Father Christmas", "lat": 28.3705, "lng": -81.55187, "show": true, "type": "Show", "mins": 10, "pref": "11:45", "desc": "Father Christmas tells a story in the UK pavilion.", "note": "", "t": ["11:45", "12:30", "13:20", "14:05", "15:50", "16:45", "17:35", "18:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "dec242f1", "park": "ep", "name": "France Pavilion – Père Noël", "lat": 28.36899, "lng": -81.55273, "show": true, "type": "Show", "mins": 10, "pref": "11:05", "desc": "Père Noël tells a story in the France pavilion.", "note": "", "t": ["10:00", "11:05", "12:10", "12:50", "14:20", "15:25", "16:30", "17:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "59077748", "park": "ep", "name": "Italy Pavilion – La Befana", "lat": 28.36767, "lng": -81.54823, "show": true, "type": "Show", "mins": 10, "pref": "11:30", "desc": "La Befana tells her story in the Italy pavilion.", "note": "", "t": ["11:30", "12:15", "13:00", "13:55", "15:30", "16:15", "17:00", "17:40"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "42328c39", "park": "hs", "name": "Fantasmic!", "lat": 28.36123, "lng": -81.55823, "show": true, "type": "Show", "mins": 30, "pref": "18:30", "desc": "Mickey's dream with water screens, fire and villains. Fills fast, so arrive 60 to 90 minutes early. Some scenes are loud and dark for little ones.", "note": "Optional paid dining package gives a guaranteed seat. Price is in the Disney app.", "t": ["18:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/fantasmic/1024ZO_3792AFN_xak-16x9.jpg"}, {"id": "375197ac", "park": "hs", "name": "Beauty and the Beast – Live on Stage", "lat": 28.35912, "lng": -81.55935, "show": true, "type": "Show", "mins": 30, "pref": "12:00", "desc": "The live stage musical of the film, in an air-conditioned theatre. A good rest.", "note": "", "t": ["14:30", "15:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/beauty-and-the-beast-live-on-stage/beauty-and-the-beast-live-on-stage-06.jpg"}, {"id": "d91a0e9a", "park": "hs", "name": "For the First Time in Forever: A Frozen Sing-Along Celebration", "lat": 28.35682, "lng": -81.55969, "show": true, "type": "Show", "mins": 25, "pref": "11:00", "desc": "A sing-along with Frozen favourites.", "note": "", "t": ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "15:50"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/frozen-sing-along-celebration/summer-update-00.jpg"}, {"id": "7357772c", "park": "hs", "name": "Indiana Jones Epic Stunt Spectacular!", "lat": 28.35665, "lng": -81.55838, "show": true, "type": "Show", "mins": 30, "pref": "12:00", "desc": "Stunt show with chases and explosions. It is loud.", "note": "", "t": ["10:45", "12:00", "13:15", "15:15", "16:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/indiana-jones-epic-stunt-spectacular/indiana-jones-epic-stunt-spectacular-00.jpg"}, {"id": "a7763ca6", "park": "hs", "name": "The Little Mermaid – A Musical Adventure", "lat": 28.35749, "lng": -81.56085, "show": true, "type": "Show", "mins": 20, "pref": "11:10", "desc": "A short live musical of The Little Mermaid.", "note": "", "t": ["11:45", "12:20", "12:55", "13:30", "14:05", "14:40", "15:15", "15:50", "16:25", "17:00", "17:35", "18:10", "18:45"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/the-little-mermaid-a-musical-adventure/0520ZL_3204SD_jrod_r2-16x9.jpg"}, {"id": "3a4e0f49", "park": "ak", "name": "Festival of the Lion King", "lat": 28.35811, "lng": -81.59264, "show": true, "type": "Show", "mins": 30, "pref": "11:00", "desc": "Songs, acrobats and costumes from The Lion King, in a big air-conditioned theatre.", "note": "", "t": ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/animal-kingdom/festival-of-the-lion-king/festival-of-the-lion-king-gallery00.jpg"}, {"id": "95712b31", "park": "ak", "name": "Finding Nemo: The Big Blue... and Beyond!", "lat": 28.3574, "lng": -81.58746, "show": true, "type": "Show", "mins": 40, "pref": "12:00", "desc": "A puppet and music show of Finding Nemo, indoors.", "note": "", "t": ["11:00", "12:00", "13:00", "14:30", "15:30", "16:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/Nemo_Hero-16x9.jpg"}, {"id": "2a55aee6", "park": "ak", "name": "Tree of Life Awakenings", "lat": 28.35799, "lng": -81.5906, "show": true, "type": "Show", "mins": 8, "pref": "18:00", "desc": "Animal projections and holiday stories on the Tree of Life after dark.", "note": "", "t": ["18:05"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tree-of-life/0926ZP_2586DR_xak-16x9.jpg"}, {"id": "54bacde1", "park": "ak", "name": "Merry Menagerie", "lat": 28.35713, "lng": -81.59037, "show": true, "type": "Show", "mins": 20, "pref": "09:45", "desc": "Giant puppet animals dressed for winter, near Discovery Island.", "note": "", "t": ["09:45", "13:25"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/experience/1220ZN_12291SD_JB_R1-16x9.jpg"}];
const DAYS=[
 {
  "date": "2026-12-17",
  "park": null,
  "title": "Travel day",
  "rides": [],
  "steps": [
   "10:15 Pickup at home for Heathrow Terminal 3",
   "14:30 VS91 departs Heathrow",
   "19:10 Land at Orlando (MCO), then to Disney's Caribbean Beach Resort",
   "Early night. Jet lag will wake everyone around 5am, which is perfect for tomorrow"
  ],
  "xmas": [],
  "food": [
   [
    "Dinner, about 9pm",
    "Landing at 19:10 means a late dinner. Centertown Market, the hotel food court, is the easy one. Uses 1 meal credit each",
    []
   ]
  ],
  "shows": [],
  "travel": [
   [
    "Take",
    "Your own transport from Orlando airport to the hotel. It is not part of the package"
   ],
   [
    "Time",
    "About 20 to 30 min by car. Hotel: 900 Cayman Way, Disney's Caribbean Beach Resort"
   ],
   [
    "Then",
    "Free Disney buses and the Skyliner start tomorrow. Nothing to book"
   ]
  ]
 },
 {
  "date": "2026-12-18",
  "park": "hs",
  "title": "Hollywood Studios, visit 1: Star Wars: Rise of the Resistance first",
  "rides": [
   "1a2e70d9-50d5-4140-b69e-799e950f7d18",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14",
   "e516f303-e82d-4fd3-8fbf-8e6ab624cf89",
   "9211adc9-b296-4667-8e97-b40cf76108e4"
  ],
  "steps": [
   "Leave the hotel at 7:40 am: Skyliner, direct line from the resort",
   "Early Entry 8:05 am. Rides in this order: Star Wars: Rise of the Resistance (about 22 min wait), Mickey & Minnie's Runaway Railway (about 52 min wait)",
   "After Fantasmic, the Sunset Boulevard lines are short: Rock 'n' Roller Coaster Starring The Muppets (about 28 min wait), Vacation Fun - An Original Animated Short with Mickey & Minnie",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Fantasmic! at 6:30 pm: be in place about 45 min early"
  ],
  "xmas": [
   "Sunset Seasons Greetings: holiday projections on Tower of Terror after dark",
   "Fantasmic! in the evening",
   "Hollywood Studios is open to 9:00 pm tonight (no Jollywood party)"
  ],
  "food": [
   [
    "Breakfast, 7:10",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 7:40 for Early Entry at 8:00",
    []
   ],
   [
    "Snack, about 10am",
    "Near Mickey & Minnie's Runaway Railway",
    [
     "43891eb1",
     "6a696644"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Mickey & Minnie's Runaway Railway",
    [
     "1ae86482",
     "07b8c193",
     "83edcec8"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Fantasmic!. Counter service takes a meal credit",
    [
     "a595b641",
     "a8804f66"
    ]
   ]
  ],
  "shows": [
   "d91a0e9a",
   "a7763ca6",
   "375197ac",
   "7357772c",
   "42328c39"
  ],
  "at": {
   "1a2e70d9-50d5-4140-b69e-799e950f7d18": "08:05",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14": "08:42",
   "e516f303-e82d-4fd3-8fbf-8e6ab624cf89": "19:20",
   "9211adc9-b296-4667-8e97-b40cf76108e4": "20:03"
  },
  "bonus": []
 },
 {
  "date": "2026-12-19",
  "park": "hs",
  "title": "Hollywood Studios, visit 2: Slinky Dog Dash first",
  "rides": [
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1",
   "d56506e2-6ad3-443a-8065-fea37987248d",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec",
   "1a2e70d9-50d5-4140-b69e-799e950f7d18",
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f",
   "6f6998e8-a629-412c-b964-2cb06af8e26b",
   "e516f303-e82d-4fd3-8fbf-8e6ab624cf89"
  ],
  "steps": [
   "Leave the hotel at 7:40 am: Skyliner, direct line from the resort",
   "From 8:32 am. Rides in this order: Slinky Dog Dash, Alien Swirling Saucers, Toy Story Mania!, Star Tours – The Adventures Continue, Star Wars: Rise of the Resistance",
   "After lunch, slow down: Millennium Falcon: Smugglers Run, then a show or a rest",
   "Evening, before the show: The Twilight Zone Tower of Terror, Rock 'n' Roller Coaster Starring The Muppets",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Fantasmic! at 6:30 pm: be in place about 45 min early"
  ],
  "xmas": [
   "Sunset Seasons Greetings: holiday projections on Tower of Terror after dark",
   "Fantasmic! in the evening",
   "Hollywood Studios is open to 7:00 pm tonight, it closes early for the Jollywood Nights party"
  ],
  "food": [
   [
    "Breakfast, 7:10",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 7:40 for Early Entry at 8:00",
    []
   ],
   [
    "Snack, about 10am",
    "Near Toy Story Mania!",
    [
     "43891eb1",
     "6a696644"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Star Wars: Rise of the Resistance",
    [
     "4ea1129c",
     "451855cc",
     "1ae86482"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Fantasmic!. Counter service takes a meal credit",
    [
     "a595b641",
     "a8804f66"
    ]
   ]
  ],
  "shows": [
   "a7763ca6",
   "42328c39"
  ],
  "at": {
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1": "08:32",
   "d56506e2-6ad3-443a-8065-fea37987248d": "09:24",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5": "09:29",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec": "10:34",
   "1a2e70d9-50d5-4140-b69e-799e950f7d18": "10:40",
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f": "12:54",
   "6f6998e8-a629-412c-b964-2cb06af8e26b": "17:58",
   "e516f303-e82d-4fd3-8fbf-8e6ab624cf89": "17:58"
  },
  "bonus": [],
  "again": []
 },
 {
  "date": "2026-12-20",
  "park": "ep",
  "title": "EPCOT, visit 1: Test Track first",
  "rides": [
   "37ae57c5-feaf-4e47-8f27-4b385be200f0",
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0",
   "75449e85-c410-4cef-a368-9d2ea5d52b58",
   "fb076275-0570-4d62-b2a9-4d6515130fa3"
  ],
  "steps": [
   "Leave the hotel at 8:00 am: Skyliner, change at Riviera for the International Gateway (by France)",
   "From 9:13 am. Rides in this order: Test Track, Remy's Ratatouille Adventure",
   "After lunch, slow down: Journey Into Imagination With Figment, then a show or a rest",
   "Evening, before the show: The Seas with Nemo & Friends",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Luminous The Symphony of Us at 9:15 pm: be in place about 45 min early"
  ],
  "xmas": [
   "JOYFUL! A Celebration of the Season, afternoon shows",
   "Holiday storytellers round World Showcase: Father Christmas (UK), Pere Noel (France), La Befana (Italy)",
   "Meet Santa Claus in CommuniCore Hall (last day 24 Dec)",
   "Guardians of the Galaxy plays Christmas songs this season",
   "Luminous fireworks at 21:15"
  ],
  "food": [
   [
    "Breakfast, 7:30",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 8:00 for Early Entry at 8:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near Test Track",
    [
     "85352291",
     "0e673d4b"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Remy's Ratatouille Adventure",
    [
     "74f13ee5",
     "67186665"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Luminous The Symphony of Us. Counter service takes a meal credit",
    [
     "3f3ef6db",
     "d3461b18",
     "ce284609"
    ]
   ],
   [
    "Treat before the fireworks",
    "Eat it on the way to the viewing spot",
    [
     "0b543ab9"
    ]
   ]
  ],
  "shows": [
   "016df02f",
   "dec242f1",
   "59077748",
   "f8dfc8f9",
   "60cd5f33"
  ],
  "at": {
   "37ae57c5-feaf-4e47-8f27-4b385be200f0": "09:13",
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0": "10:01",
   "75449e85-c410-4cef-a368-9d2ea5d52b58": "14:34",
   "fb076275-0570-4d62-b2a9-4d6515130fa3": "16:27"
  },
  "bonus": [],
  "again": []
 },
 {
  "date": "2026-12-21",
  "park": "ep",
  "title": "EPCOT, visit 2: Soarin' Across America first",
  "rides": [
   "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807"
  ],
  "steps": [
   "Leave the hotel at 8:00 am: Skyliner, change at Riviera for the International Gateway (by France)",
   "From 9:54 am. Rides in this order: Frozen Ever After, Mission: SPACE, Soarin' Across America",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Candlelight Processional at 4:45 pm: join the queue about an hour before",
   "Luminous The Symphony of Us at 9:15 pm: be in place about 45 min early"
  ],
  "xmas": [
   "Candlelight Processional at America Gardens Theatre, 16:45, 18:30 and 20:00",
   "JOYFUL! A Celebration of the Season, afternoon shows",
   "Holiday storytellers round World Showcase: Father Christmas (UK), Pere Noel (France), La Befana (Italy)",
   "Meet Santa Claus in CommuniCore Hall (last day 24 Dec)",
   "Guardians of the Galaxy plays Christmas songs this season",
   "Luminous fireworks at 21:15"
  ],
  "food": [
   [
    "Breakfast, 7:30",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 8:00 for Early Entry at 8:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near Frozen Ever After",
    [
     "85352291",
     "0e673d4b"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Soarin' Across America",
    [
     "67186665",
     "c7444c22"
    ]
   ],
   [
    "Dinner, 5:45",
    "After Candlelight, which ends about 5:30. Counter service takes a meal credit",
    [
     "3f3ef6db",
     "d3461b18",
     "ce284609"
    ]
   ],
   [
    "Treat before the fireworks",
    "Eat it on the way to the viewing spot",
    [
     "0b543ab9"
    ]
   ]
  ],
  "shows": [
   "016df02f",
   "dec242f1",
   "59077748",
   "f8dfc8f9",
   "60cd5f33",
   "15041177"
  ],
  "at": {
   "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0": "09:54",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0": "10:37",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807": "11:21"
  },
  "bonus": [],
  "again": []
 },
 {
  "date": "2026-12-22",
  "park": "ak",
  "title": "Animal Kingdom, visit 1: Expedition Everest first",
  "rides": [
   "64a6915f-a835-4226-ba5c-8389fc4cade3",
   "d58d9262-ec95-4161-80a0-07ca43b2f5f3",
   "24cf863c-b6ba-4826-a056-0b698989cbf7",
   "32e01181-9a5f-4936-8a77-0dace1de836c",
   "e7976e25-4322-4587-8ded-fb1d9dcbb83c",
   "4f391f0e-52be-4f9d-99d6-b3ae0373b43c",
   "1a8ea967-229a-42a0-8290-59b036c84e14"
  ],
  "steps": [
   "Leave the hotel at 6:50 am: Bus from Caribbean Beach (about 20 min)",
   "From 10:09 am. Rides in this order: Expedition Everest - Legend of the Forbidden Mountain, Kali River Rapids",
   "After lunch, slow down: Avatar Flight of Passage, Kilimanjaro Safaris (about 39 min wait), then a show or a rest",
   "Only if there is energy left, a few extra rides: Gorilla Falls Exploration Trail, Wildlife Express Train (about 16 min wait), Maharajah Jungle Trek",
   "Leave by about 1:57 pm for the pool and a rest, early dinner at the hotel",
   "Magic Kingdom closes at 6pm tonight for a ticketed party, so today is the right day to skip it"
  ],
  "xmas": [
   "Merry Menagerie: giant puppet animals dressed for winter, near Discovery Island (morning and early afternoon)",
   "Tree of Life Awakenings after dark, with holiday stories on the tree"
  ],
  "food": [
   [
    "Breakfast, 6:20",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 6:50 for Early Entry at 7:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near the entrance",
    [
     "859a02c9"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Kali River Rapids",
    [
     "6730b8bb",
     "665cc4c1"
    ]
   ],
   [
    "Dinner, 5:30",
    "Rest first. Hotel food court, or a counter-service place at Disney Springs. Centertown Market uses a meal credit",
    []
   ]
  ],
  "shows": [
   "54bacde1",
   "3a4e0f49",
   "95712b31",
   "2a55aee6"
  ],
  "at": {
   "64a6915f-a835-4226-ba5c-8389fc4cade3": "10:09",
   "d58d9262-ec95-4161-80a0-07ca43b2f5f3": "10:58",
   "24cf863c-b6ba-4826-a056-0b698989cbf7": "12:18",
   "32e01181-9a5f-4936-8a77-0dace1de836c": "13:10",
   "e7976e25-4322-4587-8ded-fb1d9dcbb83c": "14:41",
   "4f391f0e-52be-4f9d-99d6-b3ae0373b43c": "15:16",
   "1a8ea967-229a-42a0-8290-59b036c84e14": "15:59"
  },
  "bonus": [
   "1a8ea967-229a-42a0-8290-59b036c84e14",
   "4f391f0e-52be-4f9d-99d6-b3ae0373b43c",
   "e7976e25-4322-4587-8ded-fb1d9dcbb83c"
  ],
  "again": []
 },
 {
  "date": "2026-12-23",
  "park": null,
  "title": "Disney Springs and pool day",
  "rides": [],
  "steps": [
   "No alarm today: sleep in. Breakfast at Centertown Market, the hotel food court",
   "About 10:30 am to 2:30 pm: swim at the hotel. The main pool at Old Port Royale has the pirate fort and water slides. Forecast about 28°C, the warmest part of the day",
   "Lunch at Centertown Market, then showers and change",
   "About 3 pm: free Disney bus from the hotel to Disney Springs (about 20 min)",
   "As soon as you arrive, join Santa's virtual queue (Disney Springs page: near Disney's Pin Traders, Marketplace side, until 24 Dec, subject to availability). Today beats tomorrow, his last day",
   "Christmas Tree Stroll: pick up the free sticker map (The LEGO Store is one of the pick-up shops), find the themed trees, new this year Bluey and Monsters, Inc., and hand it in for a prize. About 1 to 2 hours",
   "Shopping: World of Disney for souvenirs, The LEGO Store, the Hallmark Holiday Pop-Up",
   "After sunset (about 5:30 pm): snow falls round the Town Center Christmas tree about every half hour. The trees are lit too",
   "Dinner at Disney Springs, or back at Centertown Market, which always takes the meal credit",
   "Bus back to the hotel by about 8:30 pm. Early night: tomorrow is a park day"
  ],
  "xmas": [
   "Santa at Disney Springs, last day 24 Dec: join the virtual queue when you get there",
   "Christmas Tree Stroll, free, with a sticker map and a prize",
   "Snowfall round the Town Center tree after dark, about every half hour",
   "Holiday live music and roaming entertainment round Disney Springs"
  ],
  "food": [
   [
    "Breakfast, when you wake",
    "Centertown Market, the hotel food court. Uses a meal credit",
    []
   ],
   [
    "Lunch, about 1pm",
    "Centertown Market, near the pool",
    []
   ],
   [
    "Dinner, about 6:30",
    "Disney Springs (ask whether they take the meal credit) or Centertown Market back at the hotel",
    []
   ]
  ],
  "shows": [],
  "at": {},
  "bonus": [],
  "again": [],
  "travel": [
   [
    "Take",
    "Free Disney bus from Caribbean Beach to Disney Springs"
   ],
   [
    "Time",
    "About 20 min"
   ],
   [
    "Back",
    "From the Caribbean Beach stop at the Disney Springs bus station"
   ]
  ]
 },
 {
  "date": "2026-12-24",
  "park": "mk",
  "title": "Magic Kingdom, visit 1: TRON Lightcycle / Run first",
  "rides": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "0d94ad60-72f0-4551-83a6-ebaecdd89737",
   "f163ddcd-43e1-488d-8276-2381c1db0a39",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "7c5e1e02-3a44-4151-9005-44066d5ba1da",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4",
   "72c7343a-f7fb-4f66-95df-c91016de7338",
   "2551a77d-023f-4ab1-9a19-8afec0190f39",
   "e39b831b-7731-49bb-815b-289b4f49a9fd",
   "2ebfb38c-5cb5-4de1-86c0-f7af14188022"
  ],
  "steps": [
   "Leave the hotel at 6:45 am: Bus from Caribbean Beach (about 25 min)",
   "Lightning Lane Multi Pass: in the Disney app, book The Many Adventures of Winnie the Pooh (arrival near 10:59 am), Buzz Lightyear's Space Ranger Spin (arrival near 5:23 pm), Space Mountain (arrival near 9:38 am). After riding one, book the next ride marked Lightning Lane below. TRON and Seven Dwarfs Mine Train are not in the pass: standby",
   "Rain likely around 2:00 pm to 11:00 pm (up to 79%). The plan puts indoor rides then. Bring ponchos",
   "Early Entry 7:39 am. Rides in this order: TRON Lightcycle / Run (about 22 min wait), Big Thunder Mountain Railroad (about 25 min wait), Pirates of the Caribbean, Space Mountain (about 35 min wait), The Barnstormer (about 24 min wait), The Many Adventures of Winnie the Pooh (about 48 min wait)",
   "After lunch, slow down: Tomorrowland Speedway (about 24 min wait), Seven Dwarfs Mine Train (about 72 min wait), then a show or a rest",
   "Evening, before the show: Tomorrowland Transit Authority PeopleMover (about 24 min wait), Buzz Lightyear's Space Ranger Spin (about 36 min wait), Haunted Mansion (about 28 min wait)",
   "Only if there is energy left, a few extra rides: Mickey's PhilharMagic (about 18 min wait), Walt Disney World Railroad - Main Street, U.S.A., The Hall of Presidents",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Happily Ever After at 8:00 pm: be in place about 45 min early"
  ],
  "xmas": [
   "Disney Starlight: Dream the Night Away, the night parade",
   "Frozen Holiday Surprise on the castle stage in the evening",
   "Happily Ever After fireworks",
   "Mickey's Once Upon a Christmastime Parade is part of the paid Christmas party, so skip it. The free Disney Festival of Fantasy Parade runs in the afternoon",
   "Jingle Cruise is best after dark with the lights on"
  ],
  "food": [
   [
    "Breakfast, 6:15",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 6:45 for Early Entry at 7:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near Space Mountain",
    [
     "1b9a6231",
     "ab89d1f3"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near The Many Adventures of Winnie the Pooh",
    [
     "4c1ccb9e",
     "5135ff2e",
     "4bbaa21d"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Happily Ever After. Counter service takes a meal credit",
    [
     "48d0c81e",
     "5af2c3a9",
     "ab1b9ce7"
    ]
   ],
   [
    "Treat before the fireworks",
    "Eat it on the way to the viewing spot",
    [
     "5f42b43a",
     "a5098eb1"
    ]
   ]
  ],
  "shows": [
   "f819079e",
   "4c31b3ad",
   "ee56b2f3",
   "46a67154",
   "d69261dc",
   "22b78ed9"
  ],
  "at": {
   "5a43d1a7-ad53-4d25-abfe-25625f0da304": "07:39",
   "de3309ca-97d5-4211-bffe-739fed47e92f": "08:23",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d": "09:00",
   "b2260923-9315-40fd-9c6b-44dd811dbe64": "09:38",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48": "10:24",
   "0d94ad60-72f0-4551-83a6-ebaecdd89737": "10:59",
   "f163ddcd-43e1-488d-8276-2381c1db0a39": "13:02",
   "9d4d5229-7142-44b6-b4fb-528920969a2c": "13:38",
   "7c5e1e02-3a44-4151-9005-44066d5ba1da": "15:03",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4": "16:45",
   "72c7343a-f7fb-4f66-95df-c91016de7338": "17:23",
   "2551a77d-023f-4ab1-9a19-8afec0190f39": "18:18",
   "e39b831b-7731-49bb-815b-289b4f49a9fd": "20:57",
   "2ebfb38c-5cb5-4de1-86c0-f7af14188022": "21:32"
  },
  "bonus": [
   "2ebfb38c-5cb5-4de1-86c0-f7af14188022",
   "7c5e1e02-3a44-4151-9005-44066d5ba1da",
   "e39b831b-7731-49bb-815b-289b4f49a9fd"
  ],
  "again": [],
  "ll": [
   "0d94ad60-72f0-4551-83a6-ebaecdd89737",
   "72c7343a-f7fb-4f66-95df-c91016de7338",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "2551a77d-023f-4ab1-9a19-8afec0190f39",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "f163ddcd-43e1-488d-8276-2381c1db0a39"
  ]
 },
 {
  "date": "2026-12-25",
  "park": "mk",
  "title": "Magic Kingdom, visit 2: TRON Lightcycle / Run first",
  "rides": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "86a41273-5f15-4b54-93b6-829f140e5161",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "f5aad2d4-a419-4384-bd9a-42f86385c750",
   "d9d12438-d999-4482-894b-8955fdb20ccf",
   "0f57cecf-5502-4503-8bc3-ba84d3708ace",
   "6fd1e225-53a0-4a80-a577-4bbc9a471075",
   "796b0a25-c51e-456e-9bb8-50a324e301b3"
  ],
  "steps": [
   "Leave the hotel at 6:45 am: Bus from Caribbean Beach (about 25 min)",
   "Lightning Lane Multi Pass: in the Disney app, book Tiana's Bayou Adventure (arrival near 1:12 pm), Big Thunder Mountain Railroad again (arrival near 9:45 am), Peter Pan's Flight (arrival near 8:48 am). After riding one, book the next ride marked Lightning Lane below. TRON and Seven Dwarfs Mine Train are not in the pass: standby",
   "Early Entry 7:39 am. Rides in this order: TRON Lightcycle / Run again (about 22 min wait), Space Mountain again (about 20 min wait), Peter Pan's Flight (about 42 min wait), Big Thunder Mountain Railroad again (about 55 min wait), The Barnstormer again (about 25 min wait)",
   "After lunch, slow down: Tiana's Bayou Adventure (about 69 min wait), then a show or a rest",
   "Evening, before the show: Seven Dwarfs Mine Train again (about 75 min wait), \"it's a small world\" (about 17 min wait), Astro Orbiter (about 16 min wait)",
   "Only if there is energy left, a few extra rides: Country Bear Musical Jamboree, Walt Disney's Enchanted Tiki Room, Jingle Cruise",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Happily Ever After at 8:00 pm: be in place about 45 min early",
   "Presents at the hotel first. Christmas Day is the busiest day of the year, so eat early"
  ],
  "xmas": [
   "Disney Starlight: Dream the Night Away, the night parade",
   "Frozen Holiday Surprise on the castle stage in the evening",
   "Happily Ever After fireworks",
   "Mickey's Once Upon a Christmastime Parade is part of the paid Christmas party, so skip it. The free Disney Festival of Fantasy Parade runs in the afternoon",
   "Jingle Cruise is best after dark with the lights on"
  ],
  "food": [
   [
    "Breakfast, 6:15",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 6:45 for Early Entry at 7:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near Big Thunder Mountain Railroad",
    [
     "be2c6511",
     "5f42b43a"
    ]
   ],
   [
    "Lunch, 11:00",
    "Busiest week of the year, so eat early or after 1:30pm. Near The Barnstormer",
    [
     "5135ff2e",
     "4c1ccb9e",
     "4bbaa21d"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Happily Ever After. Counter service takes a meal credit",
    [
     "48d0c81e",
     "5af2c3a9",
     "ab1b9ce7"
    ]
   ],
   [
    "Treat before the fireworks",
    "Eat it on the way to the viewing spot",
    [
     "a5098eb1",
     "1b9a6231"
    ]
   ]
  ],
  "shows": [
   "f819079e",
   "4c31b3ad",
   "ee56b2f3",
   "46a67154",
   "d69261dc",
   "22b78ed9"
  ],
  "at": {
   "5a43d1a7-ad53-4d25-abfe-25625f0da304": "07:39",
   "b2260923-9315-40fd-9c6b-44dd811dbe64": "08:12",
   "86a41273-5f15-4b54-93b6-829f140e5161": "08:48",
   "de3309ca-97d5-4211-bffe-739fed47e92f": "09:45",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48": "10:59",
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c": "13:12",
   "9d4d5229-7142-44b6-b4fb-528920969a2c": "16:50",
   "f5aad2d4-a419-4384-bd9a-42f86385c750": "18:15",
   "d9d12438-d999-4482-894b-8955fdb20ccf": "18:53",
   "0f57cecf-5502-4503-8bc3-ba84d3708ace": "20:59",
   "6fd1e225-53a0-4a80-a577-4bbc9a471075": "21:35",
   "796b0a25-c51e-456e-9bb8-50a324e301b3": "22:12"
  },
  "bonus": [
   "0f57cecf-5502-4503-8bc3-ba84d3708ace",
   "6fd1e225-53a0-4a80-a577-4bbc9a471075",
   "796b0a25-c51e-456e-9bb8-50a324e301b3"
  ],
  "again": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "de3309ca-97d5-4211-bffe-739fed47e92f"
  ],
  "ll": [
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "86a41273-5f15-4b54-93b6-829f140e5161",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "b2260923-9315-40fd-9c6b-44dd811dbe64"
  ]
 },
 {
  "date": "2026-12-26",
  "park": "mk",
  "title": "Magic Kingdom, visit 3: TRON Lightcycle / Run first",
  "rides": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c",
   "30fe3c64-af71-4c66-a54b-aa61fd7af177",
   "e8f0b426-7645-4ea3-8b41-b94ae7091a41"
  ],
  "steps": [
   "Leave the hotel at 6:45 am: Bus from Caribbean Beach (about 25 min)",
   "Lightning Lane Multi Pass: in the Disney app, book Tiana's Bayou Adventure again (arrival near 1:12 pm), Big Thunder Mountain Railroad again (arrival near 8:58 am), The Barnstormer again (arrival near 11:17 am). After riding one, book the next ride marked Lightning Lane below. TRON and Seven Dwarfs Mine Train are not in the pass: standby",
   "Early Entry 7:39 am. Rides in this order: TRON Lightcycle / Run again (about 25 min wait), Space Mountain again (about 23 min wait), Big Thunder Mountain Railroad again (about 50 min wait), Seven Dwarfs Mine Train again (about 64 min wait), The Barnstormer again (about 30 min wait)",
   "After lunch, slow down: Tiana's Bayou Adventure again (about 77 min wait), then a show or a rest",
   "Evening, before the show: Swiss Family Treehouse, Monsters, Inc. Laugh Floor",
   "A rest or snack from about 3pm to 4:40pm. Only go back to the hotel if someone needs a proper break",
   "Happily Ever After at 8:00 pm: be in place about 45 min early"
  ],
  "xmas": [
   "Disney Starlight: Dream the Night Away, the night parade",
   "Frozen Holiday Surprise on the castle stage in the evening",
   "Happily Ever After fireworks",
   "Mickey's Once Upon a Christmastime Parade is part of the paid Christmas party, so skip it. The free Disney Festival of Fantasy Parade runs in the afternoon",
   "Jingle Cruise is best after dark with the lights on"
  ],
  "food": [
   [
    "Breakfast, 6:15",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 6:45 for Early Entry at 7:30",
    []
   ],
   [
    "Snack, about 10am",
    "Near Big Thunder Mountain Railroad",
    [
     "be2c6511",
     "5f42b43a"
    ]
   ],
   [
    "Lunch, 11:00",
    "Busiest week of the year, so eat early or after 1:30pm. Near Seven Dwarfs Mine Train",
    [
     "4c1ccb9e",
     "5135ff2e",
     "4bbaa21d"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Happily Ever After. Counter service takes a meal credit",
    [
     "48d0c81e",
     "5af2c3a9",
     "ab1b9ce7"
    ]
   ],
   [
    "Treat before the fireworks",
    "Eat it on the way to the viewing spot",
    [
     "a5098eb1",
     "1b9a6231"
    ]
   ]
  ],
  "shows": [
   "f819079e",
   "4c31b3ad",
   "ee56b2f3",
   "46a67154",
   "d69261dc",
   "22b78ed9"
  ],
  "at": {
   "5a43d1a7-ad53-4d25-abfe-25625f0da304": "07:39",
   "b2260923-9315-40fd-9c6b-44dd811dbe64": "08:15",
   "de3309ca-97d5-4211-bffe-739fed47e92f": "08:58",
   "9d4d5229-7142-44b6-b4fb-528920969a2c": "10:03",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48": "11:17",
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c": "13:12",
   "30fe3c64-af71-4c66-a54b-aa61fd7af177": "16:44",
   "e8f0b426-7645-4ea3-8b41-b94ae7091a41": "17:20"
  },
  "bonus": [],
  "again": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "b2260923-9315-40fd-9c6b-44dd811dbe64",
   "de3309ca-97d5-4211-bffe-739fed47e92f"
  ],
  "ll": [
   "73cb9445-0695-47a3-87ce-d08ae36b5f3c",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48",
   "b2260923-9315-40fd-9c6b-44dd811dbe64"
  ]
 },
 {
  "date": "2026-12-27",
  "park": "ep",
  "title": "EPCOT, visit 3: Guardians of the Galaxy: Cosmic Rewind first",
  "rides": [
   "e3549451-b284-453d-9c31-e3b1207abd79",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807"
  ],
  "steps": [
   "Leave about 7:40 am for Early Entry at EPCOT: check out of the hotel first. Bell Services can hold the bags",
   "Early Entry 8:39 am. Rides in this order: Guardians of the Galaxy: Cosmic Rewind (about 43 min wait), Mission: SPACE again (about 25 min wait), Soarin' Across America again (about 24 min wait)",
   "Leave Disney by 16:30. Check-in closes at 19:45, 60 min before the flight",
   "20:45 VS92 to Heathrow, lands 09:50 on Mon 28 Dec"
  ],
  "xmas": [
   "Guardians of the Galaxy: Christmas Rewind with holiday songs"
  ],
  "food": [
   [
    "Breakfast, 7:30",
    "Hotel food court (Centertown Market) or groceries from the room",
    []
   ],
   [
    "Lunch, 12:30",
    "Last meal credit. If you went to EPCOT eat there, else the hotel",
    [
     "c7444c22",
     "d3461b18"
    ]
   ],
   [
    "Dinner",
    "Credits end at check-out. Eat at the airport before the 20:45 flight, Virgin also serves dinner on board",
    []
   ]
  ],
  "shows": [],
  "at": {
   "e3549451-b284-453d-9c31-e3b1207abd79": "08:39",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0": "09:32",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807": "10:15"
  },
  "bonus": [],
  "again": [
   "5b6475ad-4e9a-4793-b841-501aa382c9c0",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807"
  ],
  "ll": []
 }
];
const PLAN_META={
"at": "2026-12-23 12:52",
"from": "2026-12-24",
"notes": [
"No day left that fits Slinky Dog Dash. Ride it if you pass by with a short line, or switch a day's park in the app",
"Rain likely on 24 Dec, the plan favours indoor rides at those times"
],
"nope": [],
"park": {
"2026-12-23": "none",
"2026-12-24": "mk",
"2026-12-26": "mk",
"2026-12-25": "mk"
}
};
