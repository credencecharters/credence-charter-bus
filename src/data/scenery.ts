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
  mountRushmoreFlags: {
    src: "/scenery/mount-rushmore-flags.webp",
    alt: "Avenue of Flags leading to Mount Rushmore in South Dakota",
    position: "50% 30%",
  },
  mountRushmore: {
    src: "/scenery/mount-rushmore.webp",
    alt: "The four presidents carved into Mount Rushmore",
    position: "50% 70%",
  },
  chicagoCloudGate: {
    src: "/scenery/chicago-cloud-gate.webp",
    alt: "Visitors around Cloud Gate in Millennium Park, Chicago",
    position: "50% 80%",
  },
  chicagoFerrisWheel: {
    src: "/scenery/chicago-ferris-wheel.webp",
    alt: "Centennial Wheel at Navy Pier in Chicago",
  },
  philadelphiaSkyline: {
    src: "/scenery/philadelphia-skyline.webp",
    alt: "Philadelphia skyline above the trees of Fairmount Park",
  },
  gettysburg: {
    src: "/scenery/gettysburg.webp",
    alt: "Soldiers' National Monument among tall trees in Gettysburg",
  },
  fieldOfDreams: {
    src: "/scenery/field-of-dreams.webp",
    alt: "Baseball players in vintage uniforms lined up along a cornfield in Dyersville, Iowa",
  },
  weddingCouple: {
    src: "/scenery/wedding-couple.webp",
    alt: "Newlyweds sitting together by a lake at sunset",
    position: "50% 42%",
  },
  businessMeeting: {
    src: "/scenery/business-meeting.webp",
    alt: "Colleagues talking around a laptop at a meeting table",
    position: "45% 50%",
  },
  friendsAtSunset: {
    src: "/scenery/friends-at-sunset.webp",
    alt: "Four friends standing by the water at sunset",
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
  archesWindow: {
    src: "/scenery/arches-window.webp",
    alt: "Turret Arch seen through a sandstone window in Arches National Park",
    position: "50% 70%",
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
