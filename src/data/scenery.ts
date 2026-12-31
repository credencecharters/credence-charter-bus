import type { FleetImage } from "@/data/fleet"

/**
 * The photos at the top of the inner pages, written by `npm run scenery`.
 * Generated scenes are described without a place name, because they are not
 * photos of a real place.
 */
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
    position: "50% 40%",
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
  concertStage: {
    src: "/scenery/concert-stage.webp",
    alt: "Two sound engineers at a mixing desk facing a concert stage",
    position: "50% 30%",
  },
  riverGorge: {
    src: "/scenery/river-gorge.webp",
    alt: "Wide river between wooded hills with a snowy peak in the distance",
    position: "50% 40%",
  },
  redRockCanyon: {
    src: "/scenery/red-rock-canyon.webp",
    alt: "River running through a canyon of red rock cliffs",
  },
  rockyHarbor: {
    src: "/scenery/rocky-harbor.webp",
    alt: "Small harbor town below a green mountain",
  },
  riverboatSkyline: {
    src: "/scenery/riverboat-skyline.webp",
    alt: "Paddle steamer passing a city at sunset",
  },
  goldenGate: {
    src: "/scenery/golden-gate.webp",
    alt: "Red suspension bridge across a wide bay",
    position: "0% 60%",
  },
  mountainLake: {
    src: "/scenery/mountain-lake.webp",
    alt: "Tour boat on a clear blue lake between pine-covered mountains",
    position: "30% 50%",
  },
  tropicalBeach: {
    src: "/scenery/tropical-beach.webp",
    alt: "Curved sandy beach with a waterfall in the green hills behind it",
    position: "50% 40%",
  },
  woodedHighway: {
    src: "/scenery/wooded-highway.webp",
    alt: "Highway winding through wooded hills in fall",
  },
  islandHarbor: {
    src: "/scenery/island-harbor.webp",
    alt: "Sailboats and ferries among green islands",
  },
  lakeshoreCliffs: {
    src: "/scenery/lakeshore-cliffs.webp",
    alt: "Group on a sightseeing boat below striped sandstone cliffs",
    position: "60% 70%",
  },
  cityHighway: {
    src: "/scenery/city-highway.webp",
    alt: "Highway bridge leading into a city at dusk",
  },
  graniteValley: {
    src: "/scenery/granite-valley.webp",
    alt: "Meadow and forest between tall granite cliffs",
    position: "50% 40%",
  },
  alpineTown: {
    src: "/scenery/alpine-town.webp",
    alt: "Mountain town among golden aspens below snowy peaks",
    position: "50% 30%",
  },
  riverRoad: {
    src: "/scenery/river-road.webp",
    alt: "Road along a river into a small town below the mountains",
  },
  desertRoad: {
    src: "/scenery/desert-road.webp",
    alt: "Road through a desert of boulders and Joshua trees at sunset",
  },
  musicCity: {
    src: "/scenery/music-city.webp",
    alt: "Riverfront city skyline at sunset",
    position: "10% 50%",
  },
  desertCity: {
    src: "/scenery/desert-city.webp",
    alt: "Resort hotels in a desert city at sunset",
  },
  craterLake: {
    src: "/scenery/crater-lake.webp",
    alt: "Group at an overlook above a deep blue mountain lake",
  },
  riverCity: {
    src: "/scenery/river-city.webp",
    alt: "Riverboat passing the downtown of a river city",
    position: "20% 50%",
  },
  lighthouse: {
    src: "/scenery/lighthouse.webp",
    alt: "White lighthouse above a long sandy beach",
    position: "100% 10%",
  },
  woodedRidges: {
    src: "/scenery/wooded-ridges.webp",
    alt: "Layers of wooded ridges under a wide sky",
  },
} satisfies Record<string, FleetImage>
