import type { FleetImage } from "@/data/fleet"

/** The photos at the top of the inner pages, written by `npm run photos`. */
export const scenery = {
  coastHighway: {
    src: "/scenery/coast-highway.webp",
    alt: "Two-lane highway curving above the Pacific Ocean",
  },
  bigSurBridge: {
    src: "/scenery/big-sur-bridge.webp",
    alt: "Bixby Creek Bridge on the Big Sur coast in California",
    position: "50% 50%",
  },
  mountRushmoreBlueSky: {
    src: "/scenery/mount-rushmore-blue-sky.webp",
    alt: "Mount Rushmore in South Dakota under a clear blue sky",
    position: "50% 20%",
  },
  lincolnMemorial: {
    src: "/scenery/lincoln-memorial.webp",
    alt: "Visitors on the steps of the Lincoln Memorial in Washington, DC",
    position: "50% 18%",
  },
  chicagoCloudGate: {
    src: "/scenery/cloud-gate-crowd.webp",
    alt: "Visitors around Cloud Gate in Millennium Park, Chicago",
    position: "50% 70%",
  },
  navyPierWheel: {
    src: "/scenery/navy-pier-wheel.webp",
    alt: "Centennial Wheel at Navy Pier in Chicago",
    position: "50% 30%",
  },
  philadelphiaMuseum: {
    src: "/scenery/philadelphia-museum.webp",
    alt: "Philadelphia Museum of Art with the city skyline behind it",
    position: "50% 42%",
  },
  gettysburgMemorial: {
    src: "/scenery/gettysburg-memorial.webp",
    alt: "Pennsylvania State Memorial on the Gettysburg battlefield",
    position: "50% 47%",
  },
  ballparkAtDusk: {
    src: "/scenery/ballpark-at-dusk.webp",
    alt: "Full baseball stadium in Denver at dusk",
    position: "50% 32%",
  },
  weddingParty: {
    src: "/scenery/wedding-party.webp",
    alt: "Bride and groom walking between their cheering wedding guests",
    position: "50% 72%",
  },
  conferenceRoom: {
    src: "/scenery/conference-room.webp",
    alt: "Colleagues with laptops around a long conference table",
    position: "50% 75%",
  },
  groupHike: {
    src: "/scenery/group-hike.webp",
    alt: "Group of friends walking a trail in the hills near Temecula, California",
    position: "50% 55%",
  },
  silverCoach: {
    src: "/touring/star-silver.webp",
    alt: "Silver touring coach parked beside tall trees",
    position: "50% 72%",
  },
  blueCoach: {
    src: "/touring/entertainer-blue.webp",
    alt: "Blue coach parked in an open lot under a clear sky",
    position: "50% 45%",
  },
  monumentValleyRoad: {
    src: "/scenery/monument-valley-road.webp",
    alt: "Straight highway leading to the red buttes of Monument Valley",
    position: "50% 55%",
  },
  glacierPeaks: {
    src: "/scenery/glacier-peaks.webp",
    alt: "Rocky peaks above Grinnell Lake in Glacier National Park, Montana",
    position: "50% 35%",
  },
  joshuaTreeRoad: {
    src: "/scenery/joshua-tree-road.webp",
    alt: "Desert highway lined with Joshua trees",
    position: "50% 70%",
  },
  yosemiteValley: {
    src: "/scenery/yosemite-valley.webp",
    alt: "El Capitan and Bridalveil Fall above Yosemite Valley",
    position: "50% 50%",
  },
  interstateValley: {
    src: "/scenery/interstate-valley.webp",
    alt: "Interstate highway running through green mountains",
  },
  downtownStorefronts: {
    src: "/scenery/downtown-storefronts.webp",
    alt: "Brick storefronts along a historic downtown street",
    position: "50% 75%",
  },
  badlandsHikers: {
    src: "/scenery/badlands-hikers.webp",
    alt: "Hikers standing between striped cliffs in the Badlands",
    position: "50% 75%",
  },
  redwoodHighway: {
    src: "/scenery/redwood-highway.webp",
    alt: "Two-lane road through tall redwood trees",
    position: "50% 80%",
  },
  canyonRoadDusk: {
    src: "/scenery/canyon-road-dusk.webp",
    alt: "Winding road toward red canyon cliffs at dusk",
    position: "50% 65%",
  },
  parkwayBend: {
    src: "/scenery/parkway-bend.webp",
    alt: "Mountain parkway curving along a wooded ridge",
    position: "50% 50%",
  },
  fallHighway: {
    src: "/scenery/fall-highway.webp",
    alt: "Highway between golden aspen trees with mountains ahead",
    position: "50% 75%",
  },
  vermontChurch: {
    src: "/scenery/vermont-church.webp",
    alt: "White church steeple among fall trees in Vermont",
    position: "50% 18%",
  },
  lasVegasDusk: {
    src: "/scenery/las-vegas-dusk.webp",
    alt: "Las Vegas Strip hotels lit up at dusk",
    position: "50% 60%",
  },
  brooklynBridgeTraffic: {
    src: "/scenery/brooklyn-bridge-traffic.webp",
    alt: "Evening traffic on the Brooklyn Bridge below the New York skyline",
    position: "50% 60%",
  },
  desertBoulders: {
    src: "/scenery/desert-boulders.webp",
    alt: "Paved road past Joshua trees and desert boulders",
    position: "50% 75%",
  },
  airportTravelers: {
    src: "/scenery/airport-travelers.webp",
    alt: "Two travelers walking past the windows of an airport terminal",
    position: "50% 65%",
  },
  tetonHighway: {
    src: "/scenery/teton-highway.webp",
    alt: "Straight road toward the snow-covered Teton Range",
    position: "50% 60%",
  },
  nashvilleSunset: {
    src: "/scenery/nashville-sunset.webp",
    alt: "Nashville skyline reflected in the Cumberland River at sunset",
    position: "50% 18%",
  },
  plainsHighway: {
    src: "/scenery/plains-highway.webp",
    alt: "Two-lane highway across open grassland",
    position: "50% 50%",
  },
  highPassRoad: {
    src: "/scenery/high-pass-road.webp",
    alt: "Road winding up to a snowy mountain pass",
    position: "50% 70%",
  },
  bandOnStage: {
    src: "/scenery/band-on-stage.webp",
    alt: "Rock band on a stage lit in blue and orange",
    position: "50% 35%",
  },
} satisfies Record<string, FleetImage>
