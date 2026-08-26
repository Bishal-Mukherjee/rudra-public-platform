import estuariesImage from "@/assets/Estuaries.jpg"
import mangrovesImage from "@/assets/mangrooves.jpg"
import riverImage from "@/assets/River.jpg"
import {
  getDistrictSightings,
  getMonthlySightings,
  type DistrictSighting,
  type MonthlySightings,
} from "@/lib/sightings-data"

export type SpeciesCategory = "Mammal" | "Reptile"
export type ConservationStatus =
  | "Critically Endangered"
  | "Endangered"
  | "Vulnerable"
  | "Near Threatened"
  | "Least Concern"

export interface FeaturedSpecies {
  key: string
  name: string
  scientific: string
  category: SpeciesCategory
  status: ConservationStatus
  stripe: [string, string]
  tags: string[]
  image: string
  blurb: string
}

export const CATEGORY_STYLES: Record<
  SpeciesCategory,
  { bg: string; text: string; border: string }
> = {
  Mammal: {
    bg: "bg-[#faf5ff]",
    text: "text-[#7e22ce]",
    border: "border-[#e9d5ff]",
  },
  Reptile: {
    bg: "bg-[#ecfdf5]",
    text: "text-[#047857]",
    border: "border-[#a7f3d0]",
  },
}

export const STATUS_STYLES: Record<
  ConservationStatus,
  { bg: string; text: string; border: string }
> = {
  "Critically Endangered": {
    bg: "bg-[#fef2f2]",
    text: "text-[#b91c1c]",
    border: "border-[#fecaca]",
  },
  Endangered: {
    bg: "bg-[#fff7ed]",
    text: "text-[#c2410c]",
    border: "border-[#fed7aa]",
  },
  Vulnerable: {
    bg: "bg-[#fefce8]",
    text: "text-[#a16207]",
    border: "border-[#fef08a]",
  },
  "Near Threatened": {
    bg: "bg-[#eff6ff]",
    text: "text-[#1d4ed8]",
    border: "border-[#bfdbfe]",
  },
  "Least Concern": {
    bg: "bg-[#f0fdf4]",
    text: "text-[#15803d]",
    border: "border-[#bbf7d0]",
  },
}

export const FEATURED_SPECIES: FeaturedSpecies[] = [
  {
    key: "ganges-dolphin",
    name: "Ganges River Dolphin",
    scientific: "Platanista gangetica gangetica",
    category: "Mammal",
    status: "Endangered",
    stripe: ["#8fa89c", "#748f82"],
    tags: ["Rivers", "Estuaries", "Ganga", "Hooghly", "Bhagirathi"],
    image:
      "https://rudra-service.s3.ap-south-1.amazonaws.com/platform-assets/species/ganges-river-dolphin-adult.jpg",
    blurb:
      "India's National Aquatic Animal. Nearly blind, it hunts by echolocation in the muddy Ganga–Bhagirathi–Hooghly, surfacing at an angle to breathe.",
  },
  {
    key: "irrawaddy-dolphin",
    name: "Irrawaddy River Dolphin",
    scientific: "Orcaella brevirostris",
    category: "Mammal",
    status: "Endangered",
    stripe: ["#a8946a", "#8f7a52"],
    tags: ["Estuaries", "Sundarbans", "Brackish water", "Chilika Lake"],
    image:
      "https://rudra-service.s3.ap-south-1.amazonaws.com/platform-assets/species/irrawaddy-dolphin-adult.jpg",
    blurb:
      "A blunt-headed dolphin of brackish water, known for spitting to herd fish. In this region it uses the Sundarbans' tidal channels.",
  },
  {
    key: "otter",
    name: "Smooth-coated Otter",
    scientific: "Lutrogale perspicillata",
    category: "Mammal",
    status: "Vulnerable",
    stripe: ["#7ba0a8", "#648b93"],
    tags: ["Rivers", "Wetlands", "Sundarbans", "Mangroves"],
    image:
      "https://rudra-service.s3.ap-south-1.amazonaws.com/platform-assets/species/smooth-coated-otter-adult.jpg",
    blurb:
      "A social, cooperative hunter of rivers, mangroves, and wetlands. In the Sundarbans it is a top predator and a sign of wetland health.",
  },
  {
    key: "gharial",
    name: "Gharial",
    scientific: "Gavialis gangeticus",
    category: "Reptile",
    status: "Critically Endangered",
    stripe: ["#9a8f6e", "#7d7255"],
    tags: ["Rivers", "Migratory", "Hooghly", "Bhagirathi", "Mahananda"],
    image:
      "https://rudra-service.s3.ap-south-1.amazonaws.com/platform-assets/species/gharial-adult-male.jpg",
    blurb:
      "A fish-eating crocodilian with a needle-thin snout. Resident numbers here are rare; most records are long-range migrants moving down the Ganges.",
  },
  {
    key: "marsh-crocodile",
    name: "Marsh Crocodile",
    scientific: "Crocodylus palustris",
    category: "Reptile",
    status: "Vulnerable",
    stripe: ["#6f9a8a", "#587d6e"],
    tags: ["Rivers", "Wetlands", "Hooghly", "Bhagirathi"],
    image:
      "https://rudra-service.s3.ap-south-1.amazonaws.com/platform-assets/species/marsh-crocodile-adult.jpg",
    blurb:
      "The broad-snouted mugger of slow water, ponds, and riverbanks. Sightings along the Hooghly and Bhagirathi have been rising after decades of decline.",
  },
]

export const SPECIES_ORDER = FEATURED_SPECIES.map((sp) => sp.key)

export function getFeaturedSpecies(key: string): FeaturedSpecies | undefined {
  return FEATURED_SPECIES.find((sp) => sp.key === key)
}

export interface SpeciesDetail {
  overview: string
  quote: string
  idFeatures: string[]
  distribution: string
  supportiveHabitats: string[]
  attributes: {
    length: string
    weight: string
    diet: string
    lifespan: string
  }
  conservationEfforts: string[]
  presenceLabel: string
  presence: string
}

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

export const SPECIES_DETAIL: Record<string, SpeciesDetail> = {
  "ganges-dolphin": {
    overview:
      "India's National Aquatic Animal and one of the world's few freshwater dolphin species. Found in the Ganga, Brahmaputra, and their tributaries, it uses echolocation to navigate and hunt in murky waters. It favours deep pools near river confluences, where prey concentrates in slow eddies along the bank.",
    quote:
      "This endangered mammal is an important indicator of healthy river ecosystems and freshwater biodiversity.",
    idFeatures: [
      "Long, slender snout lined with numerous sharp teeth, especially prominent in adults.",
      "Small, underdeveloped eyes that can detect light but provide very limited vision.",
      "Greyish-brown body that becomes lighter on the underside.",
      "Low, triangular dorsal ridge instead of a prominent dorsal fin found in marine dolphins.",
      "Flexible neck and broad flippers, allowing easy movement in shallow, muddy river waters.",
      "Surfaces at an angle while breathing, often revealing only its snout and forehead before diving again.",
      "Rounded forehead (melon) and a streamlined body adapted for freshwater habitats.",
    ],
    distribution:
      "Endemic to the Indian subcontinent, occurring only in the Ganga-Brahmaputra-Meghna river basin, across states including West Bengal, Uttar Pradesh, Bihar, and Uttarakhand. West Bengal supports one of India's significant populations, with the Hooghly River notable as one of the few estuarine stretches where the species can still be observed despite heavy human activity.",
    supportiveHabitats: [
      "Found in the Ganga-Brahmaputra-Meghna and Karnaphuli-Sangu river systems of India, Bangladesh, and Nepal.",
      "In India, occurs in the Ganga River and major tributaries, including stretches in West Bengal.",
      "Prefers freshwater rivers with moderate to deep channels and slow-moving currents.",
      "Commonly found near river confluences, meanders, and deep pools, where fish are abundant.",
      "Thrives in muddy, sediment-rich waters, relying on echolocation rather than eyesight to navigate.",
      "Requires clean, free-flowing rivers with adequate water depth to survive and reproduce.",
    ],
    attributes: {
      length: "2-2.6 m",
      weight: "70-90 kg",
      lifespan: "28-35 yrs",
      diet: "Fish, prawns, shrimp",
    },
    conservationEfforts: [
      "Habitat monitoring across the Ganga, Bhagirathi, and Hooghly river systems by the Forest Department and partners.",
      "Awareness programmes among fishing communities, schools, and local residents to reduce accidental harm.",
      "Reducing fishing-related threats by minimising accidental net entanglement and promoting sustainable practices.",
      "Pollution control through river-cleaning initiatives and stricter regulation of industrial and domestic waste.",
      "Collaborative conservation between government departments, researchers, NGOs, and local communities.",
    ],
    presenceLabel: "Presence in West Bengal",
    presence:
      "West Bengal is one of the most important states for the conservation of the Ganges River Dolphin due to the Ganga-Bhagirathi-Hooghly river system. It is regularly observed in stretches of the Hooghly and Bhagirathi rivers. Conservation here focuses on reducing pollution, preventing accidental net entanglement, maintaining ecological river flows, and increasing public awareness.",
  },
  "irrawaddy-dolphin": {
    overview:
      "A euryhaline species of oceanic dolphin found in scattered riverine, estuarine, and coastal populations across South and Southeast Asia. Unlike true river dolphins, it is uniquely adapted to thrive across a wide range of salinities - saltwater, brackish water, and freshwater alike. It is known for its water-spitting behaviour used to herd prey, and for cooperative fishing relationships with local fishermen in some river systems.",
    quote:
      "This endangered mammal is an important indicator of healthy coastal, estuarine, and freshwater ecosystems.",
    idFeatures: [
      "Blunt, rounded forehead (melon) with no prominent beak.",
      "Movable lips give it a highly expressive face, with visible creases around a flexible neck.",
      "Slate-grey to slate-blue body that fades to a lighter colour on the underside.",
      "Small, blunt, triangular dorsal fin positioned about two-thirds of the way down the back.",
      "Long, broad, paddle-like pectoral flippers with curved leading edges and rounded tips.",
      "Surfaces quickly and discreetly, rarely raising its tail fluke out of the water.",
      "U-shaped blowhole positioned to the left of the body's midline, opening toward the front.",
    ],
    distribution:
      "Occurs in discontinuous subpopulations near sea coasts, estuaries, and river mouths from the Bay of Bengal into Southeast Asia. Freshwater riverine populations are restricted to three major systems: the Ayeyarwady (Myanmar), the Mahakam (Indonesia), and the Mekong (Cambodia). In India it is most heavily concentrated in the brackish lagoon of Chilika Lake, Odisha, and is regularly reported within the estuarine channels of the Sundarbans.",
    supportiveHabitats: [
      "Found in coastal marine zones, deltas, mangroves, brackish lagoons, and major freshwater river systems of South and Southeast Asia.",
      "In India, occurs primarily in Chilika Lake (Odisha) and the tidal, estuarine waters of the Sundarbans.",
      "Prefers muddy, sediment-rich, and brackish waters at river mouths with high nutrient and prey concentration.",
      "Commonly found in deep river pools and sheltered nearshore coastal habitats, rarely venturing into open ocean.",
      "Thrives in turbid environments, relying on a rich vocal repertoire of clicks and creaks for echolocation.",
      "Requires free-flowing aquatic channels with sufficient depth and natural seasonal flows, uninterrupted by heavy damming.",
    ],
    attributes: {
      length: "1.46-2.75 m",
      weight: "90-200 kg",
      lifespan: "25-30 yrs",
      diet: "Fish, fish eggs, crustaceans, cephalopods",
    },
    conservationEfforts: [
      "Population monitoring through range-wide surveys under frameworks like Project Dolphin.",
      "Awareness campaigns with coastal fishing communities and boat operators to encourage ecotourism and reduce boat strikes.",
      "Reducing accidental drowning in gill nets and curbing illegal methods like electrofishing.",
      "Pollution control targeting industrial waste, plastics, and agricultural runoff that degrade water quality.",
      "Collaborative protected fishery management zones involving government, NGOs, and local communities.",
    ],
    presenceLabel: "Presence in India",
    presence:
      "India is a vital stronghold for the global conservation of the Irrawaddy Dolphin thanks to the unique habitats of Chilika Lake and the Sundarbans. Conservation management focuses on managing human encroachment, eliminating destructive fishing equipment, restoring natural water channels, and expanding community-led protection.",
  },
  otter: {
    overview:
      "A medium-sized, semi-aquatic mammal and one of the most widely distributed otter species in Asia. Found in rivers, lakes, marshes, and coastal wetlands, it is a highly social carnivore that relies on cooperative hunting to catch fish and other aquatic prey, favouring large water bodies and mangrove forests that provide ample food and refuge.",
    quote:
      "This vulnerable mammal is an important indicator of the health and sustainability of wetland ecosystems.",
    idFeatures: [
      "Sleek, muscular body with a smooth, short coat ranging from brown to grey.",
      "Distinctive pale grey underside and white markings around the eyes.",
      "Flattened head and a long, thick tail that acts like an oar, making up about 60% of body length.",
      "Webbed feet and sensitive whiskers adapted for sensing and catching prey underwater.",
      "Males are generally larger than females, with thicker necks and broader heads.",
      "Water-resistant outer fur layer that traps air to keep the animal warm.",
    ],
    distribution:
      "Distributed throughout South and Southeast Asia, from Indonesia and southern China to Pakistan and India, with an isolated population in Iraq. In India it is found continuously from the Himalayan foothills southward through major rivers, plains, and coastal areas. West Bengal supports important habitats, particularly in its rivers, floodplains, and deltaic mangroves.",
    supportiveHabitats: [
      "Found in freshwater rivers, lakes, marshes, and coastal wetlands.",
      "Thrives in mangrove forests and estuarine marshy tracts where tidal waters offer abundant prey.",
      "Prefers areas with large water bodies that provide plenty of food and refuge.",
      "Frequently utilises high-gradient streams with rocky bottoms and sandy floodplains.",
      "Requires clean water ecosystems with healthy fish populations to survive.",
    ],
    attributes: {
      length: "1.2-1.3 m",
      weight: "7-11 kg",
      lifespan: "4-10 yrs",
      diet: "Fish, shrimp, crabs, frogs, snakes",
    },
    conservationEfforts: [
      "Regular surveys, such as the Otter Status Report of Sundarban Tiger Reserve, to estimate population distribution.",
      "Legal protection under Schedule-I of the Indian Wildlife (Protection) Act, 1972.",
      "Reducing human-wildlife conflict by understanding shared resource use and cutting accidental net capture.",
      "Pollution control addressing water pollution and the buildup of toxic heavy metals.",
    ],
    presenceLabel: "Presence in West Bengal",
    presence:
      "West Bengal's diverse rivers, floodplains, and deltaic mangroves serve as a crucial stronghold for the Smooth-coated Otter in India. The Sundarbans - a Ramsar Site and World Heritage Site - provides an ideal habitat with its tidal influx and abundance of prey. Camera-trap population estimates in the Sundarban Tiger Reserve highlight the species' role as a top predator and key bioindicator of wetland health.",
  },
  gharial: {
    overview:
      "One of the longest and most unique freshwater crocodilians in the world. Found primarily in the deep, fast-flowing perennial rivers of the northern Indian subcontinent, it is a specialised fish-eating species - highly aquatic and poorly adapted for locomotion on land, emerging mainly to bask in the sun and build nests on sandy banks.",
    quote:
      "This critically endangered crocodilian is an important indicator of healthy river ecosystems and clean freshwater biodiversity.",
    idFeatures: [
      "Exceptionally long, narrow, slender snout specialised for catching fish underwater with minimal resistance.",
      'Prominent, bulbous nasal growth called a "ghara" in mature adult males, resembling an earthenware pot.',
      "Approximately 106-110 razor-sharp, interlocking teeth lining its jaws.",
      "Olive-coloured or dark greyish body that turns almost black with age, with a yellowish-white underside.",
      "Extensively webbed feet and well-developed keels on its limbs, suited to strong swimming in river currents.",
      "Weak leg muscles that prevent it lifting its body off the ground - it slides on its belly when moving on land.",
      "Eyes with a reflective layer (tapetum lucidum) and a protective nictitating membrane for underwater vision.",
    ],
    distribution:
      "Endemic to the northern part of the Indian subcontinent. Historically widespread across the Indus, Ganges, Brahmaputra, and Mahanadi basins, its wild population is now severely fragmented, with its primary stronghold in the National Chambal Sanctuary. West Bengal occasionally witnesses long-range transboundary migrations, with individuals released in Nepal and northern India documented travelling over 1,000 km down the Ganges into the state's waterways.",
    supportiveHabitats: [
      "Found in major river systems of the northern Indian subcontinent, including the Ganges and its deep tributaries.",
      "Prefers clear, perennial freshwater rivers with fast-flowing currents and high volume.",
      "Congregates near river bends, deep pools, and multi-stream braided channels where fish are abundant.",
      "Relies on undisturbed, high and steep sandbanks or mid-river sandbars for nesting and seasonal basking.",
      "Thrives in clean, free-flowing rivers with stable water discharge, avoiding heavily dammed waterways.",
    ],
    attributes: {
      length: "3-6 m (males); 2.6-4.5 m (females)",
      weight: "150-180 kg",
      lifespan: "30-50 yrs",
      diet: "Almost exclusively fish",
    },
    conservationEfforts: [
      "Protecting critical sanctuaries such as Chambal and Katerniaghat, and monitoring nesting riverbanks from illegal sand mining.",
      "Head-starting and reintroduction: collecting wild eggs for artificial incubation and releasing juveniles via centers like the Kukrail Rehabilitation Centre.",
      "Mitigating accidental drowning through community training on sustainable fishing and gill net entanglement.",
      'Involving riparian communities and "Ganga Mitras" to report sightings and secure basking habitats.',
    ],
    presenceLabel: "Presence in West Bengal",
    presence:
      "West Bengal acts as a critical downriver zone for the long-distance dispersal of the Gharial. Though resident populations are extremely rare, the Hooghly, Bhagirathi, and Mahananda river systems serve as vital interconnected paths for migratory individuals. Conservation efforts involve rescue protocols for wandering gharials caught in fishing nets, alongside public awareness among fishing communities.",
  },
  "marsh-crocodile": {
    overview:
      "Also known as the Mugger Crocodile, a broad-snouted freshwater crocodilian native to the Indian subcontinent. Found in marshes, lakes, rivers, and artificial reservoirs, it is a highly adaptable apex predator and keystone species - known for walking considerable distances on land in search of water bodies, and for digging deep burrows to escape extreme temperatures.",
    quote:
      "This vulnerable reptile is an important indicator of healthy freshwater ecosystems and wetland biodiversity.",
    idFeatures: [
      "Broadest snout among all living members of the genus Crocodylus.",
      "Dark olive, grey, or brown body as adults; juveniles are pale olive with distinct black spots or crossbands.",
      "Rough head lacking prominent ridges, with large, distinct neck scutes well-separated from the back.",
      "Keeled scales with serrated fringes on the outer limb edges, and extensively webbed outer toes for swimming.",
      "Habitually floats at the surface with only its eyes, ears, and nose protruding above the waterline.",
      "Long, heavily muscled tail adapted for strong swimming and terrestrial mobility.",
    ],
    distribution:
      "Native to southern Asia, with a range spanning India, Sri Lanka, Pakistan, Nepal, and southeastern Iran - widely distributed across at least 16 Indian states. West Bengal is a critical and historically significant part of the range; while numbers dropped drastically in recent decades, the Hooghly and Bhagirathi channels are recording a resurgence of sightings as individuals move downstream.",
    supportiveHabitats: [
      "Found across major river basins, marshes, swamps, and natural lakes of the Indian subcontinent.",
      "Thrives equally well in man-made aquatic systems, including irrigation canals, village ponds, and reservoirs.",
      "Prefers slow-moving, shallower freshwater bodies rather than rapid, deep-flowing currents.",
      "Relies on sandy or muddy banks near the water's edge to dig nesting holes and bask in the sun.",
      "Has a moderate tolerance for salinity, occasionally inhabiting coastal saltwater lagoons and estuaries.",
      "Digs and occupies deep shoreline burrows when temperatures drop below 5°C or exceed 38°C.",
    ],
    attributes: {
      length: "2-2.5 m (females); 3-3.5 m (males)",
      weight: "200-450 kg (large males)",
      lifespan: "28-31 yrs",
      diet: "Opportunistic carnivore",
    },
    conservationEfforts: [
      "Maintaining and protecting river sanctuaries, wetlands, and natural nesting banks from illegal sand mining.",
      "Specialised forest department rescue teams to safely capture and relocate stray crocodiles from settlements.",
      "Working with local fishing communities to prevent accidental drowning and net entanglement.",
      "River-cleaning campaigns and management of industrial waste runoff to maintain water quality.",
      "Collaborative crocodile banks and breeding centers to manage captive populations and genetic diversity.",
    ],
    presenceLabel: "Presence in West Bengal",
    presence:
      "West Bengal remains an area of growing ecological focus for the Marsh Crocodile, due to historical distribution and recent migratory patterns through the Ganga-Bhagirathi-Hooghly river systems. Wild sightings dropped significantly before a steady rise in stray records over recent years, with adults regularly observed and safely rescued in areas like Kalna and Katwa.",
  },
}

export interface SpeciesDetailWithSightings extends SpeciesDetail {
  districts: DistrictSighting[]
  monthVals: MonthlySightings
}

/**
 * Merges a species' static profile copy with its live sightings data
 * (district and monthly breakdowns), sourced from `sightings-data.ts`.
 */
export function getSpeciesDetail(
  key: string
): SpeciesDetailWithSightings | undefined {
  const detail = SPECIES_DETAIL[key]
  if (!detail) return undefined
  return {
    ...detail,
    districts: getDistrictSightings(key),
    monthVals: getMonthlySightings(key),
  }
}

function speciesCountForTags(tags: string[]) {
  return FEATURED_SPECIES.filter((sp) =>
    sp.tags.some((tag) => tags.includes(tag))
  ).length
}

export interface Habitat {
  name: string
  slug: string
  matchTags: string[]
  count: number
  stripe: [string, string]
  image: string
  summary: string
}

export const HABITATS: Habitat[] = [
  {
    name: "Rivers",
    slug: "rivers",
    matchTags: ["Rivers"],
    count: speciesCountForTags(["Rivers"]),
    stripe: ["#7ba0a8", "#648b93"],
    image: riverImage,
    summary:
      "The Ganga, Bhagirathi, Hooghly, and Mahananda — deep pools, confluences, and sandbars that concentrate fish.",
  },
  {
    name: "Estuaries",
    slug: "estuaries",
    matchTags: ["Estuaries"],
    count: speciesCountForTags(["Estuaries"]),
    stripe: ["#8fa89c", "#748f82"],
    image: estuariesImage,
    summary:
      "Where the Hooghly meets the Bay of Bengal. Brackish, tidal water used by both Ganges and Irrawaddy dolphins.",
  },
  {
    name: "Mangroves & Wetlands",
    slug: "mangroves-wetlands",
    matchTags: ["Wetlands", "Mangroves", "Sundarbans"],
    count: speciesCountForTags(["Wetlands", "Mangroves", "Sundarbans"]),
    stripe: ["#6f9a8a", "#587d6e"],
    image: mangrovesImage,
    summary:
      "The Sundarbans and inland marshes — tidal creeks, muddy banks, and a year-round supply of prey.",
  },
]

export function speciesInHabitat(habitat: Habitat): FeaturedSpecies[] {
  return FEATURED_SPECIES.filter((sp) =>
    sp.tags.some((tag) => habitat.matchTags.includes(tag))
  )
}

export const ABOUT_THE_RECORD: { title: string; desc: string }[] = [
  {
    title: "Reviewed before it counts",
    desc: "A trained reviewer checks the species and evidence. Only validated sightings enter the public totals.",
  },
  {
    title: "Districts, never coordinates",
    desc: "Precise locations are discarded. Maps and figures are shown at district level so dens, pools, and basking sites stay unmapped.",
  },
  {
    title: "Counts that cannot identify",
    desc: "Very small numbers are withheld rather than shown as identifying figures. This site records live sightings only — not strandings or mortality.",
  },
]

export const NETWORK_STATS: { value: string; label: string }[] = [
  { value: "100+", label: "Active volunteers" },
  { value: "1", label: "Year running" },
  { value: "23", label: "Districts covered" },
]

export const LIVE_TOTALS: { value: string; label: string }[] = [
  { value: "668", label: "Validated sightings" },
  { value: "1,174", label: "Individuals observed" },
  { value: "23", label: "Districts" },
  { value: "5", label: "Species tracked" },
]
