// Generated from api.themeparks.wiki on 12 Dec 2026 by tools/gen.py, rebuilt each morning by .github/workflows/replan.yml. h = min height in inches, t = thrill 1-3, k = kid priority 1-5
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
const RIDES=[{"id": "796b0a25-c51e-456e-9bb8-50a324e301b3", "park": "mk", "name": "Jingle Cruise", "lat": 28.41798, "lng": -81.58344, "h": 0, "t": 1, "k": 4, "note": "Jungle Cruise in its Christmas version", "type": "Boat ride", "desc": "A river boat past elephants, hippos and tigers, with a skipper telling silly jokes. Decorated for Christmas as the Jingle Cruise.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/attraction/jingle-cruise-16x9.jpg", "gal": []}, {"id": "924a3b2c-6b4b-49e5-99d3-e9dc3f2e8a48", "park": "mk", "name": "The Barnstormer", "lat": 28.42077, "lng": -81.57839, "h": 35, "t": 2, "k": 3, "note": "Small first coaster", "type": "Coaster", "desc": "A short, zippy kids' coaster with Goofy the stunt pilot. A perfect first coaster.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/barnstormer-starring-the-great-goofini/barnstormer-starring-great-goofini-00.jpg", "gal": []}, {"id": "9d4d5229-7142-44b6-b4fb-528920969a2c", "park": "mk", "name": "Seven Dwarfs Mine Train", "lat": 28.42037, "lng": -81.58031, "h": 38, "t": 2, "k": 5, "note": "Family coaster. Queue builds fast, go first", "type": "Coaster", "desc": "Ride swaying mine carts through the Seven Dwarfs' glittering diamond mine, then race down the hill outside. Fast but smooth, no big drops.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/7-dwarfs-mine-train/mine-train-selects-sdmt-marketing-16x9.jpg", "gal": []}, {"id": "e76c93df-31af-49a5-8e2f-752c76c937c9", "park": "mk", "name": "Enchanted Tales with Belle", "lat": 28.42099, "lng": -81.58093, "h": 0, "t": 1, "k": 3, "note": "Interactive story with Belle", "type": "Show", "desc": "Step through a magic mirror into the Beast's castle. Kids are picked to act out the story with Belle.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/magic-kingdom/enchanted-tales-with-belle/mk-belle-enchanted-tales-meet-16x9.jpg", "gal": []}, {"id": "de3309ca-97d5-4211-bffe-739fed47e92f", "park": "mk", "name": "Big Thunder Mountain Railroad", "lat": 28.41996, "lng": -81.58464, "h": 40, "t": 2, "k": 5, "note": "Runaway mine train, great for both kids", "type": "Coaster", "desc": "A runaway mine train rattles through red desert rocks, past goats, dinosaur bones and a flooded mining town. Bumpy fun, no loops.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/big-thunder-mountain-railroad/big-thunder-mountain-railroad-00.jpg", "gal": []}, {"id": "f5aad2d4-a419-4384-bd9a-42f86385c750", "park": "mk", "name": "\"it's a small world\"", "lat": 28.42048, "lng": -81.58204, "h": 0, "t": 1, "k": 4, "note": "Boat ride, fast moving queue", "type": "Boat ride", "desc": "A slow boat past hundreds of singing dolls from countries around the world. The song will stay in your head all day.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/its-a-small-world/its-a-small-world-00.jpg", "gal": []}, {"id": "890fa430-89c0-4a3f-96c9-11597888005e", "park": "mk", "name": "Dumbo the Flying Elephant", "lat": 28.42051, "lng": -81.57895, "h": 0, "t": 1, "k": 3, "note": "", "type": "Spinner", "desc": "Fly your own Dumbo round in circles and pull the lever to go up and down.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/dumbo-the-flying-elephant/dumbo-the-flying-elephant-00.jpg", "gal": []}, {"id": "30fe3c64-af71-4c66-a54b-aa61fd7af177", "park": "mk", "name": "Swiss Family Treehouse", "lat": 28.41843, "lng": -81.5828, "h": 0, "t": 1, "k": 2, "note": "Walk-through, lots of stairs", "type": "Walk-through", "desc": "Climb the giant treehouse of the shipwrecked Swiss Family Robinson, with rooms built among the branches.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/swiss-family-treehouse/swiss-family-treehouse-00.jpg", "gal": []}, {"id": "86a41273-5f15-4b54-93b6-829f140e5161", "park": "mk", "name": "Peter Pan's Flight", "lat": 28.42026, "lng": -81.58189, "h": 0, "t": 1, "k": 5, "note": "Short ride, long queue all day. Go early or late", "type": "Dark ride", "desc": "Board a flying pirate ship and soar over moonlit London to Never Land with Peter, Wendy and Captain Hook.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/peter-pans-flight/240824WS-_7106-1-16x9.jpg", "gal": []}, {"id": "96455de6-f4f1-403c-9391-bf8396979149", "park": "mk", "name": "The Magic Carpets of Aladdin", "lat": 28.41843, "lng": -81.58347, "h": 0, "t": 1, "k": 3, "note": "", "type": "Spinner", "desc": "Fly a magic carpet round in circles. Watch out for the camels that spit water.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-magic-carpets-of-aladdin/magic-carpets-of-aladdin-00.jpg", "gal": []}, {"id": "0f57cecf-5502-4503-8bc3-ba84d3708ace", "park": "mk", "name": "Country Bear Musical Jamboree", "lat": 28.41879, "lng": -81.58372, "h": 0, "t": 1, "k": 2, "note": "Show, good sit down", "type": "Show", "desc": "A band of singing bears performs Disney songs, country-and-western style.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/country-bear-jamboree/240824WS-_6849-1-16x9-16x9.jpg", "gal": []}, {"id": "72c7343a-f7fb-4f66-95df-c91016de7338", "park": "mk", "name": "Buzz Lightyear's Space Ranger Spin", "lat": 28.41829, "lng": -81.57941, "h": 0, "t": 1, "k": 5, "note": "Laser shooting, compete for the high score", "type": "Dark ride", "desc": "Shoot laser blasters at Zurg's targets to score points while you spin your car. Everyone gets a score at the end.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/buzz-lightyears-space-ranger-spin/0317ZK_1918AFN_R2_xak-16x9.jpg", "gal": []}, {"id": "6fd1e225-53a0-4a80-a577-4bbc9a471075", "park": "mk", "name": "Walt Disney's Enchanted Tiki Room", "lat": 28.41823, "lng": -81.58374, "h": 0, "t": 1, "k": 2, "note": "Show, good sit down", "type": "Show", "desc": "Singing birds, flowers and tiki gods in a cool, shady theatre.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/walt-disneys-enchanted-tiki-room/enchanted-tiki-room-00.jpg", "gal": []}, {"id": "f163ddcd-43e1-488d-8276-2381c1db0a39", "park": "mk", "name": "Tomorrowland Speedway", "lat": 28.41937, "lng": -81.5793, "h": 32, "t": 1, "k": 4, "note": "Under 54in, so an adult rides with each child", "type": "Go-karts", "desc": "Drive a real petrol car around a track. Kids under 54in drive with a grown-up beside them.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tomorrowland-speedway/240824WS-_8945-1-16x9.jpg", "gal": []}, {"id": "273ddb8d-e7b5-4e34-8657-1113f49262a5", "park": "mk", "name": "Prince Charming Regal Carrousel", "lat": 28.42017, "lng": -81.58125, "h": 0, "t": 1, "k": 2, "note": "", "type": "Carousel", "desc": "A classic carousel of hand-painted white horses in front of Cinderella Castle.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/prince-charming-regal-carrousel/prince-charming-regal-carrousel-00.jpg", "gal": []}, {"id": "0aae716c-af13-4439-b638-d75fb1649df3", "park": "mk", "name": "Mad Tea Party", "lat": 28.42002, "lng": -81.57982, "h": 0, "t": 1, "k": 3, "note": "Spinning teacups", "type": "Spinner", "desc": "Spin in giant teacups at the Mad Hatter's tea party. Turn the wheel in the middle to spin faster.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/mad-tea-party/mad-tea-party-00.jpg", "gal": []}, {"id": "e39b831b-7731-49bb-815b-289b4f49a9fd", "park": "mk", "name": "Walt Disney World Railroad - Main Street, U.S.A.", "lat": 28.41654, "lng": -81.5812, "h": 0, "t": 1, "k": 2, "note": "Steam train round the park", "type": "Train", "desc": "A real steam train around the whole park, stopping at Main Street, Frontierland and Fantasyland.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/magic-kingdom-railroad/1028ZN_1854RW_DZ_r1-16x9.jpg", "gal": []}, {"id": "b2260923-9315-40fd-9c6b-44dd811dbe64", "park": "mk", "name": "Space Mountain", "lat": 28.41883, "lng": -81.5782, "h": 44, "t": 3, "k": 4, "note": "Coaster in the dark", "type": "Coaster", "desc": "A rocket coaster in almost total darkness, with stars flashing past. Lots of quick turns and small drops, no loops.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/space-mountain/mine-train-selects-space_wdw_marketing-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/space-mountain/space-mountain-00.jpg"]}, {"id": "8183f3f2-1b59-4b9c-b634-6a863bdf8d84", "park": "mk", "name": "Walt Disney's Carousel of Progress", "lat": 28.41803, "lng": -81.57901, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "A turning theatre showing how a family's home changed over 100 years of inventions.", "img": null, "gal": []}, {"id": "7c5e1e02-3a44-4151-9005-44066d5ba1da", "park": "mk", "name": "Mickey's PhilharMagic", "lat": 28.42003, "lng": -81.58148, "h": 0, "t": 1, "k": 4, "note": "3D film, good sit down", "type": "3D show", "desc": "A 3D film where Donald Duck chases Mickey's magic hat through famous Disney songs, with splashes and smells.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/mickeys-philharmagic/mickeys-philharmagic-00.jpg", "gal": []}, {"id": "ffcfeaa2-1416-4920-a1ed-543c1a1695c4", "park": "mk", "name": "Tomorrowland Transit Authority PeopleMover", "lat": 28.41815, "lng": -81.57903, "h": 0, "t": 1, "k": 4, "note": "Hardly any wait, a nice rest", "type": "Tram", "desc": "A slow tram high above Tomorrowland that even passes inside Space Mountain. Hardly ever a queue.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tomorrowland-transit-authority-peoplemover/240824WS-_0708-GF-16x9.jpg", "gal": []}, {"id": "e8f0b426-7645-4ea3-8b41-b94ae7091a41", "park": "mk", "name": "Monsters, Inc. Laugh Floor", "lat": 28.4184, "lng": -81.57974, "h": 0, "t": 1, "k": 3, "note": "Comedy show, good sit down", "type": "Live show", "desc": "A live comedy show with Mike Wazowski. The monsters chat with the audience, maybe even you.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/gallery/attractions/magic-kingdom/monsters-inc-laugh-floor/monsters-inc-laugh-floor-gallery02.jpg", "gal": []}, {"id": "2ebfb38c-5cb5-4de1-86c0-f7af14188022", "park": "mk", "name": "The Hall of Presidents", "lat": 28.41945, "lng": -81.58232, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "Every American president appears as a lifelike moving figure on one stage.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-hall-of-presidents/hall-of-presidents-04.jpg", "gal": []}, {"id": "d9d12438-d999-4482-894b-8955fdb20ccf", "park": "mk", "name": "Astro Orbiter", "lat": 28.41849, "lng": -81.57899, "h": 0, "t": 1, "k": 3, "note": "", "type": "Spinner", "desc": "Pilot a rocket high above Tomorrowland, circling a giant model of the planets.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/astro-orbiter/astro-orbiter-00.jpg", "gal": []}, {"id": "5a43d1a7-ad53-4d25-abfe-25625f0da304", "park": "mk", "name": "TRON Lightcycle / Run", "lat": 28.41962, "lng": -81.57798, "h": 48, "t": 3, "k": 4, "note": "Fast launch coaster. Elysia just makes 48in", "type": "Coaster", "desc": "Sit on a motorbike-style seat and launch at high speed under a glowing blue canopy, racing through the Grid. The fastest ride in Magic Kingdom.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_Sprint_1280x720-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_LAUNCH-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_DUEL-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_MOMENTUM-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tron/TRON_KV_LAUNCH-1x1.jpg"]}, {"id": "73cb9445-0695-47a3-87ce-d08ae36b5f3c", "park": "mk", "name": "Tiana's Bayou Adventure", "lat": 28.41942, "lng": -81.58498, "h": 40, "t": 2, "k": 5, "note": "Log flume with a big drop. You will get wet", "type": "Log flume", "desc": "Float in a log through the bayou with Princess Tiana and her animal friends, then plunge down a big drop with a splash.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_2252AFN_R2_xak-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_3255AFN_R2_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tianas-bayou-adventure/0409ZM_5050AFN_R2_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-standard-assets/disney-world/tianas-bayou-adventure/background/decorative-ruler-1x.png", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-standard-assets/disney-world/tianas-bayou-adventure/character/bears-1x.png"]}, {"id": "2551a77d-023f-4ab1-9a19-8afec0190f39", "park": "mk", "name": "Haunted Mansion", "lat": 28.4202, "lng": -81.58288, "h": 0, "t": 1, "k": 4, "note": "Spooky but gentle", "type": "Dark ride", "desc": "Ride a black Doom Buggy through a house of 999 happy haunts, with a ballroom of dancing ghosts. Funny more than scary.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-haunted-mansion/haunted-mansion-00.jpg", "gal": []}, {"id": "0d94ad60-72f0-4551-83a6-ebaecdd89737", "park": "mk", "name": "The Many Adventures of Winnie the Pooh", "lat": 28.42021, "lng": -81.58027, "h": 0, "t": 1, "k": 4, "note": "Gentle, good for Elysia", "type": "Dark ride", "desc": "Bounce through the Hundred Acre Wood in a giant honey pot with Pooh, Tigger and friends on a very blustery day.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/the-many-adventures-of-winnie-the-pooh/many-adventures-of-winnie-the-pooh-00.jpg", "gal": []}, {"id": "352feb94-e52e-45eb-9c92-e4b44c6b1a9d", "park": "mk", "name": "Pirates of the Caribbean", "lat": 28.41797, "lng": -81.58423, "h": 0, "t": 1, "k": 5, "note": "Boat ride, one small drop", "type": "Boat ride", "desc": "Drift through a pirate attack on a Caribbean town, with cannons, treasure and Captain Jack Sparrow. One short drop in the dark.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/pirates-of-the-caribbean/WDW_POC_pirates_16x9.png", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/pirates-of-the-caribbean/pirates-of-the-caribbean-00.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/a-pirates-adventure/240824WS-_6602-1-16x9.jpg"]}, {"id": "3cba0cb4-e2a6-402c-93ee-c11ffcb127ef", "park": "mk", "name": "Under the Sea - Journey of The Little Mermaid", "lat": 28.42112, "lng": -81.57998, "h": 0, "t": 1, "k": 3, "note": "Clamshell ride, rarely a long wait", "type": "Dark ride", "desc": "Ride a clamshell under the sea with Ariel, Sebastian singing Under the Sea, and Ursula's spooky grotto.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/under-the-sea-journey-of-the-little-mermaid/under-the-sea-journey-of-the-little-mermaid-new-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/magic-kingdom/under-the-sea-journey-of-the-little-mermaid/journey-of-the-little-mermaid-02.jpg"]}, {"id": "fb076275-0570-4d62-b2a9-4d6515130fa3", "park": "ep", "name": "The Seas with Nemo & Friends", "lat": 28.3749, "lng": -81.55085, "h": 0, "t": 1, "k": 4, "note": "Clamshell ride, then the aquarium", "type": "Dark ride", "desc": "Ride a clamshell through the reef with Nemo and Dory, then see real sharks, turtles and manatees in a huge aquarium.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/the-sea-with-nemo-and-friends/240824WS-300219-1-1-16x9.jpg", "gal": []}, {"id": "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0", "park": "ep", "name": "Remy's Ratatouille Adventure", "lat": 28.36825, "lng": -81.5531, "h": 0, "t": 1, "k": 5, "note": "3D trackless ride, near the Skyliner entrance", "type": "3D dark ride", "desc": "Shrink to the size of a rat and scurry through a Paris restaurant with Remy, wearing 3D glasses.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/remy-s-ratatouille-adventure/0629ZP_1967CM_xak-1-16x9.jpg", "gal": []}, {"id": "75449e85-c410-4cef-a368-9d2ea5d52b58", "park": "ep", "name": "Journey Into Imagination With Figment", "lat": 28.37299, "lng": -81.5514, "h": 0, "t": 1, "k": 3, "note": "", "type": "Dark ride", "desc": "Explore the five senses with Figment, a cheeky purple dragon. Silly and gentle, with one smelly surprise.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/journey-into-imagination-with-figment/journey-into-imagination-with-figment-00.jpg", "gal": []}, {"id": "1f542745-cda1-4786-a536-5fff373e5964", "park": "ep", "name": "The American Adventure", "lat": 28.36752, "lng": -81.54945, "h": 0, "t": 1, "k": 1, "note": "Show", "type": "Show", "desc": "Benjamin Franklin and Mark Twain tell the story of America with moving figures.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/american-adventure/american-adventure-00.jpg", "gal": []}, {"id": "37ae57c5-feaf-4e47-8f27-4b385be200f0", "park": "ep", "name": "Test Track", "lat": 28.37323, "lng": -81.54749, "h": 40, "t": 2, "k": 5, "note": "Design a car then race it", "type": "Car ride", "desc": "Design your own car on a screen, then ride it at up to 65 mph around a track outside the building.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/test-track/0926ZL_07796OK_xak-16x9.jpg", "gal": []}, {"id": "35ed719b-f7f0-488f-8346-4fbf8055d373", "park": "ep", "name": "Disney and Pixar Short Film Festival", "lat": 28.37263, "lng": -81.55115, "h": 0, "t": 1, "k": 2, "note": "Short films, good sit down", "type": "4D film", "desc": "Pixar short films in 4D, with splashes and puffs of wind.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/disney-pixar-short-film-festival/disney-pixar-short-film-festival-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-woody-entrance-16x9.jpg"]}, {"id": "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0", "park": "ep", "name": "Frozen Ever After", "lat": 28.37074, "lng": -81.54653, "h": 0, "t": 1, "k": 5, "note": "Boat ride with a small drop", "type": "Boat ride", "desc": "Sail through Arendelle with Anna, Elsa and Olaf while Elsa sings Let It Go. One short backwards slide and a small drop.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/frozen-ever-after/HKDL_World-of-Frozen_Frozen-Ever-After_Hero-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/special-events/frozen-summer-celebration/frozen-summer-celebration-00-b.jpg"]}, {"id": "57acb522-a6fc-4aa4-a80e-21f21f317250", "park": "ep", "name": "Turtle Talk With Crush", "lat": 28.37525, "lng": -81.55105, "h": 0, "t": 1, "k": 4, "note": "Crush talks to the kids live", "type": "Live show", "desc": "Crush the sea turtle talks live with the kids through a screen and answers their questions.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/gallery/attractions/epcot/turtle-talk-with-crush/turtle-talk-with-crush-gallery01.jpg", "gal": []}, {"id": "ee070d46-6a64-41c0-9f12-69dcfcca10a0", "park": "ep", "name": "Reflections of China", "lat": 28.36979, "lng": -81.54638, "h": 0, "t": 1, "k": 1, "note": "Film", "type": "Film", "desc": "A 360-degree film of China's landscapes and cities.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/reflections-of-china/reflections-of-china-00.jpg", "gal": []}, {"id": "480fde8f-fe58-4bfb-b3ab-052a39d4db7c", "park": "ep", "name": "Spaceship Earth", "lat": 28.37558, "lng": -81.5494, "h": 0, "t": 1, "k": 3, "note": "Slow ride inside the big ball", "type": "Dark ride", "desc": "A slow ride up inside the giant silver ball, through the story of how people learned to share ideas.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/spaceship-earth/Spaceship-Earth-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/spaceship-earth/Project-Tomorrow-Inventing-the-Wonders-of-the-Future.jpg"]}, {"id": "dae68dee-dfba-4128-b594-6aa12add1070", "park": "ep", "name": "Journey of Water, Inspired by Moana", "lat": 28.37469, "lng": -81.55038, "h": 0, "t": 1, "k": 3, "note": "Walk-through, kids play with the water", "type": "Walk-through", "desc": "A garden trail where the water jumps, dances and plays with you, inspired by Moana.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_1863AS-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_0417AS-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/0809ZN_1942AS-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/graphics/wave-pattern-1920-desktop_2x.png", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/moana-journey-of-water/graphics/decorative-ruler-desktop.png"]}, {"id": "8c8cd77d-97f6-4309-b285-42aad90e9f15", "park": "ep", "name": "Beauty and the Beast Sing-Along", "lat": 28.36886, "lng": -81.55298, "h": 0, "t": 1, "k": 3, "note": "Sing-along show", "type": "Show", "desc": "The Beauty and the Beast story on a big screen, with everyone singing along.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/epcot/beauty-and-the-beast-sing-along/Beauty-and-the-Beast-Sing-Along-16x9.jpg", "gal": []}, {"id": "61fb49f8-e62f-4e1c-ae0e-8ab9929037bc", "park": "ep", "name": "Canada Far and Wide in Circle-Vision 360", "lat": 28.37169, "lng": -81.55196, "h": 0, "t": 1, "k": 1, "note": "Film", "type": "Film", "desc": "A 360-degree film of Canada's mountains, cities and wildlife.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/epcot/canada-far-and-wide/canada-far-and-wide-16x9.jpg", "gal": []}, {"id": "22f48b73-01df-460e-8969-9eb2b4ae836c", "park": "ep", "name": "Gran Fiesta Tour Starring The Three Caballeros", "lat": 28.37165, "lng": -81.54737, "h": 0, "t": 1, "k": 3, "note": "Boat ride inside the pyramid", "type": "Boat ride", "desc": "Float through a Mexican pyramid under a night sky with Donald Duck and his friends the Three Caballeros.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/gran-fiesta-tour/240824WS-_5880-1-1-16x9.jpg", "gal": []}, {"id": "5b6475ad-4e9a-4793-b841-501aa382c9c0", "park": "ep", "name": "Mission: SPACE", "lat": 28.37393, "lng": -81.54716, "h": 40, "t": 2, "k": 3, "note": "Pick Green, the gentler one (Orange needs 44in)", "type": "Simulator", "desc": "Train as astronauts on a mission. Green team is a gentle orbit of Earth. Orange team spins for real and is intense.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/mission-space/mission-space-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/epcot/mission-space/mission-space-03.jpg"]}, {"id": "e3549451-b284-453d-9c31-e3b1207abd79", "park": "ep", "name": "Guardians of the Galaxy: Cosmic Rewind", "lat": 28.3749, "lng": -81.54784, "h": 42, "t": 3, "k": 5, "note": "Spinning coaster, the big one in EPCOT", "type": "Coaster", "desc": "A spinning coaster in the dark that races across space with the Guardians to 80s songs. Starts with a backwards launch.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0426ZO_0083KP_R2_xak-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/GOTG-CR-HR-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/DYS_GOTG_CosmicRewind_Composite_R4_AA_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0422ZO_1598KP_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/guardians-of-the-galaxy-cosmic-rewind/0422ZO_1194KP_xak-16x9.jpg"]}, {"id": "81b15dfd-cf6a-466f-be59-3dd65d2a2807", "park": "ep", "name": "Soarin' Across America", "lat": 28.37359, "lng": -81.55225, "h": 40, "t": 1, "k": 4, "note": "Hang-glider film ride", "type": "Flying ride", "desc": "Hang-glide in front of a giant dome screen, feeling the wind and smelling the scenery as you fly across America.", "img": null, "gal": []}, {"id": "8f353879-d6ac-4211-9352-4029efb47c18", "park": "ep", "name": "Living with the Land – Glimmering Greenhouses", "lat": 28.37424, "lng": -81.5523, "h": 0, "t": 1, "k": 2, "note": "Gentle boat ride through greenhouses", "type": "Boat ride", "desc": "A boat past rainforest scenes and EPCOT's real greenhouses, where giant vegetables grow.", "img": null, "gal": []}, {"id": "399aa0a1-98e2-4d2b-b297-2b451e9665e1", "park": "hs", "name": "Slinky Dog Dash", "lat": 28.35625, "lng": -81.56279, "h": 38, "t": 2, "k": 5, "note": "Family coaster, perfect for both kids", "type": "Coaster", "desc": "Ride Slinky Dog round Andy's backyard on a family coaster with two launches. Fast, smooth, no big drops.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-slinky-dog-ride-16x9.jpg", "gal": []}, {"id": "d56506e2-6ad3-443a-8065-fea37987248d", "park": "hs", "name": "Alien Swirling Saucers", "lat": 28.35538, "lng": -81.56238, "h": 32, "t": 1, "k": 4, "note": "Spinning ride, good for Elysia", "type": "Spinner", "desc": "The little green aliens' flying saucers whip you round under the Claw. Short and giggly.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/alien-saucer-swirl/240824WS-_3839-1-16x9.jpg", "gal": []}, {"id": "6e118e37-5002-408d-9d88-0b5d9cdb5d14", "park": "hs", "name": "Mickey & Minnie's Runaway Railway", "lat": 28.35668, "lng": -81.56057, "h": 0, "t": 1, "k": 5, "note": "Trackless ride into a cartoon", "type": "Dark ride", "desc": "Step inside a Mickey cartoon and ride Goofy's train through wild, wacky scenes.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/underwater-mickey-minnie-runaway-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-mickey-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-minnie-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-donald-1x1.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/mickey-minnies-runaway-railway/mmrr-goofy-blue-1x1.jpg"]}, {"id": "1a2e70d9-50d5-4140-b69e-799e950f7d18", "park": "hs", "name": "Star Wars: Rise of the Resistance", "lat": 28.35488, "lng": -81.56046, "h": 40, "t": 2, "k": 5, "note": "The best ride in the park. Go first", "type": "Dark ride", "desc": "Get captured by the First Order, walk through a real-size Star Destroyer and escape in a trackless vehicle. Often called the best ride at Disney.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/rise-resistance-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/courtyard-wide-galaxys-edge-16x9.jpg"]}, {"id": "3b290419-8ca2-44bc-a710-a6c83fca76ec", "park": "hs", "name": "Star Tours – The Adventures Continue", "lat": 28.3557, "lng": -81.55889, "h": 40, "t": 2, "k": 4, "note": "Motion simulator", "type": "Simulator", "desc": "A 3D flight through famous Star Wars planets. A different trip every time you ride.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disneyland/attractions/star-tours/startours-andor-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/star-tours-the-adventures-continue/star-tours-00.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/star-wars-galaxys-edge/overview-galaxys-edge-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/star-wars-jedi-training/star-wars-jedi-training-05.jpg"]}, {"id": "34c4916b-989b-4ff1-a7e3-a6a846a3484f", "park": "hs", "name": "Millennium Falcon: Smugglers Run", "lat": 28.35389, "lng": -81.56169, "h": 38, "t": 2, "k": 4, "note": "Fly the Falcon. Mason pilots", "type": "Simulator", "desc": "Fly the Millennium Falcon on a mission. Pilots steer, gunners shoot and engineers fix the ship.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/smugglers-run/smugglers-run-mando-grogu-16x9.jpg", "gal": []}, {"id": "6f6998e8-a629-412c-b964-2cb06af8e26b", "park": "hs", "name": "The Twilight Zone Tower of Terror", "lat": 28.35955, "lng": -81.55977, "h": 40, "t": 3, "k": 3, "note": "Sudden drops in the dark. Ask Elysia first", "type": "Drop ride", "desc": "Board a haunted hotel lift that drops and shoots back up in the dark, again and again. Very scary for some children.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/the-twilight-zone-tower-of-terror/twilight-zone-tower-of-terror-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/photopass/attractions/tower-of-terror-guests-photo-pass-16x9.jpg"]}, {"id": "9211adc9-b296-4667-8e97-b40cf76108e4", "park": "hs", "name": "Vacation Fun - An Original Animated Short with Mickey & Minnie", "lat": 28.35632, "lng": -81.55903, "h": 0, "t": 1, "k": 2, "note": "Short film, good sit down", "type": "Film", "desc": "A short, funny Mickey and Minnie cartoon in a cool cinema.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/attractions/hollywood-studios/vacation-fun/vacation-fun-theater-16x9.jpg", "gal": []}, {"id": "20b5daa8-e1ea-436f-830c-2d7d18d929b5", "park": "hs", "name": "Toy Story Mania!", "lat": 28.3564, "lng": -81.56189, "h": 0, "t": 1, "k": 5, "note": "4D shooting game", "type": "3D game", "desc": "Shoot targets in 3D carnival games with Woody and Buzz. Parents against kids for the high score.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/hollywood-studios/toy-story-mania/toy-story-mania-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/toy-story-land/0428ZO_0257AS_xak-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/destinations/hollywood-studios/toy-story-land/toy-story-slinky-dog-ride-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/destinations/toy-story-land-campaign/wdwc-woodys-square-lunch-box-tarts-hero-16x9.jpg", "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/destinations/toy-story-land-campaign/tsl-merch-storycard-toy-story-backbpack-16x9.jpg"]}, {"id": "e516f303-e82d-4fd3-8fbf-8e6ab624cf89", "park": "hs", "name": "Rock 'n' Roller Coaster Starring The Muppets", "lat": 28.35971, "lng": -81.56059, "h": 48, "t": 3, "k": 3, "note": "Fast launch with loops. Elysia just makes 48in", "type": "Coaster", "desc": "Launch from 0 to 57 mph in under 3 seconds into loops and corkscrews in the dark, with the Muppets.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/rock-n-roller-coaster-starring-the-muppets/0602ZK_2930AFN_A_xak-16x9.jpg", "gal": []}, {"id": "d58d9262-ec95-4161-80a0-07ca43b2f5f3", "park": "ak", "name": "Kali River Rapids", "lat": 28.35878, "lng": -81.58894, "h": 38, "t": 2, "k": 3, "note": "You will get soaked. Maybe skip on a cold day", "type": "River raft", "desc": "A round raft through jungle rapids and under a waterfall. You will get soaked.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kali-river-rapids/kali-river-rapids-07.jpg", "gal": []}, {"id": "4f391f0e-52be-4f9d-99d6-b3ae0373b43c", "park": "ak", "name": "Wildlife Express Train", "lat": 28.35981, "lng": -81.59142, "h": 0, "t": 1, "k": 2, "note": "Train to Conservation Station", "type": "Train", "desc": "A short train ride to Conservation Station, past the animals' backstage homes.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/wildlife-express-train/wildlife-express-train-00.jpg", "gal": []}, {"id": "1b15c77b-0311-4171-8e59-7f38e6d60754", "park": "ak", "name": "Zootopia: Better Zoogether!", "lat": 28.35749, "lng": -81.59012, "h": 0, "t": 1, "k": 4, "note": "Zootopia show ride", "type": "4D show", "desc": "A 4D show where Judy Hopps and Nick Wilde take you on a tour of Zootopia's animals.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/zootopia-better-zoogether/4853600_Zootopia_BETTER_TOGETHER_Key_Visual_jrod_16x9-16x9.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/zootopia-better-zoogether/Zootopia-Meet-and-Greet-Characters-16x9.jpg"]}, {"id": "e7976e25-4322-4587-8ded-fb1d9dcbb83c", "park": "ak", "name": "Gorilla Falls Exploration Trail", "lat": 28.35995, "lng": -81.59215, "h": 0, "t": 1, "k": 3, "note": "Gorillas, walk at your own pace", "type": "Animal trail", "desc": "A walking trail to see gorillas, hippos underwater, meerkats and colourful birds.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/gorilla-falls-exploration-trail/DAK22-Gorillas0223-4909-16x9.jpg", "gal": []}, {"id": "7a5af3b7-9bc1-4962-92d0-3ea9c9ce35f0", "park": "ak", "name": "Na'vi River Journey", "lat": 28.35526, "lng": -81.59164, "h": 0, "t": 1, "k": 4, "note": "Gentle boat ride", "type": "Boat ride", "desc": "A gentle boat through a glowing rainforest at night, ending with a giant singing Na'vi shaman.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/navi-river-journey/240824WS-_8751-1-1-16x9.jpg", "gal": []}, {"id": "1a8ea967-229a-42a0-8290-59b036c84e14", "park": "ak", "name": "Maharajah Jungle Trek", "lat": 28.35938, "lng": -81.58902, "h": 0, "t": 1, "k": 3, "note": "Tigers, walk at your own pace", "type": "Animal trail", "desc": "A walking trail through temple ruins to see tigers, giant bats and birds.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/maharajah-jungle-trek/0807ZN_3868_JK_JB-16x9.jpg", "gal": []}, {"id": "24cf863c-b6ba-4826-a056-0b698989cbf7", "park": "ak", "name": "Avatar Flight of Passage", "lat": 28.35555, "lng": -81.59215, "h": 44, "t": 2, "k": 5, "note": "Best ride in the park. Go first", "type": "Flying ride", "desc": "Sit astride a banshee and fly over the floating mountains of Pandora. You feel it breathe beneath you.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/flight-of-passage/flight-of-passage-in-ride-16x9.jpg", "gal": []}, {"id": "32e01181-9a5f-4936-8a77-0dace1de836c", "park": "ak", "name": "Kilimanjaro Safaris", "lat": 28.35933, "lng": -81.59228, "h": 0, "t": 1, "k": 5, "note": "Animals are most awake in the morning", "type": "Safari", "desc": "Bump along in an open truck across the savanna to see real lions, giraffes, elephants, rhinos and hippos.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kilimanjaro-safaris/kilimanjaro-safaris-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/kilimanjaro-safaris/kilimanjaro-safaris-02.jpg"]}, {"id": "64a6915f-a835-4226-ba5c-8389fc4cade3", "park": "ak", "name": "Expedition Everest - Legend of the Forbidden Mountain", "lat": 28.35848, "lng": -81.58738, "h": 44, "t": 3, "k": 4, "note": "Coaster that goes backwards", "type": "Coaster", "desc": "A train climbs the mountain, the track breaks, and you race backwards in the dark before meeting the Yeti.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/attractions/animal-kingdom/expedition-everest/expedition-everest-day-00.jpg", "gal": ["https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/photopass/attractions/everest-guests-photopass-16x9.jpg"]}, {"id": "d5dfc051-f951-40ac-8774-3e9961331ab9", "park": "ak", "name": "Bluey's Wild World at Conservation Station", "lat": 28.36533, "lng": -81.58872, "h": 0, "t": 1, "k": 4, "note": "Bluey play area", "type": "Play area", "desc": "A Bluey-themed play experience at Conservation Station, made for younger kids.", "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/animal-care-at-conservation-station/Newt_-Emperor_Cast-Member-Animal-Keeper-Marietta-Cox-Holding-Newt_DAK-Conservation-Station_April-2025-16x9.jpg", "gal": []}];
const FOOD=[{"id": "ab1b9ce7", "park": "mk", "name": "Pecos Bill Tall Tale Inn and Cafe", "lat": 28.41889, "lng": -81.5844, "land": "Frontierland", "kind": "q", "menu": "Burgers, chicken, fajitas and a big toppings bar. Lots of seats"}, {"id": "5135ff2e", "park": "mk", "name": "Cosmic Ray's Starlight Café", "lat": 28.41948, "lng": -81.57987, "land": "Tomorrowland", "kind": "q", "menu": "Chicken, burgers and sandwiches. The biggest counter in the park, quick service"}, {"id": "5af2c3a9", "park": "mk", "name": "Columbia Harbour House", "lat": 28.42003, "lng": -81.58251, "land": "Liberty Square", "kind": "q", "menu": "Fish, nuggets and soup. The upstairs rooms are calm, good for a rest"}, {"id": "4bbaa21d", "park": "mk", "name": "Pinocchio Village Haus", "lat": 28.42041, "lng": -81.58143, "land": "Fantasyland", "kind": "q", "menu": "Flatbreads and nuggets, right beside it's a small world"}, {"id": "4c1ccb9e", "park": "mk", "name": "The Friar's Nook", "lat": 28.42017, "lng": -81.58072, "land": "Fantasyland", "kind": "q", "menu": "Mac and cheese, hot dogs and tots"}, {"id": "48d0c81e", "park": "mk", "name": "Casey's Corner", "lat": 28.41811, "lng": -81.58128, "land": "Main Street", "kind": "q", "menu": "Hot dogs and fries, with a piano player"}, {"id": "ab89d1f3", "park": "mk", "name": "Gaston's Tavern", "lat": 28.42132, "lng": -81.58046, "land": "Fantasyland", "kind": "s", "menu": "Giant cinnamon roll"}, {"id": "a5098eb1", "park": "mk", "name": "Sunshine Tree Terrace", "lat": 28.41843, "lng": -81.58251, "land": "Adventureland", "kind": "s", "menu": "Citrus swirl and cold treats"}, {"id": "5f42b43a", "park": "mk", "name": "Sleepy Hollow", "lat": 28.41928, "lng": -81.58201, "land": "Liberty Square", "kind": "s", "menu": "Waffles and sweets"}, {"id": "be2c6511", "park": "mk", "name": "Golden Oak Outpost", "lat": 28.4186, "lng": -81.58473, "land": "Frontierland", "kind": "s", "menu": "Chicken nuggets and fries"}, {"id": "1b9a6231", "park": "mk", "name": "The Lunching Pad", "lat": 28.41842, "lng": -81.57925, "land": "Tomorrowland", "kind": "s", "menu": "Snacks and treats"}, {"id": "819fd147", "park": "mk", "name": "Main Street Confectionery", "lat": 28.41712, "lng": -81.58102, "land": "Main Street", "kind": "s", "menu": "Sweets and candy"}, {"id": "e847a8bd", "park": "mk", "name": "Be Our Guest Restaurant", "lat": 28.42125, "lng": -81.58071, "land": "Fantasyland", "kind": "t", "menu": "Dinner inside the Beast's castle. Book in the app"}, {"id": "6ea670b8", "park": "mk", "name": "Jungle Navigation Co. LTD Skipper Canteen", "lat": 28.41849, "lng": -81.58259, "land": "Adventureland", "kind": "t", "menu": "Silly skipper jokes with your meal. Book in the app"}, {"id": "c7444c22", "park": "ep", "name": "Connections Eatery", "lat": 28.37434, "lng": -81.54847, "land": "World Celebration", "kind": "q", "menu": "Pizza, burgers, wraps and bowls. Lots of seats near the front"}, {"id": "d3461b18", "park": "ep", "name": "Pizza al Taglio", "lat": 28.36751, "lng": -81.54814, "land": "Italy", "kind": "q", "menu": "Big pizza slices to go"}, {"id": "3f3ef6db", "park": "ep", "name": "Sommerfest", "lat": 28.36812, "lng": -81.5469, "land": "Germany", "kind": "q", "menu": "Bratwurst, pretzels and strudel"}, {"id": "ce284609", "park": "ep", "name": "Regal Eagle Smokehouse: Craft Drafts & Barbecue", "lat": 28.36758, "lng": -81.549, "land": "American Adventure", "kind": "q", "menu": "Barbecue ribs, brisket and chicken tenders. Big dining hall"}, {"id": "67186665", "park": "ep", "name": "Yorkshire County Fish Shop", "lat": 28.37028, "lng": -81.55177, "land": "United Kingdom", "kind": "q", "menu": "Fish and chips"}, {"id": "74f13ee5", "park": "ep", "name": "Tangierine Café: Flavors of the Medina", "lat": 28.3683, "lng": -81.55184, "land": "Morocco", "kind": "q", "menu": "Shawarma and hummus platters"}, {"id": "0b543ab9", "park": "ep", "name": "Crêpes À Emporter by La Crêperie de Paris", "lat": 28.36854, "lng": -81.5536, "land": "France", "kind": "s", "menu": "Crêpes to go, sweet or savoury"}, {"id": "85352291", "park": "ep", "name": "Karamell-Küche", "lat": 28.36836, "lng": -81.54695, "land": "Germany", "kind": "s", "menu": "Caramel sweets"}, {"id": "0e673d4b", "park": "ep", "name": "Fife & Drum Tavern", "lat": 28.36793, "lng": -81.54912, "land": "American Adventure", "kind": "s", "menu": "Turkey legs and snacks"}, {"id": "d4179c4c", "park": "ep", "name": "Garden Grill Restaurant", "lat": 28.37404, "lng": -81.55232, "land": "The Land", "kind": "t", "menu": "Family-style meal with Chip 'n' Dale while the room turns. Book in the app"}, {"id": "38892221", "park": "ep", "name": "Coral Reef Restaurant", "lat": 28.3751, "lng": -81.55046, "land": "The Seas", "kind": "t", "menu": "Sit beside the giant aquarium. Book in the app"}, {"id": "eb6a60d7", "park": "ep", "name": "Akershus Royal Banquet Hall", "lat": 28.37059, "lng": -81.54673, "land": "Norway", "kind": "t", "menu": "Princess meal, Elysia would love it. Book in the app, sells out"}, {"id": "83edcec8", "park": "hs", "name": "Backlot Express", "lat": 28.35589, "lng": -81.55839, "land": "Echo Lake", "kind": "q", "menu": "Burgers, chicken tenders and salads. Plenty of seats"}, {"id": "07b8c193", "park": "hs", "name": "Woody's Lunch Box", "lat": 28.35575, "lng": -81.56218, "land": "Toy Story Land", "kind": "q", "menu": "Grilled cheese, brisket and tots in a giant lunchbox"}, {"id": "451855cc", "park": "hs", "name": "Docking Bay 7 Food and Cargo", "lat": 28.35409, "lng": -81.56164, "land": "Galaxy's Edge", "kind": "q", "menu": "Star Wars food: chicken, ribs, noodle salad. Mobile order"}, {"id": "4ea1129c", "park": "hs", "name": "Ronto Roasters", "lat": 28.35434, "lng": -81.56165, "land": "Galaxy's Edge", "kind": "q", "menu": "The big Ronto wrap, quick"}, {"id": "a595b641", "park": "hs", "name": "Catalina Eddie's", "lat": 28.35891, "lng": -81.56028, "land": "Sunset Boulevard", "kind": "q", "menu": "Pizza slices near Tower of Terror"}, {"id": "a8804f66", "park": "hs", "name": "Rosie's All-American Café", "lat": 28.35882, "lng": -81.56027, "land": "Sunset Boulevard", "kind": "q", "menu": "Burgers and chicken tenders, good before Fantasmic"}, {"id": "1ae86482", "park": "hs", "name": "ABC Commissary", "lat": 28.35606, "lng": -81.55987, "land": "Echo Lake", "kind": "q", "menu": "Burgers and bowls, indoors"}, {"id": "6a696644", "park": "hs", "name": "Milk Stand", "lat": 28.35431, "lng": -81.5623, "land": "Galaxy's Edge", "kind": "s", "menu": "Blue or green milk"}, {"id": "43891eb1", "park": "hs", "name": "Kat Saka's Kettle", "lat": 28.35432, "lng": -81.56147, "land": "Galaxy's Edge", "kind": "s", "menu": "Flavoured popcorn"}, {"id": "d9dbd260", "park": "hs", "name": "Sci-Fi Dine-In Theater Restaurant", "lat": 28.3559, "lng": -81.55949, "land": "Commissary Lane", "kind": "t", "menu": "Eat in a little car at a drive-in. Book in the app"}, {"id": "c600282c", "park": "hs", "name": "50's Prime Time Café", "lat": 28.35744, "lng": -81.55888, "land": "Echo Lake", "kind": "t", "menu": "Comfort food where 'Mom' tells you to eat your veg. Book in the app"}, {"id": "7aa4f221", "park": "ak", "name": "Satu'li Canteen", "lat": 28.35603, "lng": -81.59244, "land": "Pandora", "kind": "q", "menu": "Build-a-bowl with chicken, beef or shrimp. The best counter in the park"}, {"id": "6730b8bb", "park": "ak", "name": "Flame Tree Barbecue", "lat": 28.35734, "lng": -81.58954, "land": "Discovery Island", "kind": "q", "menu": "Ribs, chicken and pulled pork at waterside tables"}, {"id": "625821c3", "park": "ak", "name": "Pizzafari", "lat": 28.35722, "lng": -81.59129, "land": "Discovery Island", "kind": "q", "menu": "Pizza and salads indoors, cool and quiet"}, {"id": "665cc4c1", "park": "ak", "name": "Harambe Market", "lat": 28.35916, "lng": -81.59137, "land": "Africa", "kind": "q", "menu": "Grilled chicken and ribs, near the Safari"}, {"id": "859a02c9", "park": "ak", "name": "Zuri's Sweet Shop", "lat": 28.35907, "lng": -81.59161, "land": "Africa", "kind": "s", "menu": "Ice cream and cupcakes"}, {"id": "d58db4d0", "park": "ak", "name": "Tusker House Restaurant", "lat": 28.35858, "lng": -81.5921, "land": "Africa", "kind": "t", "menu": "Buffet with Donald, Daisy, Mickey and Goofy. Book in the app"}, {"id": "224d803c", "park": "ak", "name": "Rainforest Cafe at Disney's Animal Kingdom", "lat": 28.35478, "lng": -81.59039, "land": "Park entrance", "kind": "t", "menu": "Jungle meal with moving animals, just outside the gate"}];
const SHOWS=[{"id": "22b78ed9", "park": "mk", "name": "Happily Ever After", "lat": 28.41917, "lng": -81.5812, "show": true, "type": "Fireworks", "mins": 18, "pref": "20:00", "desc": "Castle projections, music and fireworks over Cinderella Castle. Best views are Main Street or the hub in front of the castle. Arrive 45 minutes early.", "note": "", "t": ["20:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/cinderella-castle/MK17-HappilyEverAfter0507-263_1-16x9.jpg"}, {"id": "d69261dc", "park": "mk", "name": "Disney Starlight: Dream the Night Away", "lat": 28.41686, "lng": -81.58119, "show": true, "type": "Parade", "mins": 25, "pref": "18:45", "desc": "Night parade of glowing floats and characters. Find a spot on the route 30 minutes early.", "note": "", "t": ["18:45", "21:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/starlight/0712ZL_0760OK_JB-16x9.jpg"}, {"id": "46a67154", "park": "mk", "name": "Frozen Holiday Surprise", "lat": 28.41921, "lng": -81.5812, "show": true, "type": "Show", "mins": 20, "pref": "18:15", "desc": "Anna, Elsa and Olaf bring a holiday story and songs to the castle stage.", "note": "", "t": ["18:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/mickeys-very-merry-christmas-party/event-guide/2025/1219ZN_4617SD_JRoh-1-16x9.jpg"}, {"id": "4c31b3ad", "park": "mk", "name": "Mickey's Magical Friendship Faire", "lat": 28.41917, "lng": -81.5812, "show": true, "type": "Show", "mins": 15, "pref": "11:35", "desc": "Mickey and friends in a short song and dance show on the castle stage.", "note": "", "t": ["10:00", "11:35", "12:45", "14:55", "16:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/mickeys-magical-friendship-faire1/0803ZN_2161JK_JB-16x9.jpg"}, {"id": "ee56b2f3", "park": "mk", "name": "Disney Festival of Fantasy Parade", "lat": 28.41895, "lng": -81.58379, "show": true, "type": "Parade", "mins": 20, "pref": "14:00", "desc": "Big daytime parade with floats from Disney films, along Main Street to Liberty Square.", "note": "", "t": ["14:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/disney-world/entertainment/magic-kingdom/festival-fantasy-parade/festival-of-fantasy-pinocchio-16x9.jpg"}, {"id": "f819079e", "park": "mk", "name": "Disney Adventure Friends Cavalcade", "lat": 28.41686, "lng": -81.58119, "show": true, "type": "Parade", "mins": 15, "pref": "11:05", "desc": "A short cavalcade of characters through the park.", "note": "", "t": ["11:05"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/disney-adventure-cavalcade/0804ZN_0015_JK_JB-16x9.jpg"}, {"id": "15041177", "park": "ep", "name": "Candlelight Processional", "lat": 28.36834, "lng": -81.54944, "show": true, "type": "Show", "mins": 40, "pref": "18:30", "desc": "A celebrity narrator tells the Christmas story with a choir and orchestra at America Gardens Theatre. Arrive 45 minutes early for a seat.", "note": "Optional paid dining package gives a guaranteed seat. Price is in the Disney app.", "t": ["16:45", "18:30", "20:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1216ZN_0899KP_JB_R2-16x9.jpg"}, {"id": "3dbf1ff2", "park": "ep", "name": "Luminous The Symphony of Us", "lat": 28.36976, "lng": -81.54712, "show": true, "type": "Fireworks", "mins": 15, "pref": "21:15", "desc": "Fireworks and music over World Showcase Lagoon. Good views from around the lagoon.", "note": "", "t": ["21:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/luminous-the-symphony-of-us/0215ZM_0426SD_R2_xak-16x9.jpg"}, {"id": "60cd5f33", "park": "ep", "name": "JOYFUL! A Celebration of the Season", "lat": 28.37363, "lng": -81.54975, "show": true, "type": "Show", "mins": 20, "pref": "14:00", "desc": "Live holiday music and dancing on the World Showcase stage.", "note": "", "t": ["14:00", "15:05", "16:10", "17:10"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1210ZL_1783AFN_xak-1-16x9.jpg"}, {"id": "016df02f", "park": "ep", "name": "See Santa Claus in Communicore Hall", "lat": 28.37378, "lng": -81.55003, "show": true, "type": "Character", "mins": 20, "pref": "10:00", "desc": "Visit Santa Claus in CommuniCore Hall.", "note": "", "t": ["10:00", "11:30", "13:00", "14:30", "16:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/festival-of-the-holidays/entertainment/1209ZL_3629AFN_xak-1-16x9.jpg"}, {"id": "f8dfc8f9", "park": "ep", "name": "United Kingdom Pavilion – Father Christmas", "lat": 28.37065, "lng": -81.55247, "show": true, "type": "Show", "mins": 10, "pref": "11:45", "desc": "Father Christmas tells a story in the UK pavilion.", "note": "", "t": ["11:45", "12:30", "13:20", "14:05", "15:50", "16:45", "17:35", "18:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "dec242f1", "park": "ep", "name": "France Pavilion – Père Noël", "lat": 28.36917, "lng": -81.55269, "show": true, "type": "Show", "mins": 10, "pref": "11:05", "desc": "Père Noël tells a story in the France pavilion.", "note": "", "t": ["10:00", "11:05", "12:10", "12:50", "14:20", "15:25", "16:30", "17:15"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "59077748", "park": "ep", "name": "Italy Pavilion – La Befana", "lat": 28.36767, "lng": -81.54823, "show": true, "type": "Show", "mins": 10, "pref": "11:30", "desc": "La Befana tells her story in the Italy pavilion.", "note": "", "t": ["11:30", "12:15", "13:00", "13:55", "15:30", "16:15", "17:00", "17:40"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/entertainment/1215ZP_6505MS_JRoh-16x9.jpg"}, {"id": "42328c39", "park": "hs", "name": "Fantasmic!", "lat": 28.36123, "lng": -81.55823, "show": true, "type": "Show", "mins": 30, "pref": "18:30", "desc": "Mickey's dream with water screens, fire and villains. Fills fast, so arrive 60 to 90 minutes early. Some scenes are loud and dark for little ones.", "note": "Optional paid dining package gives a guaranteed seat. Price is in the Disney app.", "t": ["18:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/fantasmic/1024ZO_3792AFN_xak-16x9.jpg"}, {"id": "375197ac", "park": "hs", "name": "Beauty and the Beast – Live on Stage", "lat": 28.35892, "lng": -81.5596, "show": true, "type": "Show", "mins": 30, "pref": "12:00", "desc": "The live stage musical of the film, in an air-conditioned theatre. A good rest.", "note": "", "t": ["11:00", "12:00", "14:30", "15:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/beauty-and-the-beast-live-on-stage/beauty-and-the-beast-live-on-stage-06.jpg"}, {"id": "d91a0e9a", "park": "hs", "name": "For the First Time in Forever: A Frozen Sing-Along Celebration", "lat": 28.35682, "lng": -81.55969, "show": true, "type": "Show", "mins": 25, "pref": "11:00", "desc": "A sing-along with Frozen favourites.", "note": "", "t": ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "15:50"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/frozen-sing-along-celebration/summer-update-00.jpg"}, {"id": "7357772c", "park": "hs", "name": "Indiana Jones Epic Stunt Spectacular!", "lat": 28.35667, "lng": -81.55861, "show": true, "type": "Show", "mins": 30, "pref": "12:00", "desc": "Stunt show with chases and explosions. It is loud.", "note": "", "t": ["10:45", "12:00", "13:15", "15:15", "16:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/hollywood-studios/indiana-jones-epic-stunt-spectacular/indiana-jones-epic-stunt-spectacular-00.jpg"}, {"id": "a7763ca6", "park": "hs", "name": "The Little Mermaid – A Musical Adventure", "lat": 28.35749, "lng": -81.56085, "show": true, "type": "Show", "mins": 20, "pref": "11:10", "desc": "A short live musical of The Little Mermaid.", "note": "", "t": ["10:00", "10:35", "11:10", "11:45", "12:20", "12:55", "13:30", "14:05", "14:40", "15:15", "15:50", "16:25", "17:00", "17:35", "18:10", "18:45"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/the-little-mermaid-a-musical-adventure/0520ZL_3204SD_jrod_r2-16x9.jpg"}, {"id": "3a4e0f49", "park": "ak", "name": "Festival of the Lion King", "lat": 28.35811, "lng": -81.59264, "show": true, "type": "Show", "mins": 30, "pref": "11:00", "desc": "Songs, acrobats and costumes from The Lion King, in a big air-conditioned theatre.", "note": "", "t": ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/dam/wdpro-assets/parks-and-tickets/entertainment/animal-kingdom/festival-of-the-lion-king/festival-of-the-lion-king-gallery00.jpg"}, {"id": "95712b31", "park": "ak", "name": "Finding Nemo: The Big Blue... and Beyond!", "lat": 28.3574, "lng": -81.58746, "show": true, "type": "Show", "mins": 40, "pref": "12:00", "desc": "A puppet and music show of Finding Nemo, indoors.", "note": "", "t": ["11:00", "12:00", "13:00", "14:30", "15:30", "16:30"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/entertainment/live-performances/Nemo_Hero-16x9.jpg"}, {"id": "2a55aee6", "park": "ak", "name": "Tree of Life Awakenings", "lat": 28.35799, "lng": -81.5906, "show": true, "type": "Show", "mins": 8, "pref": "18:00", "desc": "Animal projections and holiday stories on the Tree of Life after dark.", "note": "", "t": ["18:00"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/attractions/tree-of-life/0926ZP_2586DR_xak-16x9.jpg"}, {"id": "54bacde1", "park": "ak", "name": "Merry Menagerie", "lat": 28.35713, "lng": -81.59037, "show": true, "type": "Show", "mins": 20, "pref": "09:45", "desc": "Giant puppet animals dressed for winter, near Discovery Island.", "note": "", "t": ["09:45", "13:25"], "img": "https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/506/75/vision-dam/digital/parks-platform/parks-global-assets/disney-world/events/holiday/experience/1220ZN_12291SD_JB_R1-16x9.jpg"}];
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
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14",
   "6f6998e8-a629-412c-b964-2cb06af8e26b",
   "d56506e2-6ad3-443a-8065-fea37987248d",
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1"
  ],
  "steps": [
   "Leave the hotel at 7:40 am: Skyliner, direct line from the resort",
   "Early Entry 8:05 am. Rides in this order: Star Wars: Rise of the Resistance (about 18 min wait), Millennium Falcon: Smugglers Run (about 20 min wait), Star Tours – The Adventures Continue (about 17 min wait), Toy Story Mania! (about 45 min wait), Mickey & Minnie's Runaway Railway (about 55 min wait)",
   "After lunch, slow down: The Twilight Zone Tower of Terror (about 46 min wait), Alien Swirling Saucers (about 38 min wait), then a show or a rest",
   "After Fantasmic, the Sunset Boulevard lines are short: Slinky Dog Dash (about 40 min wait)",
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
    "Near Toy Story Mania!",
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
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f": "08:36",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec": "09:12",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5": "09:43",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14": "10:42",
   "6f6998e8-a629-412c-b964-2cb06af8e26b": "13:06",
   "d56506e2-6ad3-443a-8065-fea37987248d": "14:08",
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1": "19:28"
  }
 },
 {
  "date": "2026-12-19",
  "park": "hs",
  "title": "Hollywood Studios, visit 2: Slinky Dog Dash first",
  "rides": [
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1",
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14",
   "d56506e2-6ad3-443a-8065-fea37987248d",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5"
  ],
  "steps": [
   "Leave the hotel at 7:40 am: Skyliner, direct line from the resort",
   "Early Entry 8:06 am. Rides in this order: Slinky Dog Dash (about 25 min wait), Millennium Falcon: Smugglers Run (about 21 min wait), Star Tours – The Adventures Continue (about 19 min wait), Mickey & Minnie's Runaway Railway (about 57 min wait), Alien Swirling Saucers (about 47 min wait)",
   "After lunch, slow down: Toy Story Mania! (about 52 min wait), then a show or a rest",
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
    "Near Mickey & Minnie's Runaway Railway",
    [
     "43891eb1",
     "6a696644"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Alien Swirling Saucers",
    [
     "07b8c193",
     "4ea1129c",
     "451855cc"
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
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1": "08:06",
   "34c4916b-989b-4ff1-a7e3-a6a846a3484f": "08:43",
   "3b290419-8ca2-44bc-a710-a6c83fca76ec": "09:19",
   "6e118e37-5002-408d-9d88-0b5d9cdb5d14": "09:51",
   "d56506e2-6ad3-443a-8065-fea37987248d": "11:03",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5": "13:02"
  }
 },
 {
  "date": "2026-12-20",
  "park": "ep",
  "title": "EPCOT, visit 1: Test Track first",
  "rides": [
   "37ae57c5-feaf-4e47-8f27-4b385be200f0",
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0",
   "480fde8f-fe58-4bfb-b3ab-052a39d4db7c",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0",
   "dae68dee-dfba-4128-b594-6aa12add1070",
   "57acb522-a6fc-4aa4-a80e-21f21f317250",
   "fb076275-0570-4d62-b2a9-4d6515130fa3",
   "35ed719b-f7f0-488f-8346-4fbf8055d373",
   "61fb49f8-e62f-4e1c-ae0e-8ab9929037bc",
   "1f542745-cda1-4786-a536-5fff373e5964",
   "8c8cd77d-97f6-4309-b285-42aad90e9f15",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807"
  ],
  "steps": [
   "Leave the hotel at 8:00 am: Skyliner, change at Riviera for the International Gateway (by France)",
   "Early Entry 8:34 am. Rides in this order: Test Track (about 24 min wait), Remy's Ratatouille Adventure (about 57 min wait), Spaceship Earth (about 25 min wait), Mission: SPACE (about 23 min wait)",
   "After lunch, slow down: Journey of Water, Inspired by Moana, Turtle Talk With Crush (about 20 min wait), The Seas with Nemo & Friends (about 20 min wait), then a show or a rest",
   "Evening, before the show: Disney and Pixar Short Film Festival (about 25 min wait), Canada Far and Wide in Circle-Vision 360 (about 15 min wait), The American Adventure, Beauty and the Beast Sing-Along",
   "Late evening, after the show: Soarin' Across America (about 22 min wait)",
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
    "Near Remy's Ratatouille Adventure",
    [
     "0b543ab9",
     "0e673d4b"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Mission: SPACE",
    [
     "c7444c22",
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
     "85352291"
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
   "37ae57c5-feaf-4e47-8f27-4b385be200f0": "08:34",
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0": "09:22",
   "480fde8f-fe58-4bfb-b3ab-052a39d4db7c": "10:46",
   "5b6475ad-4e9a-4793-b841-501aa382c9c0": "11:26",
   "dae68dee-dfba-4128-b594-6aa12add1070": "13:06",
   "57acb522-a6fc-4aa4-a80e-21f21f317250": "13:41",
   "fb076275-0570-4d62-b2a9-4d6515130fa3": "14:25",
   "35ed719b-f7f0-488f-8346-4fbf8055d373": "16:45",
   "61fb49f8-e62f-4e1c-ae0e-8ab9929037bc": "17:30",
   "1f542745-cda1-4786-a536-5fff373e5964": "18:13",
   "8c8cd77d-97f6-4309-b285-42aad90e9f15": "18:50",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807": "19:26"
  }
 },
 {
  "date": "2026-12-21",
  "park": "ep",
  "title": "EPCOT, visit 2: Guardians of the Galaxy: Cosmic Rewind first",
  "rides": [
   "e3549451-b284-453d-9c31-e3b1207abd79",
   "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0",
   "22f48b73-01df-460e-8969-9eb2b4ae836c",
   "75449e85-c410-4cef-a368-9d2ea5d52b58",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807",
   "fb076275-0570-4d62-b2a9-4d6515130fa3"
  ],
  "steps": [
   "Leave the hotel at 8:00 am: Skyliner, change at Riviera for the International Gateway (by France)",
   "Early Entry 8:37 am. Rides in this order: Guardians of the Galaxy: Cosmic Rewind (about 35 min wait), Frozen Ever After (about 66 min wait), Gran Fiesta Tour Starring The Three Caballeros (about 15 min wait), Journey Into Imagination With Figment (about 22 min wait)",
   "After lunch, slow down: Soarin' Across America (about 47 min wait), The Seas with Nemo & Friends (about 22 min wait), then a show or a rest",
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
    "Eat before the noon rush. Near Journey Into Imagination With Figment",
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
   "e3549451-b284-453d-9c31-e3b1207abd79": "08:37",
   "8d7ccdb1-a22b-4e26-8dc8-65b1938ed5f0": "09:27",
   "22f48b73-01df-460e-8969-9eb2b4ae836c": "10:49",
   "75449e85-c410-4cef-a368-9d2ea5d52b58": "11:25",
   "81b15dfd-cf6a-466f-be59-3dd65d2a2807": "13:02",
   "fb076275-0570-4d62-b2a9-4d6515130fa3": "14:03"
  }
 },
 {
  "date": "2026-12-22",
  "park": "ak",
  "title": "Animal Kingdom, visit 1: Avatar Flight of Passage first",
  "rides": [
   "24cf863c-b6ba-4826-a056-0b698989cbf7",
   "64a6915f-a835-4226-ba5c-8389fc4cade3",
   "1b15c77b-0311-4171-8e59-7f38e6d60754"
  ],
  "steps": [
   "Leave the hotel at 6:50 am: Bus from Caribbean Beach (about 20 min)",
   "Early Entry 7:36 am. Rides in this order: Avatar Flight of Passage (about 35 min wait), Expedition Everest - Legend of the Forbidden Mountain (about 44 min wait)",
   "After lunch, slow down: Zootopia: Better Zoogether! (about 16 min wait), then a show or a rest",
   "Leave by about 1:29 pm for the pool and a rest, early dinner at the hotel",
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
    "Near Expedition Everest",
    [
     "859a02c9"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Expedition Everest",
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
   "24cf863c-b6ba-4826-a056-0b698989cbf7": "07:36",
   "64a6915f-a835-4226-ba5c-8389fc4cade3": "08:32",
   "1b15c77b-0311-4171-8e59-7f38e6d60754": "13:05"
  }
 },
 {
  "date": "2026-12-23",
  "park": "ak",
  "title": "Animal Kingdom, visit 2: Na'vi River Journey first",
  "rides": [
   "7a5af3b7-9bc1-4962-92d0-3ea9c9ce35f0",
   "64a6915f-a835-4226-ba5c-8389fc4cade3"
  ],
  "steps": [
   "Leave the hotel at 6:50 am: Bus from Caribbean Beach (about 20 min)",
   "Early Entry 7:36 am. Rides in this order: Na'vi River Journey (about 21 min wait), Expedition Everest - Legend of the Forbidden Mountain (about 48 min wait)",
   "Leave by about 1:00 pm for the pool and a rest, early dinner at the hotel"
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
    "Near Expedition Everest",
    [
     "859a02c9"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Expedition Everest",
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
   "7a5af3b7-9bc1-4962-92d0-3ea9c9ce35f0": "07:36",
   "64a6915f-a835-4226-ba5c-8389fc4cade3": "08:20"
  }
 },
 {
  "date": "2026-12-24",
  "park": "mk",
  "title": "Magic Kingdom, visit 1: TRON Lightcycle / Run first",
  "rides": [
   "5a43d1a7-ad53-4d25-abfe-25625f0da304",
   "72c7343a-f7fb-4f66-95df-c91016de7338",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4",
   "9d4d5229-7142-44b6-b4fb-528920969a2c",
   "0aae716c-af13-4439-b638-d75fb1649df3",
   "f163ddcd-43e1-488d-8276-2381c1db0a39",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d",
   "96455de6-f4f1-403c-9391-bf8396979149",
   "7c5e1e02-3a44-4151-9005-44066d5ba1da",
   "f5aad2d4-a419-4384-bd9a-42f86385c750",
   "890fa430-89c0-4a3f-96c9-11597888005e"
  ],
  "steps": [
   "Leave the hotel at 6:45 am: Bus from Caribbean Beach (about 25 min)",
   "Early Entry 7:37 am. Rides in this order: TRON Lightcycle / Run (about 25 min wait), Buzz Lightyear's Space Ranger Spin, Tomorrowland Transit Authority PeopleMover, Seven Dwarfs Mine Train (about 74 min wait), Mad Tea Party (about 33 min wait), Tomorrowland Speedway (about 36 min wait)",
   "After lunch, slow down: Pirates of the Caribbean (about 48 min wait), The Magic Carpets of Aladdin (about 31 min wait), then a show or a rest",
   "Evening, before the show: Mickey's PhilharMagic (about 20 min wait), \"it's a small world\" (about 40 min wait), Dumbo the Flying Elephant (about 35 min wait)",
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
    "Near Seven Dwarfs Mine Train",
    [
     "ab89d1f3",
     "5f42b43a"
    ]
   ],
   [
    "Lunch, 11:30",
    "Eat before the noon rush. Near Tomorrowland Speedway",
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
   "5a43d1a7-ad53-4d25-abfe-25625f0da304": "07:37",
   "72c7343a-f7fb-4f66-95df-c91016de7338": "08:13",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4": "08:36",
   "9d4d5229-7142-44b6-b4fb-528920969a2c": "09:06",
   "0aae716c-af13-4439-b638-d75fb1649df3": "10:28",
   "f163ddcd-43e1-488d-8276-2381c1db0a39": "11:08",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d": "13:09",
   "96455de6-f4f1-403c-9391-bf8396979149": "14:12",
   "7c5e1e02-3a44-4151-9005-44066d5ba1da": "16:45",
   "f5aad2d4-a419-4384-bd9a-42f86385c750": "17:24",
   "890fa430-89c0-4a3f-96c9-11597888005e": "18:22"
  }
 },
 {
  "date": "2026-12-25",
  "park": "mk",
  "title": "Magic Kingdom, visit 2: Jingle Cruise first",
  "rides": [
   "796b0a25-c51e-456e-9bb8-50a324e301b3",
   "de3309ca-97d5-4211-bffe-739fed47e92f",
   "2551a77d-023f-4ab1-9a19-8afec0190f39",
   "86a41273-5f15-4b54-93b6-829f140e5161",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d",
   "72c7343a-f7fb-4f66-95df-c91016de7338",
   "f163ddcd-43e1-488d-8276-2381c1db0a39",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4",
   "e8f0b426-7645-4ea3-8b41-b94ae7091a41",
   "f5aad2d4-a419-4384-bd9a-42f86385c750"
  ],
  "steps": [
   "Leave the hotel at 6:45 am: Bus from Caribbean Beach (about 25 min)",
   "Early Entry 7:34 am. Rides in this order: Jingle Cruise (about 22 min wait), Big Thunder Mountain Railroad (about 20 min wait), Haunted Mansion (about 31 min wait), Peter Pan's Flight (about 59 min wait), Pirates of the Caribbean (about 48 min wait)",
   "After lunch, slow down: Buzz Lightyear's Space Ranger Spin (about 54 min wait), Tomorrowland Speedway (about 31 min wait), then a show or a rest",
   "Evening, before the show: Tomorrowland Transit Authority PeopleMover (about 31 min wait), Monsters, Inc. Laugh Floor (about 16 min wait), \"it's a small world\" (about 33 min wait)",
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
    "Near Peter Pan's Flight",
    [
     "5f42b43a",
     "ab89d1f3"
    ]
   ],
   [
    "Lunch, 11:00",
    "Busiest week of the year, so eat early or after 1:30pm. Near Pirates of the Caribbean",
    [
     "ab1b9ce7",
     "5af2c3a9",
     "48d0c81e"
    ]
   ],
   [
    "Dinner, 5:00",
    "Before Happily Ever After. Counter service takes a meal credit",
    [
     "4c1ccb9e",
     "5135ff2e",
     "4bbaa21d"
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
   "796b0a25-c51e-456e-9bb8-50a324e301b3": "07:34",
   "de3309ca-97d5-4211-bffe-739fed47e92f": "08:14",
   "2551a77d-023f-4ab1-9a19-8afec0190f39": "08:45",
   "86a41273-5f15-4b54-93b6-829f140e5161": "09:28",
   "352feb94-e52e-45eb-9c92-e4b44c6b1a9d": "10:43",
   "72c7343a-f7fb-4f66-95df-c91016de7338": "13:09",
   "f163ddcd-43e1-488d-8276-2381c1db0a39": "14:15",
   "ffcfeaa2-1416-4920-a1ed-543c1a1695c4": "16:43",
   "e8f0b426-7645-4ea3-8b41-b94ae7091a41": "17:28",
   "f5aad2d4-a419-4384-bd9a-42f86385c750": "18:13"
  }
 },
 {
  "date": "2026-12-26",
  "park": "hs",
  "title": "Hollywood Studios, visit 3: Slinky Dog Dash first",
  "rides": [
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5"
  ],
  "steps": [
   "Leave the hotel at 8:10 am: Skyliner, direct line from the resort",
   "Early Entry 8:36 am. Rides in this order: Slinky Dog Dash (about 34 min wait), Toy Story Mania! (about 63 min wait)",
   "Leave by about 1:00 pm for the pool and a rest, early dinner at the hotel"
  ],
  "xmas": [
   "Sunset Seasons Greetings: holiday projections on Tower of Terror after dark",
   "Fantasmic! in the evening",
   "Hollywood Studios is open to 9:00 pm tonight (no Jollywood party)"
  ],
  "food": [
   [
    "Breakfast, 7:40",
    "Hotel food court (Centertown Market) or groceries from the room. Leave the hotel at 8:10 for Early Entry at 8:30",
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
    "Lunch, 11:00",
    "Busiest week of the year, so eat early or after 1:30pm. Near Toy Story Mania!",
    [
     "07b8c193",
     "1ae86482",
     "4ea1129c"
    ]
   ],
   [
    "Dinner, 5:30",
    "Rest first. Hotel food court, or a counter-service place at Disney Springs. Centertown Market uses a meal credit",
    []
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
   "399aa0a1-98e2-4d2b-b297-2b451e9665e1": "08:36",
   "20b5daa8-e1ea-436f-830c-2d7d18d929b5": "09:18"
  }
 },
 {
  "date": "2026-12-27",
  "park": "ep",
  "title": "EPCOT, visit 3: Remy's Ratatouille Adventure first",
  "rides": [
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0"
  ],
  "steps": [
   "Check out of the hotel. Bell Services can hold the bags",
   "From 9:40 am. Rides in this order: Remy's Ratatouille Adventure (about 73 min wait)",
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
   "1e735ffb-4868-47f1-b2cd-2ac1156cd5f0": "09:40"
  }
 }
];
const PLAN_META={
"at": "2026-12-12 16:53",
"from": "2026-12-18",
"notes": []
};
