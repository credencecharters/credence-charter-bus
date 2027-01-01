import type { FleetImage } from "@/data/fleet"
import { scenery } from "@/data/scenery"

export type Service = {
  slug: string
  name: string
  note: string
  seoTitle: string
  short: string
  image: FleetImage
  scene: FleetImage
  intro: string[]
  whatWeHandle: string[]
  trips: { title: string; body: string }[]
  relatedFleetSlugs: string[]
  guideSlugs: string[]
}

export const services: Service[] = [
  {
    slug: "corporate-travel",
    name: "Corporate Travel",
    note: "Offsites and conferences",
    seoTitle: "Corporate Bus Rental & Employee Shuttle Service",
    short:
      "Shuttles, offsites, and conference transport that keep your team moving on schedule.",
    image: {
      src: "/services/staff-shuttle.webp",
      alt: "White shuttle bus parked in an open lot",
    },
    scene: scenery.businessMeeting,
    intro: [
      "When a team needs to be somewhere, the transportation should be the one thing nobody has to think about. We handle employee shuttles, offsite retreats, conference transfers, and investor days for companies of every size.",
      "One coordinator, one invoice, and a driver who's briefed on your schedule. Recurring routes and last-minute changes are both part of the job.",
    ],
    whatWeHandle: [
      "Daily and event employee shuttles",
      "Conference and trade-show transfers",
      "Offsite retreats and team events",
      "Client and investor transportation",
    ],
    trips: [
      {
        title: "Employee shuttle services",
        body:
          "A corporate shuttle service takes staff between a train station, a remote parking lot, and the office on a fixed timetable. Employee transportation can run for a single week, by the month, or on a two to three month contract.",
      },
      {
        title: "Conference and convention transportation",
        body:
          "Shuttles run between hotels and the convention center in loops, so attendees never wait long. We plan conference transportation around the program, with more vehicles for the opening session and the closing dinner.",
      },
      {
        title: "Executive transportation services",
        body:
          "Senior leaders and clients travel by chauffeured sedan or black SUV, and a sprinter van keeps a small executive team together. One coordinator handles the cars and the coaches, so the whole visit sits on one schedule.",
      },
      {
        title: "Company and bank outings",
        body:
          "Branch teams and departments ride to a ball game, a golf day, or a holiday dinner in one vehicle. Nobody has to park, and nobody has to drive home afterward.",
      },
    ],
    relatedFleetSlugs: ["coach-buses", "mini-buses", "sprinter-vans"],
    guideSlugs: [
      "bank-outing-transportation",
      "monthly-shuttle-bus-rental",
      "short-term-bus-rental-contracts",
      "executive-black-car-service",
      "black-suv-service-for-executives",
      "corporate-event-transportation-guide",
    ],
  },
  {
    slug: "event-transportation",
    name: "Event Transportation",
    note: "Concerts and reunions",
    seoTitle: "Event Transportation & Shuttle Bus Service",
    short:
      "Concerts, festivals, reunions, and big days — everyone arrives together, parking solved.",
    image: {
      src: "/services/concert-crowd.webp",
      alt: "Concert crowd with raised hands in front of a lit stage",
      position: "50% 70%",
    },
    scene: scenery.chicagoFerrisWheel,
    intro: [
      "Big events come with parking headaches, staggered arrivals, and someone always running late. A dedicated bus solves all three: your group leaves together, arrives together, and gets picked up at the door when it's over.",
      "We plan pickup points, timing, and routes around your event so the ride is part of the fun rather than a logistics problem.",
    ],
    whatWeHandle: [
      "Concerts and festivals",
      "Family reunions",
      "Church and community events",
      "Convention and expo shuttles",
    ],
    trips: [
      {
        title: "Event shuttle service",
        body:
          "An event shuttle bus runs between a parking area or a hotel and the venue, for as long as the event lasts. We set the number of vehicles from your headcount and the length of the loop.",
      },
      {
        title: "Marathons, races, and festivals",
        body:
          "Runners and festival guests need to arrive before the roads close. We plan drop-off points and return times around the event's own traffic plan, which often changes the normal route.",
      },
      {
        title: "Church, nonprofit, and senior group transportation",
        body:
          "Congregations, charities, and senior living communities book buses for services, fundraisers, and day trips. Vehicles with wheelchair lifts are available on request.",
      },
      {
        title: "Private event transportation",
        body:
          "Family reunions, anniversaries, and birthday parties can hold a bus for the whole evening. Guests travel together, and the vehicle is waiting when the party ends.",
      },
    ],
    relatedFleetSlugs: ["coach-buses", "party-buses", "mini-buses"],
    guideSlugs: [
      "marathon-transportation-guide",
      "church-group-transportation-guide",
      "festival-and-concert-transportation",
      "kentucky-derby-group-transportation",
      "party-bus-rental-cost",
      "how-much-to-tip-charter-bus-driver",
    ],
  },
  {
    slug: "airport-transfers",
    name: "Airport Transfers",
    note: "Group pickups and drop-offs",
    seoTitle: "Airport Shuttle Service & Group Airport Transfers",
    short:
      "Group airport pickups and drop-offs with flight tracking and meet-and-greet service.",
    image: {
      src: "/services/airport-shuttle-riders.webp",
      alt: "Passengers seated on an airport shuttle while the driver loads a suitcase",
    },
    scene: scenery.airportTravelers,
    intro: [
      "Landing with a group is the worst time to improvise. We track your flight, meet you at arrivals, and load everyone — and everything — into one vehicle sized for the job.",
      "From a single executive sedan to a full coach for a touring group, airport runs are timed around real arrival times, not guesses.",
    ],
    whatWeHandle: [
      "Group arrivals and departures",
      "Flight tracking and schedule adjustment",
      "Meet-and-greet at baggage claim",
      "Crew and team transfers",
    ],
    trips: [
      {
        title: "Airport shuttle bus for groups",
        body:
          "A mini bus or an airport charter bus carries 20 to 56 people with their luggage in one trip. It suits conference teams, school groups, and wedding guests who land close together.",
      },
      {
        title: "Vans and black cars",
        body:
          "A sprinter van takes 10 to 14 passengers, a black SUV up to 7, and a sedan up to 4. They use the same curb as any other car at most airports, which keeps the pickup short.",
      },
      {
        title: "Hotel shuttle service",
        body:
          "Hotels and event planners book a shuttle loop between the airport and the lobby on busy arrival days. Guests receive a timetable, and the front desk gets one number to call.",
      },
      {
        title: "Cruise port transfers",
        body:
          "Groups that fly in before a cruise can ride from the airport to the port in one vehicle. Under-bus bays hold the large suitcases that do not fit in a row of taxis.",
      },
    ],
    relatedFleetSlugs: ["sprinter-vans", "suvs", "sedans", "mini-buses"],
    guideSlugs: [
      "airport-bus-and-van-charter",
      "cruise-port-group-transportation",
      "sprinter-van-rental-with-driver",
      "black-car-service-guide",
      "black-suv-service-for-executives",
      "how-much-to-tip-charter-bus-driver",
    ],
  },
  {
    slug: "sports-team-travel",
    name: "Sports Team Travel",
    note: "Players, staff, and gear",
    seoTitle: "Sports Team Transportation & Team Bus Rental",
    short:
      "Team, gear, and staff to the venue on time — game days, tournaments, and full seasons.",
    image: {
      src: "/services/baseball-lineup.webp",
      alt: "Baseball team lined up on the field before a game",
      position: "50% 85%",
    },
    scene: scenery.fieldOfDreams,
    intro: [
      "Coaches have enough to manage on game day. We move teams, equipment, and support staff to venues on time, with luggage bays that swallow gear bags and drivers who know stadium access routes.",
      "Single games, weekend tournaments, or a full season schedule — we build the transportation plan around your fixture list.",
    ],
    whatWeHandle: [
      "Game-day team transport",
      "Tournament and multi-stop trips",
      "Equipment and gear hauling",
      "Fan and booster shuttles",
    ],
    trips: [
      {
        title: "Team bus rental for away games",
        body:
          "One coach carries the roster, the staff, and the equipment, so everyone is on site for warm-up. Tell us the gear list with the headcount, because bags often decide the size of the bus.",
      },
      {
        title: "School and college athletic teams",
        body:
          "Athletic team transportation for schools needs a firm return time and a quote that the district or the athletic department can approve. We itemize each trip for that reason.",
      },
      {
        title: "Tournaments and overnight trips",
        body:
          "The bus can stay with the team for the weekend and cover the hotel, the fields, and meals. Long days are planned around the driver's legal hours from the start.",
      },
      {
        title: "Fan transportation",
        body:
          "Families and boosters travel on a bus of their own, with a later departure and a relaxed return. The team keeps a quiet ride, and supporters do not have to find stadium parking.",
      },
    ],
    relatedFleetSlugs: ["motor-coaches", "mini-buses", "school-buses"],
    guideSlugs: [
      "sports-team-travel-guide",
      "marathon-transportation-guide",
      "how-long-can-a-bus-driver-drive",
    ],
  },
  {
    slug: "wedding-transportation",
    name: "Wedding & Group Celebrations",
    note: "Guests and wedding parties",
    seoTitle: "Wedding Transportation & Wedding Shuttle Service",
    short:
      "Guest shuttles, wedding-party limos, and send-offs — timed to the minute on the big day.",
    image: {
      src: "/services/wedding-limousine.webp",
      alt: "White stretch limousine outside a stone estate",
    },
    scene: scenery.weddingCouple,
    intro: [
      "A wedding runs on a timeline, and transportation is the thread that holds it together. We shuttle guests between hotels, ceremony, and reception, and carry the wedding party in style.",
      "Your coordinator gets a single point of contact and a schedule built around the day — first look to last dance.",
    ],
    whatWeHandle: [
      "Guest shuttles between venues",
      "Wedding-party limousines",
      "Bachelor and bachelorette outings",
      "End-of-night send-offs",
    ],
    trips: [
      {
        title: "Wedding guest transportation",
        body:
          "A wedding shuttle bus runs between the hotel, the ceremony, and the reception. Guests who do not know the area have no directions to follow, and nobody drives after the toast.",
      },
      {
        title: "The couple and the wedding party",
        body:
          "A limousine carries up to 10 people for the ceremony and the photos. For a larger wedding party, a sprinter van or a party bus keeps everyone together between locations.",
      },
      {
        title: "Bachelor and bachelorette party transportation",
        body:
          "One vehicle stays with the group for the evening, so nobody is left waiting for a ride between stops. Send the list of places, and we will time the route.",
      },
      {
        title: "Rehearsal dinners and farewell brunches",
        body:
          "The days around the wedding need rides too. Book them together with the main shuttle, and one coordinator will have the whole weekend on a single schedule.",
      },
    ],
    relatedFleetSlugs: ["limousines", "party-buses", "mini-buses", "school-buses"],
    guideSlugs: [
      "how-to-rent-a-charter-bus-for-a-wedding",
      "wedding-shuttle-cost",
      "party-bus-rental-cost",
      "bachelor-bachelorette-party-bus",
      "bus-rental-for-15-to-30-people",
      "how-much-to-tip-charter-bus-driver",
    ],
  },
  {
    slug: "city-tours",
    name: "City Tours",
    note: "Sightseeing with a driver",
    seoTitle: "City Tours, Sightseeing & Tour Bus Rental",
    short:
      "Sightseeing charters with a driver who knows the route — hop between landmarks without hunting for parking.",
    image: {
      src: "/services/capitol-visitors.webp",
      alt: "Visitors looking toward the United States Capitol",
      position: "50% 60%",
    },
    scene: scenery.chicagoCloudGate,
    intro: [
      "Seeing a city with a group is better when nobody has to navigate, park, or count heads across three rideshares. Your driver handles the route while your group watches the city go by together.",
      "We plan tour charters around your list of stops — museums, landmarks, neighborhoods, restaurants — with dwell time at each and a warm bus waiting when you're ready for the next one.",
    ],
    whatWeHandle: [
      "Sightseeing loops and landmark routes",
      "Museum and attraction hops with timed stops",
      "Food and neighborhood tours",
      "Visiting groups, reunions, and conventions",
    ],
    trips: [
      {
        title: "Sightseeing tours with your own driver",
        body:
          "A sightseeing charter bus follows your list of stops instead of a fixed loop. You decide how long to stay at each place, and the bus picks you up where you got off.",
      },
      {
        title: "Senior groups and social clubs",
        body:
          "Short walks, unhurried boarding, and regular breaks make a day out comfortable. Ask for a vehicle with a wheelchair lift when you request the quote, if anyone in the group needs one.",
      },
      {
        title: "Visitors from out of town",
        body:
          "Tour operators and travel planners use city tour transportation for groups that fly in. The same vehicle can cover the airport, the hotel, and the sights over several days.",
      },
      {
        title: "Conference and convention add-ons",
        body:
          "An afternoon tour gives attendees a reason to stay an extra day. A mini bus seats 20 to 32 and can stop in streets where a full-size coach cannot wait.",
      },
    ],
    relatedFleetSlugs: ["mini-buses", "coach-buses", "sprinter-vans"],
    guideSlugs: [
      "los-angeles-california",
      "chicago-illinois",
      "philadelphia-pennsylvania",
      "wine-tour-bus-rental",
      "senior-group-bus-trips",
      "christmas-light-tour-bus",
    ],
  },
  {
    slug: "long-distance-charter",
    name: "Long-Distance Charter",
    note: "Interstate and cross-country",
    seoTitle: "Long-Distance & Interstate Charter Bus Service",
    short:
      "Interstate and cross-country trips with rested drivers, planned stops, and a coach built for the miles.",
    image: {
      src: "/services/coach-passengers-sunset.webp",
      alt: "Passengers riding a coach at sunset",
    },
    scene: scenery.tetonHighway,
    intro: [
      "Long trips are where a real coach earns its keep: reclining seats, an on-board restroom, luggage space for everyone, and a driver whose hours are managed so the trip never depends on one person pushing through.",
      "We plan multi-day itineraries end to end — fuel and rest stops, driver lodging, overnight parking — so a 900-mile trip runs as smoothly as a crosstown shuttle.",
    ],
    whatWeHandle: [
      "Interstate and cross-country charters",
      "Multi-day tours with overnight stays",
      "Relief drivers and rest compliance on long hauls",
      "Route planning with fuel and meal stops",
    ],
    trips: [
      {
        title: "Interstate bus transportation",
        body:
          "A long-distance charter bus crosses state lines without a change of vehicle. Bags stay in the same bay from the first pickup to the last stop.",
      },
      {
        title: "University and alumni travel",
        body:
          "College transportation covers academic trips, conferences, and away games. Students can work on the way, because full-size coaches have Wi-Fi and power outlets.",
      },
      {
        title: "Military and government groups",
        body:
          "Units, agencies, and their families need group transportation with clear paperwork and fixed times. Send the itinerary and any base access rules with the request, so the driver has them in advance.",
      },
      {
        title: "Multi-city tours",
        body:
          "One coach and one plan can link several cities over a week or more. We work out drive days, rest stops, and driver changes before you book the hotels.",
      },
    ],
    relatedFleetSlugs: ["motor-coaches", "coach-buses", "sprinter-vans"],
    guideSlugs: [
      "how-to-rent-a-charter-bus",
      "what-a-charter-bus-quote-should-include",
      "how-long-can-a-bus-driver-drive",
      "casino-bus-trips",
      "ski-trip-bus-rental",
      "mount-rushmore-south-dakota",
    ],
  },
  {
    slug: "school-trips",
    name: "School Trips",
    note: "Field trips and campus visits",
    seoTitle: "School Bus Rental for Field Trips & Student Travel",
    short:
      "Field trips, campus visits, and activity travel with safety-first drivers and clear pricing.",
    image: {
      src: "/services/school-bus-row.webp",
      alt: "Row of yellow school buses parked beside trees",
    },
    scene: scenery.mountRushmore,
    intro: [
      "Schools need transportation that's safe, punctual, and easy to book with an approval chain in mind. Our drivers are vetted and experienced with student groups, and our quotes are itemized for administrators.",
      "From single-day field trips to overnight academic travel, we plan routes, rest stops, and chaperone seating with the school's requirements up front.",
    ],
    whatWeHandle: [
      "Field trips and museum days",
      "College campus visits",
      "Band, choir, and club travel",
      "Graduation and event transport",
    ],
    trips: [
      {
        title: "School field trip transportation",
        body:
          "A school bus rental suits a museum or a park within an hour of campus. It seats 28 to 60 students and has the lowest cost per seat of any vehicle we offer.",
      },
      {
        title: "Longer student trips",
        body:
          "For a state capital or an overnight visit, a charter bus with reclining seats and a restroom is easier on students and chaperones. We plan meal stops that can serve a full bus.",
      },
      {
        title: "College and campus visits",
        body:
          "Student transportation for campus tours often means three schools in two days. The bus waits during each tour, so the group leaves together and on time.",
      },
      {
        title: "Band, choir, and club travel",
        body:
          "Instruments, uniforms, and risers need space of their own. List the large cases with your headcount, and we will check that the luggage bays can hold them.",
      },
    ],
    relatedFleetSlugs: ["school-buses", "coach-buses", "mini-buses"],
    guideSlugs: [
      "planning-a-school-trip-by-charter-bus",
      "field-trip-bus-cost",
      "school-bus-rental-guide",
      "prom-party-bus-and-limo-guide",
      "gettysburg-pennsylvania",
      "charter-bus-sizes-seating-capacity-guide",
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
