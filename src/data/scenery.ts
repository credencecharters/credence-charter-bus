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
  woodedHighway: {
    src: "/scenery/wooded-highway.webp",
    alt: "Highway winding through wooded hills in fall",
  },
  cityHighway: {
    src: "/scenery/city-highway.webp",
    alt: "Highway bridge leading into a city at dusk",
  },
  riverRoad: {
    src: "/scenery/river-road.webp",
    alt: "Road along a river into a small town below the mountains",
  },
  desertRoad: {
    src: "/scenery/desert-road.webp",
    alt: "Road through a desert of boulders and Joshua trees at sunset",
  },
  musicCitySkyline: {
    src: "/scenery/music-city-skyline.webp",
    alt: "Riverfront city skyline at sunset",
    position: "10% 50%",
  },
  desertCity: {
    src: "/scenery/desert-city.webp",
    alt: "Resort hotels in a desert city at sunset",
  },
  mountainOverlook: {
    src: "/scenery/mountain-overlook.webp",
    alt: "Travelers beside their coach at an overlook above wooded mountains",
    position: "60% 100%",
  },
  redwoodRoad: {
    src: "/scenery/redwood-road.webp",
    alt: "Visitors looking up at a giant redwood as a coach passes on the forest road",
    position: "40% 50%",
  },
  valleyFarm: {
    src: "/scenery/valley-farm.webp",
    alt: "Coach on a country road above old barns in a green mountain valley",
    position: "50% 80%",
  },
  desertGarden: {
    src: "/scenery/desert-garden.webp",
    alt: "Group walking to their coach among tall saguaro cactus",
    position: "80% 50%",
  },
  badlandsRoad: {
    src: "/scenery/badlands-road.webp",
    alt: "Coach and its passengers at a roadside stop in striped badlands",
    position: "75% 60%",
  },
  redRockRoad: {
    src: "/scenery/red-rock-road.webp",
    alt: "Coaches and tour groups on a desert road below red rock peaks",
  },
  sandstoneArches: {
    src: "/scenery/sandstone-arches.webp",
    alt: "Travelers near a curved desert road below two sandstone arches",
    position: "30% 60%",
  },
  valleyOverlook: {
    src: "/scenery/valley-overlook.webp",
    alt: "Travelers photographing a valley of granite cliffs as a coach passes",
    position: "70% 90%",
  },
  treeLinedStreet: {
    src: "/scenery/tree-lined-street.webp",
    alt: "Coaches parked along a tree-lined downtown street",
    position: "55% 80%",
  },
  valleyHighway: {
    src: "/scenery/valley-highway.webp",
    alt: "Coaches on a highway leading into a mountain resort town",
    position: "50% 60%",
  },
  duskCanyonRoad: {
    src: "/scenery/dusk-canyon-road.webp",
    alt: "Coaches following a winding canyon road at dusk",
    position: "50% 60%",
  },
  mountainRoad: {
    src: "/scenery/mountain-road.webp",
    alt: "Coach on a mountain road through bright fall trees",
    position: "80% 50%",
  },
  fallLakeRoad: {
    src: "/scenery/fall-lake-road.webp",
    alt: "Coach on a winding road through fall woods beside a small lake",
    position: "50% 80%",
  },
  hillTown: {
    src: "/scenery/hill-town.webp",
    alt: "Road into a white-steepled town below wooded hills",
    position: "20% 50%",
  },
  mountainCity: {
    src: "/scenery/mountain-city.webp",
    alt: "City skyline below a line of mountains at sunset",
  },
  prairieRoad: {
    src: "/scenery/prairie-road.webp",
    alt: "Road winding across open grassland between rocky hills",
    position: "50% 40%",
  },
} satisfies Record<string, FleetImage>
