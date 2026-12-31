import type { FleetFaq, FleetImage } from "@/data/fleet"
import { scenery } from "@/data/scenery"

export type TouringOption = {
  title: string
  capacity?: string
  body: string
  image?: FleetImage
}

export type TouringVehicle = {
  slug: string
  name: string
  vehicleName: string
  capacity: string
  short: string
  featured: boolean
  scene: FleetImage
  images: FleetImage[]
  detailImages?: FleetImage[]
  specs: { label: string; value: string }[]
  highlights: { label: string; tags: string[] }[]
  about: { title: string; paragraphs: string[] }
  related: { lead: string; label: string; href: string }
  idealFor: string[]
  uses: { title: string; body: string }[]
  equipmentTitle: string
  equipment: { title: string; items: string[] }[]
  options?: { title: string; items: TouringOption[] }
  checks?: { title: string; items: string[] }
  quoteVehicle?: string
}

export const touringVehicles: TouringVehicle[] = [
  {
    slug: "entertainer-coaches",
    name: "Entertainer Coaches",
    vehicleName: "Entertainer Coach",
    capacity: "Sleeps 12–16",
    short:
      "A sleeper coach for bands, artists, and touring crews. Everyone has a bunk, and the miles to the next city pass overnight.",
    featured: true,
    scene: scenery.concertStage,
    images: [
      {
        src: "/touring/entertainer-coach-silver.webp",
        alt: "Silver entertainer coach seen from the front",
      },
      {
        src: "/touring/entertainer-coach-exterior.webp",
        alt: "Dark gray entertainer coach parked under a cloudy sky",
      },
      {
        src: "/touring/entertainer-coach-lounge.webp",
        alt: "Front lounge of an entertainer coach with tan leather sofas",
      },
      {
        src: "/touring/entertainer-coach-kitchen.webp",
        alt: "Entertainer coach kitchen with a sofa, sink, microwave, and refrigerator",
      },
      {
        src: "/touring/entertainer-coach-bunks.webp",
        alt: "Aisle of an entertainer coach with curtained bunks on both sides",
      },
      {
        src: "/touring/entertainer-coach-rear-lounge.webp",
        alt: "Rear lounge of an entertainer coach with a wraparound leather sofa",
      },
    ],
    specs: [
      { label: "Vehicle type", value: "Sleeper coach" },
      { label: "Sleeps", value: "12–16 people" },
      { label: "Service area", value: "All 50 states" },
    ],
    highlights: [
      {
        label: "Most coaches have",
        tags: [
          "Sleeper bunks",
          "Front lounge",
          "Galley and refrigerator",
          "Bathroom",
        ],
      },
      {
        label: "On selected coaches",
        tags: ["Shower", "Wi-Fi", "Washer and dryer", "Trailer towing"],
      },
    ],
    about: {
      title: "Made for overnight drives",
      paragraphs: [
        "Most tours move at night. The crew loads out, everyone settles into a bunk, and the coach is at the next venue by morning. There is no hotel desk at 2 a.m. and no day lost to the drive.",
        "Floor plans vary from coach to coach. You can expect bunks, a front lounge, a galley, and storage on most of them. A rear lounge, a shower, or a hitch for an approved trailer comes on some. Give us your must-have list and we will look for a coach that covers it.",
      ],
    },
    related: {
      lead: "Carrying drums, amps, or merchandise?",
      label: "See the equipment trailers",
      href: "/touring/equipment-trailers",
    },
    idealFor: [
      "Band and artist tours",
      "Touring musicians and their crew",
      "Concert schedules across several cities",
      "Festival runs",
      "Production teams that travel overnight",
    ],
    uses: [
      {
        title: "Shows on back-to-back nights",
        body: "The group sleeps between cities and starts the day at the venue.",
      },
      {
        title: "Production crews",
        body: "Lighting, sound, and video people keep one schedule and arrive together.",
      },
      {
        title: "Long campaigns",
        body: "Cross several states without a new block of hotel rooms every night.",
      },
    ],
    equipmentTitle: "What is on board",
    equipment: [
      {
        title: "Typical features",
        items: [
          "Sleeper bunks, usually for 12 to 16 people depending on the floor plan",
          "Curtains or privacy dividers at the bunks on selected layouts",
          "Reading lights and air vents at the bunks, where equipped",
          "Front lounge or forward seating",
          "Rear lounge or more seating on selected coaches",
          "Galley or kitchenette",
          "Refrigerator and food storage",
          "Bathroom with a toilet and sink, plus a shower on selected coaches",
          "Heating and air conditioning",
          "Interior lighting and storage cabinets",
          "Luggage bays and space for personal items",
        ],
      },
      {
        title: "Available on selected coaches",
        items: [
          "Microwave, cooktop, or other kitchen appliances",
          "Shower and a larger bathroom",
          "Washer and dryer",
          "Wi-Fi",
          "Satellite or streaming entertainment",
          "Flat-screen TVs",
          "DVD and multimedia players",
          "Premium audio",
          "Power outlets and USB charging at the bunks or lounges",
          "Work desk or production workspace",
          "Exterior storage bays and extra cargo room",
          "Towing for an approved trailer",
        ],
      },
    ],
    quoteVehicle: "Entertainer Coach",
  },
  {
    slug: "star-coaches",
    name: "Star Coaches",
    vehicleName: "Star Coach",
    capacity: "Sleeps 4–8",
    short:
      "A premium coach with a private bedroom at the rear, for headline artists, VIP guests, and small touring parties.",
    featured: true,
    scene: scenery.musicCitySkyline,
    images: [
      {
        src: "/touring/star-coach-exterior.webp",
        alt: "Black, bronze, and white star coach",
      },
      {
        src: "/touring/star-coach-salon.webp",
        alt: "Star coach salon with gray leather sofas and a light floor",
      },
      {
        src: "/touring/star-coach-stateroom.webp",
        alt: "Star coach stateroom with a large bed and gray wood walls",
      },
    ],
    detailImages: [
      {
        src: "/touring/star-coach-shower.webp",
        alt: "Star coach shower with a glass door and tiled walls",
      },
      {
        src: "/touring/star-coach-bunks.webp",
        alt: "Star coach bunks with green curtains and the bedroom behind them",
      },
    ],
    specs: [
      { label: "Vehicle type", value: "Private sleeper coach" },
      { label: "Sleeps", value: "4–8 people" },
      { label: "Service area", value: "All 50 states" },
    ],
    highlights: [
      {
        label: "Most coaches have",
        tags: [
          "Private stateroom",
          "Queen or king bed",
          "Lounge",
          "Kitchen and refrigerator",
        ],
      },
      {
        label: "On selected coaches",
        tags: ["Ensuite bathroom", "Shower", "Washer and dryer", "Wi-Fi"],
      },
    ],
    about: {
      title: "Fewer beds, more privacy",
      paragraphs: [
        "A star coach gives up rows of bunks for a bedroom with a door. The rear stateroom has a queen or king bed, depending on the coach. The salon up front is the place for a meeting, a meal, or a quiet hour before the show.",
        "Selected coaches also have bunks or sofas that convert to beds, which works well for an assistant, a security team, or family. Tell us who needs the private room and who else is coming, and we will match the floor plan to your party.",
      ],
    },
    related: {
      lead: "Traveling with a full band and crew?",
      label: "See the entertainer coaches",
      href: "/touring/entertainer-coaches",
    },
    idealFor: [
      "Headline artists and performers",
      "Artist management and VIP guests",
      "Small touring parties",
      "Executives on multi-city trips",
    ],
    uses: [
      {
        title: "Headline artists",
        body: "The artist travels apart from the crew coach and rests in a quiet room before the show.",
      },
      {
        title: "Executives and candidates",
        body: "Take calls in the salon between stops and change in private.",
      },
      {
        title: "Talent on set",
        body: "The coach stays at the location as a dressing room and green room.",
      },
    ],
    equipmentTitle: "What is on board",
    equipment: [
      {
        title: "Typical features",
        items: [
          "Private master stateroom at the rear",
          "Queen or king bed, depending on the coach",
          "Sleeping space for about 4 to 8 people, depending on the layout",
          "Lounge or salon seating",
          "Kitchen or kitchenette",
          "Refrigerator and food storage",
          "Bathroom",
          "Heating and air conditioning",
          "Storage for clothing and belongings",
          "Premium interior finishes and lighting",
        ],
      },
      {
        title: "Available on selected coaches",
        items: [
          "Private ensuite bathroom",
          "Separate shower",
          "Extra bunks or seating that converts to beds",
          "Washer and dryer",
          "Microwave, cooktop, or upgraded kitchen appliances",
          "Flat-screen TVs",
          "Wi-Fi",
          "Premium sound and entertainment",
          "USB ports and power outlets",
          "Dining area or work desk",
          "Exterior luggage bays and extra storage",
          "Towing for an approved trailer",
        ],
      },
    ],
    quoteVehicle: "Star Coach",
  },
  {
    slug: "touring-rvs",
    name: "Touring RVs",
    vehicleName: "Touring RV",
    capacity: "Sleeps 2–10",
    short:
      "Class A, B, and C motorhomes for artists, small crews, families, and production staff who want to sleep, cook, and travel in one vehicle.",
    featured: false,
    scene: scenery.prairieRoad,
    images: [
      {
        src: "/touring/touring-rv-exterior.webp",
        alt: "White motorhome parked in red desert with hills behind it",
        position: "50% 90%",
      },
    ],
    specs: [
      { label: "Vehicle type", value: "Class A, B, or C motorhome" },
      { label: "Sleeps", value: "2–10 people" },
      { label: "Service area", value: "All 50 states" },
    ],
    highlights: [
      {
        label: "Most RVs have",
        tags: [
          "Beds",
          "Kitchen or kitchenette",
          "Refrigerator",
          "Lounge or dining area",
        ],
      },
      {
        label: "On selected RVs",
        tags: ["Full bathroom", "Generator", "Wi-Fi", "Slide-outs"],
      },
    ],
    about: {
      title: "A small home for a small crew",
      paragraphs: [
        "An RV suits a small group with stops outside the city and a reason to stay put for the night. Beds, a kitchen, and a table all come along, so the group can eat and rest without looking for a hotel.",
        "Start with the number of beds and pick the class from there. Then tell us how you plan to use it. If the crew is larger, or people need to sleep while the vehicle is moving, choose a sleeper coach instead.",
      ],
    },
    related: {
      lead: "Need to drive while people sleep?",
      label: "See the entertainer coaches",
      href: "/touring/entertainer-coaches",
    },
    idealFor: [
      "Artists with a small crew",
      "Long tours",
      "Festivals and events",
      "Production staff",
      "Private vacations and group trips",
    ],
    uses: [
      {
        title: "Solo artists and duos",
        body: "Play clubs and festivals without the cost of a full sleeper coach.",
      },
      {
        title: "Location shoots",
        body: "A small unit gets a place to rest and store gear far from town.",
      },
      {
        title: "National park trips",
        body: "Sleep near the trailhead and skip the drive back to a hotel.",
      },
    ],
    equipmentTitle: "What is on board",
    equipment: [
      {
        title: "Typical features",
        items: [
          "Fixed beds, convertible dinettes, or sofa beds, depending on the floor plan",
          "Kitchen or kitchenette",
          "Refrigerator",
          "Sink and counter space for cooking",
          "Bathroom on many models, with a layout that varies",
          "Heating and cooling in the living area",
          "Interior lighting",
          "Cabinets and storage",
          "Dining or lounge area",
          "Fresh-water and wastewater tanks, where fitted",
        ],
      },
      {
        title: "Available on selected RVs",
        items: [
          "Full bathroom with a separate shower",
          "Microwave, cooktop, oven, or upgraded appliances",
          "Generator or shore-power connection",
          "Solar panels and an auxiliary battery",
          "Awning and outdoor living area",
          "TV and entertainment",
          "Wi-Fi or mobile internet",
          "USB charging and 120V outlets",
          "Washer and dryer on selected larger RVs",
          "Slide-outs",
          "Bike racks, exterior storage, or cargo compartments",
        ],
      },
    ],
    options: {
      title: "Three classes to choose from",
      items: [
        {
          title: "Class A",
          capacity: "Sleeps 8–10",
          body: "The choice for larger parties. Look for a roomy living area, several places to sleep, and a bigger kitchen and more storage where fitted.",
        },
        {
          title: "Class B",
          capacity: "Sleeps 4–6",
          body: "A compact design that wastes no space. It suits smaller groups and is easier to drive and park.",
        },
        {
          title: "Class C",
          capacity: "Sleeps 2–4",
          body: "For a few people or one traveler. Many layouts put a bed over the cab and a practical living space behind it.",
        },
      ],
    },
  },
  {
    slug: "equipment-trailers",
    name: "Equipment Trailers",
    vehicleName: "Equipment Trailer",
    capacity: "7 × 14 and 6 × 12",
    short:
      "Enclosed trailers for instruments, backline, and merchandise. Rent one alone or with a coach or RV. For cargo only, never for passengers.",
    featured: false,
    scene: scenery.riverRoad,
    images: [
      {
        src: "/touring/trailer-7x14-blue.webp",
        alt: "Blue 7 × 14 enclosed trailer with a side door",
      },
      {
        src: "/touring/trailer-ramp-open.webp",
        alt: "Black enclosed trailer with the rear ramp down and the side door open",
      },
      {
        src: "/touring/trailer-7x14-gray.webp",
        alt: "Gray 7 × 14 enclosed trailer with the side door closed",
      },
      {
        src: "/touring/trailer-side-door-open.webp",
        alt: "Gray enclosed trailer with the side door open",
      },
      {
        src: "/touring/trailer-7x14-black.webp",
        alt: "Black 7 × 14 enclosed trailer with two axles",
      },
    ],
    detailImages: [
      {
        src: "/touring/trailer-interior.webp",
        alt: "View up the ramp into an empty enclosed trailer",
      },
    ],
    specs: [
      { label: "Vehicle type", value: "Enclosed cargo trailer" },
      { label: "Sizes", value: "7 × 14 and 6 × 12 feet" },
      { label: "Service area", value: "All 50 states" },
    ],
    highlights: [
      {
        label: "Carries",
        tags: [
          "Instruments and cases",
          "Backline",
          "Merchandise",
          "Crew luggage",
        ],
      },
      {
        label: "On selected trailers",
        tags: ["Side door", "Tie-down points", "Interior lights"],
      },
    ],
    about: {
      title: "Give the gear its own space",
      paragraphs: [
        "The bays under a coach fill up quickly. A drum kit, a few wardrobe cases, and boxes of shirts can use all of the room before the first suitcase goes in. With a trailer, the gear and the people stop competing for space.",
        "Trailers differ, so we check the exact unit. Before you book, we confirm its inside dimensions, loading height, and payload. Measure your largest case and make a list of everything else.",
      ],
    },
    related: {
      lead: "Need a coach to pull it?",
      label: "See the entertainer coaches",
      href: "/touring/entertainer-coaches",
    },
    idealFor: [
      "Band and artist equipment",
      "Backline and instruments",
      "Tour merchandise",
      "Production supplies",
      "Extra luggage",
    ],
    uses: [
      {
        title: "Behind a coach",
        body: "The gear arrives when you do, as long as the coach can tow it and a trailer is available.",
      },
      {
        title: "Behind a touring RV",
        body: "Cases ride outside, and the living space stays clear.",
      },
      {
        title: "On its own",
        body: "Rent only the trailer if you already have a vehicle that can pull it.",
      },
    ],
    equipmentTitle: "What fits, and what we check",
    equipment: [
      {
        title: "What you can carry",
        items: [
          "Musical instruments and cases",
          "Drum kits, keyboards, and eligible backline",
          "Amplifiers, speakers, and audio accessories",
          "Tour merchandise and boxed supplies",
          "Crew luggage and personal belongings",
          "Production accessories and touring supplies",
        ],
      },
      {
        title: "What we confirm for each trailer",
        items: [
          "Enclosed cargo body",
          "Rear access by ramp or barn doors",
          "Side door, if equipped",
          "Tie-down points or E-track, if fitted",
          "Interior lighting and ventilation, if fitted",
          "Locks and security",
          "Condition of the tires, brakes, and lights",
          "Gross weight rating and payload",
          "Inside dimensions and loading height",
        ],
      },
    ],
    options: {
      title: "Two trailer sizes",
      items: [
        {
          title: "7 × 14 enclosed trailer",
          body: "The larger trailer, for a full set of touring equipment. The size is nominal and measured on the outside: 7 feet wide and 14 feet long.",
          image: {
            src: "/touring/trailer-7x14-front.webp",
            alt: "Black 7 × 14 enclosed trailer seen from the front",
          },
        },
        {
          title: "6 × 12 enclosed trailer",
          body: "The smaller trailer, for lighter loads. The size is nominal and measured on the outside: 6 feet wide and 12 feet long.",
          image: {
            src: "/touring/trailer-6x12-black.webp",
            alt: "Black 6 × 12 enclosed trailer with one axle",
          },
        },
      ],
    },
    checks: {
      title: "What we settle before you book",
      items: [
        "Whether the trailer is rented alone or with a coach or RV",
        "Whether the vehicle can tow it: hitch type, electrical connector, and brake controller",
        "Whether the company that operates the coach or RV allows towing",
        "Loaded weight, payload, and legal limits",
        "Who handles towing, delivery, pickup, loading, and securing the cargo",
        "Insurance, rental period, distance limits, and help after a breakdown",
      ],
    },
    quoteVehicle: "Trailer only",
  },
]

export function getTouringVehicle(slug: string) {
  return touringVehicles.find((vehicle) => vehicle.slug === slug)
}

export const touringTrips = [
  {
    title: "Artist and band tours",
    body: "Count beds first, then seats. A full band and crew usually fit an entertainer coach. A headliner with a small party fits a star coach, and a duo often needs only an RV.",
  },
  {
    title: "Concert runs",
    body: "The order of the cities sets how far the coach drives each night. Send your dates and venues early, even the ones still on hold.",
  },
  {
    title: "Festivals",
    body: "Artists need a ride that can move at short notice between the airport, the hotel, and the stage. Mini buses and school buses carry the crowd.",
  },
  {
    title: "Production crews",
    body: "Crews arrive before the doors open and leave after the last case is packed. A sleeper coach lets them rest before the next load-in.",
  },
  {
    title: "Film and TV",
    body: "A star coach can stay at the location as a private room between takes, with a bathroom, a kitchen, and space for wardrobe.",
  },
  {
    title: "VIP and campaign tours",
    body: "A private room and a lounge for calls wait outside every stop. Staff can go ahead in a sprinter van or mini bus and set up.",
  },
]

export const touringBookingOptions = [
  {
    title: "Entertainer coach and trailer",
    body: "A sleeper coach with an enclosed trailer behind it, subject to availability and what the coach can tow.",
  },
  {
    title: "Star coach and trailer",
    body: "A private coach and an approved trailer, for an artist or a VIP party.",
  },
  {
    title: "Touring RV",
    body: "A Class A, B, or C motorhome, chosen by group size and what you need inside.",
  },
  {
    title: "Trailer only",
    body: "An enclosed trailer without a coach or RV.",
  },
]

export const touringFaqs: FleetFaq[] = [
  {
    question: "Which touring vehicle do we need?",
    answer:
      "It depends on how many people sleep on board. A band and crew of 12 to 16 usually need an entertainer coach. A party of 4 to 8 with one person who wants a private room needs a star coach. A smaller group can often use an RV. If you are not sure, leave the choice open in the form and we will suggest one.",
  },
  {
    question:
      "What is the difference between an entertainer coach and a star coach?",
    answer:
      "An entertainer coach usually sleeps 12 to 16 people in bunks. A star coach sleeps about 4 to 8 and has a private stateroom at the rear with a queen or king bed.",
  },
  {
    question: "Can we sleep, cook, and shower on board?",
    answer:
      "On many touring vehicles, yes. Entertainer coaches and star coaches have beds, a kitchen or kitchenette, and a bathroom. Showers come on selected coaches, so tell us if you need one.",
  },
  {
    question: "Do touring vehicles have Wi-Fi?",
    answer:
      "Some do. Choose Wi-Fi in the request form, and we will confirm whether the vehicle for your tour has it.",
  },
  {
    question: "Can we bring band gear or extra luggage?",
    answer:
      "Yes. We rent enclosed 7 × 14 and 6 × 12 trailers, alone or with a coach or RV that can tow one. Tell us what you are carrying and the size of your largest case.",
  },
  {
    question: "Can anyone ride in the trailer?",
    answer:
      "No. Trailers are for cargo only. Everyone travels in the coach, the RV, or another passenger vehicle.",
  },
]

export const touringPrep = [
  "Your dates, with the first and last city",
  "How many people need a bed, and who needs a private room",
  "Instruments and cases, with rough sizes and weights",
  "Anything on board that you cannot do without",
]
