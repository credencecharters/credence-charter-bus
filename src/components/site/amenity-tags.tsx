import {
  Armchair,
  BedDouble,
  Bus,
  Caravan,
  Check,
  Container,
  CookingPot,
  DoorOpen,
  Guitar,
  Handshake,
  Lamp,
  Luggage,
  Mic,
  Monitor,
  Music,
  PanelsTopLeft,
  Plug,
  Refrigerator,
  ShieldCheck,
  ShowerHead,
  Thermometer,
  Toilet,
  UserRoundCheck,
  WashingMachine,
  Wifi,
  Wind,
  Wine,
  type LucideIcon,
} from "lucide-react"

/** The first match wins, so narrow words come before general ones. */
const icons: [RegExp, LucideIcon][] = [
  [/wi-fi/i, Wifi],
  [/shower/i, ShowerHead],
  [/washer/i, WashingMachine],
  [/towing/i, Container],
  [/restroom|bathroom/i, Toilet],
  [/bunk|bed|stateroom/i, BedDouble],
  [/partition/i, PanelsTopLeft],
  [/kitchen|galley/i, CookingPot],
  [/refrigerator/i, Refrigerator],
  [/bar\b/i, Wine],
  [/PA system/i, Mic],
  [/monitor|entertainment/i, Monitor],
  [/instrument/i, Guitar],
  [/sound|dance|backline/i, Music],
  [/outlet|generator/i, Plug],
  [/luggage|storage|cargo|merchandise/i, Luggage],
  [/climate/i, Thermometer],
  [/hatch|ventilation/i, Wind],
  [/safety|tie-down/i, ShieldCheck],
  [/light/i, Lamp],
  [/door/i, DoorOpen],
  [/slide-out/i, Caravan],
  [/greet/i, Handshake],
  [/chauffeur|driver/i, UserRoundCheck],
  [/seat|lounge|leather/i, Armchair],
  [/cabin/i, Bus],
]

function AmenityTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const Icon = icons.find(([words]) => words.test(tag))?.[1] ?? Check
        return (
          <li
            key={tag}
            className="flex items-center gap-2 rounded-md bg-secondary px-3 py-1.5 text-sm font-medium text-primary"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {tag}
          </li>
        )
      })}
    </ul>
  )
}

export { AmenityTags }
