/**
 * Guide content — cruise lines, destinations, and experiences.
 *
 * Honest general knowledge only (DESIGN-DIRECTION-CORRECTED-2026-12-19.md):
 * personalities, who each line suits, representative ships and regions,
 * best times and planning cues. NEVER prices, never fares, never live
 * availability — every card and guide ends at the conversation form,
 * where Sam confirms real pricing in writing.
 */

export interface GuideSection {
  heading: string;
  body: string;
}

export interface CruiseLineGuide {
  slug: string;
  name: string;
  /** Short name for the "Request … pricing" action. */
  shortName: string;
  /** One-line positioning on the browse card. */
  cardLine: string;
  /** The teal Best For tag. */
  bestFor: string;
  intro: string;
  sections: GuideSection[];
  imageLabel: string;
  /** Pre-fill for the conversation form. */
  topic: string;
}

export interface DestinationGuide {
  slug: string;
  name: string;
  cardLine: string;
  /** Honest planning cues for the card — never prices. */
  bestMonths: string;
  typicalTrips: string;
  sailsFrom: string;
  intro: string;
  sections: GuideSection[];
  imageLabel: string;
  topic: string;
}

export interface ExperienceGuide {
  slug: string;
  name: string;
  cardLine: string;
  bestFor: string;
  intro: string;
  sections: GuideSection[];
  imageLabel: string;
  topic: string;
}

export const CRUISE_LINES: readonly CruiseLineGuide[] = [
  {
    slug: "carnival",
    name: "Carnival Cruise Line",
    shortName: "Carnival",
    cardLine: "The fun ships — lively, casual, and built for a good time with your favorite people.",
    bestFor: "First-timers, groups & celebrations",
    intro:
      "Carnival is the line Houston knows best, and the one Sam's own hosted party cruise sails. The personality is upbeat and unpretentious: big deck parties, comedy clubs, casual dining, and a crowd that came to have fun rather than to dress up.",
    sections: [
      {
        heading: "Who it's for",
        body: "First-time cruisers who want an easy first trip, groups celebrating something, and anyone who wants the social, high-energy version of cruising. If your group chat is already loud, Carnival matches it.",
      },
      {
        heading: "Ships and where they go",
        body: "Ships like Carnival Horizon, Carnival Jubilee, and Carnival Mardi Gras sail the Caribbean, the Bahamas, and Mexico from Galveston, Florida ports, and New Orleans, with Alaska and longer sailings in season. Galveston departures make it the natural first call for Texas travelers.",
      },
    ],
    imageLabel: "A Carnival ship's lively top deck in the sun",
    topic: "A Carnival cruise",
  },
  {
    slug: "royal-caribbean",
    name: "Royal Caribbean",
    shortName: "Royal Caribbean",
    cardLine: "The biggest ships at sea — floating resorts with something happening on every deck.",
    bestFor: "Families & multi-generation trips",
    intro:
      "Royal Caribbean builds the largest cruise ships in the world and fills them: surf simulators, zip lines, ice rinks, water parks, Broadway-style shows. The personality is wow-first and activity-packed — the ship itself is half the destination.",
    sections: [
      {
        heading: "Who it's for",
        body: "Families traveling across generations, groups with mixed ages and energy levels, and travelers who want the ship to entertain them as much as the ports do. Grandparents to grandkids all find their deck.",
      },
      {
        heading: "Ships and where they go",
        body: "Icon of the Seas and Wonder of the Seas headline the fleet, sailing the Caribbean and Bahamas — most calling at Perfect Day at CocoCay, Royal's private island — with Alaska, Europe, and Galveston sailings in season.",
      },
    ],
    imageLabel: "A very large Royal Caribbean ship at sea",
    topic: "A Royal Caribbean cruise",
  },
  {
    slug: "norwegian",
    name: "Norwegian Cruise Line",
    shortName: "Norwegian",
    cardLine: "Freestyle cruising — no fixed dining times, no formal nights, your schedule is yours.",
    bestFor: "Flexible schedules & couples",
    intro:
      "Norwegian built its name on freestyle cruising: eat when you want, dress how you like, and skip the set-seating dinner theater of traditional cruising. The personality is relaxed, modern, and entertainment-heavy, with strong solo-traveler options.",
    sections: [
      {
        heading: "Who it's for",
        body: "Couples and friend groups who bristle at schedules, travelers who eat late and improvise, and solo cruisers — Norwegian's studio cabins and solo lounge are among the best at sea.",
      },
      {
        heading: "Ships and where they go",
        body: "The Prima-class ships lead a fleet sailing the Caribbean, Alaska, Europe, and Hawaii — including the year-round inter-island Hawaii sailing from Honolulu — plus Mexican Riviera runs from the West Coast.",
      },
    ],
    imageLabel: "A Norwegian ship's open deck at dusk",
    topic: "A Norwegian cruise",
  },
  {
    slug: "celebrity",
    name: "Celebrity Cruises",
    shortName: "Celebrity",
    cardLine: "Modern premium — design-led ships, serious food, and a calmer, polished pace.",
    bestFor: "Couples & food lovers",
    intro:
      "Celebrity is Royal Caribbean Group's premium line, and it shows in the details: striking modern design, some of the best dining at sea, and an atmosphere that feels more boutique hotel than theme park. Grown-up without being stuffy.",
    sections: [
      {
        heading: "Who it's for",
        body: "Couples marking something special, food-and-wine travelers, and cruisers who have done the big-party ships and want the refined version. Honeymoons and anniversaries live here happily.",
      },
      {
        heading: "Ships and where they go",
        body: "The Edge-class ships — Edge, Apex, Beyond, and Ascent — are the flagships, sailing the Caribbean, the Mediterranean, Northern Europe, and Alaska, with Galápagos expeditions on a dedicated small ship.",
      },
    ],
    imageLabel: "A Celebrity Edge-class ship's modern profile",
    topic: "A Celebrity cruise",
  },
  {
    slug: "princess",
    name: "Princess Cruises",
    shortName: "Princess",
    cardLine: "Classic premium cruising — and the line that does Alaska better than anyone.",
    bestFor: "Alaska & longer voyages",
    intro:
      "Princess is the traditional premium line done right: elegant ships, strong service, and enrichment programs with real substance. Its Alaska program — ships paired with rail and lodge cruisetours — is the benchmark every other line is measured against.",
    sections: [
      {
        heading: "Who it's for",
        body: "Travelers planning the big Alaska trip, couples who like a classic cruise rhythm, and anyone taking a longer voyage — world cruise segments, the Panama Canal, and grand voyages are Princess home turf.",
      },
      {
        heading: "Ships and where they go",
        body: "Royal-class and the new Sphere-class ships sail Alaska, the Caribbean, Europe, Asia, and the Panama Canal. The MedallionClass wearable makes the big-ship logistics feel personal.",
      },
    ],
    imageLabel: "A Princess ship before an Alaska glacier",
    topic: "A Princess cruise",
  },
  {
    slug: "msc",
    name: "MSC Cruises",
    shortName: "MSC",
    cardLine: "European flair and striking ships — the international flavor of cruising.",
    bestFor: "An international feel & families",
    intro:
      "MSC is the world's fast-growing family-owned line, with a distinctly European personality: late dinners, multilingual buzz, glamorous Swarovski-studded staircases, and ships that feel more Milan than Miami. Its U.S. presence keeps growing, Galveston included.",
    sections: [
      {
        heading: "Who it's for",
        body: "Travelers who like an international crowd and a touch of glamour, families drawn to the kids-sail offers MSC is known for, and anyone curious about the Mediterranean way of cruising.",
      },
      {
        heading: "Ships and where they go",
        body: "The World-class and Seaside-class ships sail the Caribbean — most calling at Ocean Cay, MSC's private marine reserve in the Bahamas — the Mediterranean year-round, and Northern Europe, with Galveston sailings added for Texas.",
      },
    ],
    imageLabel: "An MSC ship's glamorous atrium staircase",
    topic: "An MSC cruise",
  },
  {
    slug: "disney",
    name: "Disney Cruise Line",
    shortName: "Disney",
    cardLine: "Storytelling at sea — the family cruise standard, run with Disney precision.",
    bestFor: "Families with kids & Disney fans",
    intro:
      "Disney does at sea what it does in the parks: immaculate ships, rotational dining where your servers travel with you, Broadway-caliber shows, and characters woven through the day. It is a premium-priced family product, and families swear it is worth it.",
    sections: [
      {
        heading: "Who it's for",
        body: "Families with children from toddlers to teens, grandparents treating the whole crew, and Disney fans of any age. Adults are not an afterthought — quiet pools, an adult dining venue, and adult-only districts are built in.",
      },
      {
        heading: "Ships and where they go",
        body: "Disney Wish, Treasure, and the classic Magic and Wonder sail the Bahamas and Caribbean — calling at Castaway Cay and Lookout Cay at Lighthouse Point — plus Alaska and Europe in season, and Galveston sailings in the winter season.",
      },
    ],
    imageLabel: "A Disney ship's classic profile at a Bahamian pier",
    topic: "A Disney cruise",
  },
  {
    slug: "virgin-voyages",
    name: "Virgin Voyages",
    shortName: "Virgin Voyages",
    cardLine: "Adults only, always — no kids, no buffets, no main dining room. A cruise, rethought.",
    bestFor: "Adults-only trips & friend groups",
    intro:
      "Virgin Voyages is the cruise line for people who thought cruising wasn't for them: strictly adults-only, more than twenty eateries instead of a buffet or main dining room, tattoo studio and vinyl shop on board, and a rock-and-roll energy that runs late.",
    sections: [
      {
        heading: "Who it's for",
        body: "Couples, friend groups, and celebration trips where the whole party is grown. If the words 'kids club' make you tired, this is your line.",
      },
      {
        heading: "Ships and where they go",
        body: "Scarlet Lady, Valiant Lady, Resilient Lady, and Brilliant Lady sail the Caribbean from Miami and San Juan — most calling at the Beach Club at Bimini — plus Mediterranean and Greek Isles summers and repositioning voyages.",
      },
    ],
    imageLabel: "A Virgin Voyages ship's red profile at night",
    topic: "A Virgin Voyages cruise",
  },
  {
    slug: "classic-and-river",
    name: "Holland America, Cunard, Viking & River Cruises",
    shortName: "classic and river",
    cardLine: "The classic end of cruising — ocean liners, refined traditional ships, and Europe's rivers.",
    bestFor: "Traditionalists & longer voyages",
    intro:
      "Some travelers want the cruise the way it used to be — and the way it still is on these lines. Holland America brings refined, music-filled traditional cruising; Cunard keeps the ocean-liner tradition alive on its Queens; Viking sails adults-only ocean ships and the great river fleets of Europe.",
    sections: [
      {
        heading: "Who it's for",
        body: "Travelers who dress for dinner and like it, readers and learners who want talks and libraries over waterslides, and anyone planning a longer voyage — a transatlantic crossing, a grand voyage, or a week drifting the Danube.",
      },
      {
        heading: "Ships and where they go",
        body: "Holland America is a leader in Alaska and Canada & New England. Cunard's Queen Mary 2 runs scheduled transatlantic crossings between Southampton and New York. Viking's ocean ships sail worldwide, and its Longships cover the Rhine, Danube, Seine, and more, with Mississippi river sailings at home.",
      },
    ],
    imageLabel: "A classic ocean liner crossing open water",
    topic: "A Holland America, Cunard, Viking, or river cruise",
  },
];

export const DESTINATIONS: readonly DestinationGuide[] = [
  {
    slug: "caribbean-bahamas",
    name: "Caribbean & Bahamas",
    cardLine: "Warm water, close to home — the classic first cruise and the easiest yes.",
    bestMonths: "December to April for the driest weather; sailings run year-round",
    typicalTrips: "3 to 5 nights for the Bahamas; 7 nights for most Caribbean loops",
    sailsFrom: "Galveston, Miami, Fort Lauderdale, Port Canaveral, Tampa, New Orleans, San Juan",
    intro:
      "The Caribbean and the Bahamas are cruising's home waters: short flights or a drive to the port, a new island most days, and water the color in the brochures is actually the color in person. Western loops call at Cozumel and Jamaica; Eastern loops run to St. Thomas and San Juan; Bahamas runs are the long-weekend version.",
    sections: [
      {
        heading: "What to expect",
        body: "Beach days, snorkeling, and port towns built for visitors. Most lines weave in a private-island day — a controlled, easy beach day that first-timers especially love. Hurricane season runs summer into fall; ships reroute around storms, and Sam will talk honestly about the trade-off between low-season value and weather risk.",
      },
      {
        heading: "Lines serving it",
        body: "Every major line sails here — Carnival, Royal Caribbean, Norwegian, Celebrity, Princess, MSC, Disney, and Virgin Voyages — many of them from Galveston, so Texas travelers can often skip the flight entirely.",
      },
    ],
    imageLabel: "Turquoise Caribbean water and a white-sand beach",
    topic: "A Caribbean or Bahamas cruise",
  },
  {
    slug: "alaska",
    name: "Alaska",
    cardLine: "Glaciers, whales, and the great American frontier — cruising's great scenic voyage.",
    bestMonths: "May through September; June and July bring the longest days",
    typicalTrips: "7 nights at sea; 10 to 14 nights with a land cruisetour",
    sailsFrom: "Seattle, Vancouver, and the Alaska ports of Seward and Whittier",
    intro:
      "Alaska is the cruise people dream about for years: glaciers calving into the sea, humpback whales feeding beside the ship, eagles over the Inside Passage, and frontier towns like Juneau, Ketchikan, and Skagway. It is a scenery cruise — the window is the entertainment.",
    sections: [
      {
        heading: "What to expect",
        body: "Layers, binoculars, and early mornings on deck. Glacier viewing days are the centerpiece, and shore excursions — whale watching, salmon fishing, the White Pass railway — are worth planning early because the best ones fill. A cruisetour adds Denali and the interior by rail and lodge.",
      },
      {
        heading: "Lines serving it",
        body: "Princess and Holland America are the Alaska specialists with the deepest programs; Royal Caribbean, Celebrity, Norwegian, Carnival, and Disney all sail the season too. Sam matches the line to whether your heart is set on glaciers, family features, or the land tour.",
      },
    ],
    imageLabel: "A glacier meeting the sea in Alaska",
    topic: "An Alaska cruise",
  },
  {
    slug: "europe-mediterranean",
    name: "Europe & Mediterranean",
    cardLine: "A new country every morning — the floating-hotel way to see the old world.",
    bestMonths: "April through October; May, June, and September balance weather and crowds",
    typicalTrips: "7 to 12 nights; longer for grand voyages",
    sailsFrom: "Barcelona, Rome (Civitavecchia), Athens (Piraeus), Venice-area ports, Southampton, Copenhagen",
    intro:
      "A Mediterranean cruise unpacks once and wakes up in Spain, Italy, France, Greece, or Croatia. Northern Europe adds the Norwegian fjords, the Baltic capitals, and British Isles loops. For Americans it turns a complicated multi-city trip into one booking and one bed.",
    sections: [
      {
        heading: "What to expect",
        body: "Port-intensive days — this is sightseeing cruising, with early starts and full days ashore. Summer brings heat and crowds to the famous ports; the shoulder months are the connoisseur's pick. River cruises on the Rhine and Danube are the slower, smaller alternative, covered in our classic and river guide.",
      },
      {
        heading: "Lines serving it",
        body: "Celebrity, Princess, Norwegian, Royal Caribbean, MSC, Holland America, and Viking all base ships in Europe each season, and Cunard covers Northern Europe from Southampton. Sam pairs the itinerary with the right home port for your flights.",
      },
    ],
    imageLabel: "A Mediterranean port town seen from the water",
    topic: "A Europe or Mediterranean cruise",
  },
  {
    slug: "hawaii-pacific",
    name: "Hawaii & Pacific",
    cardLine: "Island-hop Hawaii without the inter-island flights — or go farther, into the South Pacific.",
    bestMonths: "Year-round; April to June and September to November are the sweet spots",
    typicalTrips: "7 nights inter-island from Honolulu; 10 or more nights from the West Coast",
    sailsFrom: "Honolulu, Los Angeles, San Francisco, Vancouver",
    intro:
      "Hawaii by ship solves the islands' one problem — getting between them. The classic trip sails round-trip from Honolulu and overnights in Maui and the Big Island, so you wake up somewhere new without ever re-packing or catching an inter-island flight.",
    sections: [
      {
        heading: "What to expect",
        body: "Four islands in a week, with the Nāpali Coast sail-by as the finale. Sailings from the U.S. mainland trade more sea days for no long flight at the far end. Farther afield, South Pacific itineraries reach Tahiti and French Polynesia on longer voyages — a true once-in-a-lifetime run.",
      },
      {
        heading: "Lines serving it",
        body: "Norwegian's Pride of America sails Hawaii year-round from Honolulu. Princess, Holland America, Royal Caribbean, and Celebrity run seasonal Hawaii and South Pacific voyages from the West Coast.",
      },
    ],
    imageLabel: "A Hawaiian coastline with green cliffs over the sea",
    topic: "A Hawaii or Pacific cruise",
  },
  {
    slug: "mexico",
    name: "Mexico",
    cardLine: "Two coasts of Mexico — Cozumel on Caribbean loops, the Riviera on the Pacific side.",
    bestMonths: "October through May for the Riviera; Caribbean Mexico sails year-round",
    typicalTrips: "3 to 7 nights on the Riviera; Cozumel rides on 4 to 7 night Caribbean loops",
    sailsFrom: "Galveston for Cozumel; Los Angeles and San Diego for the Riviera",
    intro:
      "For Houston travelers, Mexico is the closest cruise there is: Cozumel is the signature port on Western Caribbean sailings out of Galveston — beaches, reefs, and Mayan ruins a short ride away. On the other coast, the Mexican Riviera runs from California down to Cabo San Lucas, Mazatlán, and Puerto Vallarta.",
    sections: [
      {
        heading: "What to expect",
        body: "Warm, easy, and close. Cozumel days split between beach clubs, snorkeling the reef, and the San Gervasio ruins. Riviera sailings mix resort ports with whale watching in Cabo in the winter months and old-town wandering in Mazatlán and Puerto Vallarta.",
      },
      {
        heading: "Lines serving it",
        body: "Carnival, Royal Caribbean, Disney, and MSC call at Cozumel from Galveston. Princess, Holland America, Norwegian, and Carnival run the Riviera from the West Coast. Sam will sort out which Mexico fits your calendar and your crowd.",
      },
    ],
    imageLabel: "The Cozumel shoreline and clear reef water",
    topic: "A Mexico cruise",
  },
  {
    slug: "transatlantic-panama-canal",
    name: "Transatlantic & Panama Canal",
    cardLine: "The great voyages — ocean crossings and the engineering wonder of the Canal.",
    bestMonths: "Crossings cluster in spring and fall; Canal transits run fall through spring",
    typicalTrips: "12 to 16 nights for crossings and full Canal transits",
    sailsFrom: "Southampton and New York for scheduled crossings; Florida and California for the Canal",
    intro:
      "These are the voyages for people who love the ship days as much as the ports. Transatlantic crossings trade port-hopping for a rhythm of sea days and one grand arrival; a Panama Canal transit watches a ship climb through locks from one ocean to the other — still one of the great travel days anywhere.",
    sections: [
      {
        heading: "What to expect",
        body: "Time to actually know your ship: lectures, long dinners, and sunsets with nowhere to be. Cunard's Queen Mary 2 crosses on a schedule, not just repositioning season. Canal trips come in full transits, ocean to ocean, and partial transits that enter the locks and return — Sam will explain which you are actually booking before you pay anything.",
      },
      {
        heading: "Lines serving it",
        body: "Cunard owns the scheduled crossing; Princess, Holland America, Celebrity, Royal Caribbean, and Norwegian all run Canal transits and seasonal repositioning crossings. Viking covers both oceans on its longer itineraries.",
      },
    ],
    imageLabel: "A ship passing through the Panama Canal locks",
    topic: "A transatlantic or Panama Canal cruise",
  },
];

export const EXPERIENCES: readonly ExperienceGuide[] = [
  {
    slug: "family",
    name: "Family Cruises",
    cardLine: "Kids clubs, grandparents, and everyone in between — one trip the whole family says yes to.",
    bestFor: "Multi-generation groups",
    intro:
      "A cruise is the family trip that plans itself: the kids disappear into clubs built for their exact ages, the adults get their evenings back, and nobody has to agree on a restaurant — there are a dozen. Sam plans family cruises around the group's real mix of ages, not a brochure family.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "Cabins near each other but not on top of each other, dining times matched to the youngest travelers, and ships picked for the age spread — a water-park ship for teens, a character ship for the little ones, quiet corners for the grandparents. Group logistics across every cabin stay with Sam, not with you.",
      },
      {
        heading: "Lines that do it best",
        body: "Disney is the family standard; Royal Caribbean's biggest ships are floating family resorts; Carnival and MSC bring the value and the energy; Norwegian adds flexibility for families who hate schedules.",
      },
    ],
    imageLabel: "A family watching the sea from a ship's rail",
    topic: "A family cruise",
  },
  {
    slug: "couples-romance",
    name: "Couples & Romance",
    cardLine: "Anniversaries, honeymoons, and just-because trips for two.",
    bestFor: "Anniversaries & honeymoons",
    intro:
      "The sea does half the romantic work for you — sunsets with no chores attached. The other half is choosing right: a balcony for morning coffee, a ship with real dining, and ports you'd pick even without the ship. Tell Sam the occasion and he builds the trip around it.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "The right cabin category matters more here than anywhere — a balcony is not a luxury on a romance trip, it is the point. Sam times specialty dining reservations, flags the quiet ships and the adults-leaning sailings, and keeps the surprises you ask for actually surprising.",
      },
      {
        heading: "Lines that do it best",
        body: "Celebrity for the polished modern version, Princess for classic romance, Virgin Voyages when the whole ship should be adults-only, and the suite enclaves on the big lines when you want a ship within the ship.",
      },
    ],
    imageLabel: "Two chairs on a private balcony facing the sunset",
    topic: "A couples or romance cruise",
  },
  {
    slug: "luxury",
    name: "Luxury Cruises",
    cardLine: "Suite enclaves, small ships, and service that knows your name by day two.",
    bestFor: "Travelers who want the top deck of cruising",
    intro:
      "Luxury at sea comes in two shapes: the small, all-suite ships of the true luxury lines, and the private enclaves the big lines hide inside their flagships — suite-only restaurants, lounges, and sun decks behind a keycard. Both deliver the same thing: space, quiet, and staff who learn you fast.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "Luxury is a category where the details are the product — which enclave, which deck, which dining room is actually included. Sam lays the real differences side by side in writing, including what each tier does and does not include, before you commit to a number.",
      },
      {
        heading: "Lines that do it best",
        body: "Viking and Cunard's grill suites at the classic end; Celebrity's Retreat, Norwegian's Haven, MSC's Yacht Club, and Royal Caribbean's suite class as enclaves; and the dedicated small-ship luxury lines for the fullest version — ask Sam what is sailing your dates.",
      },
    ],
    imageLabel: "A quiet suite terrace overlooking the water",
    topic: "A luxury cruise",
  },
  {
    slug: "groups",
    name: "Group Cruises",
    cardLine: "Reunions, churches, birthdays, and whole crews — one agent keeping every cabin straight.",
    bestFor: "Reunions, churches & celebrations",
    intro:
      "A group cruise is the best version of a group trip: everyone gets their own cabin and their own vacation, and the group gets the gatherings. It is also a logistics puzzle — deposits on different dates, cabins in three categories, one aunt who hasn't decided. That puzzle is exactly what an agent is for.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "Sam holds the group's cabin block, tracks every traveler's deposit and final payment, and keeps one written list the organizer can actually read. Group rates and perks come through the host agency's supplier programs. Sam's own hosted party cruise started exactly this way — group cruising is the home game.",
      },
      {
        heading: "Lines that do it best",
        body: "Carnival and Royal Caribbean for celebration energy, Norwegian for schedule flexibility, and whichever line sails the dates your group can actually make — the best group ship is the one everyone's calendar agrees on.",
      },
    ],
    imageLabel: "A big group laughing together on a ship's deck",
    topic: "A group cruise",
  },
  {
    slug: "adults-only",
    name: "Adults-Only Cruises",
    cardLine: "No kids clubs, no splash zones — grown folks, start to finish.",
    bestFor: "Grown folks traveling together",
    intro:
      "Sometimes the vacation you want has no children in it, including other people's. Adults-only cruising ranges from Virgin Voyages' full-ship, strictly-grown-up energy to the quieter adult atmosphere of the classic lines — two very different flavors of the same relief.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "Sam separates the real adults-only ships from ships that merely have an adults-only pool deck — the difference matters and brochures blur it. Then it is a taste call: late-night and lively, or calm and classic. Both are honest products; you should book the one you meant.",
      },
      {
        heading: "Lines that do it best",
        body: "Virgin Voyages is adults-only across the whole ship. Viking's ocean ships are adults-only too, at the calm end of the dial. The big lines all carve out adults-only sanctuaries and solariums — Sam will tell you exactly how separate they really are.",
      },
    ],
    imageLabel: "A quiet adults-only deck at golden hour",
    topic: "An adults-only cruise",
  },
  {
    slug: "first-time",
    name: "First-Time Cruisers",
    cardLine: "Never cruised? Start here — the short, easy, close-to-home way in.",
    bestFor: "Your very first sailing",
    intro:
      "Every cruiser remembers their first one, and the trick is picking the right first one: short enough to test the waters, close enough to skip the travel stress, and fun enough to explain why people come back. From Houston, that usually means Galveston and a long weekend at sea.",
    sections: [
      {
        heading: "How Sam plans it",
        body: "Sam starts first-timers with the honest basics — what a fare includes and what it doesn't, what the first day actually looks like, which cabin to pick when you don't know your sea legs yet — and answers the questions you feel silly asking a website. Seasickness worries, dress codes, drink math: ask them all, in writing, before you pay.",
      },
      {
        heading: "Lines that do it best",
        body: "Carnival from Galveston is the classic first cruise — close, casual, and forgiving. Royal Caribbean and MSC run short Bahamas runs from Florida for the fly-in version. Graduate to Alaska or Europe once the sea has you, and it will.",
      },
    ],
    imageLabel: "A first-time cruiser seeing the ship for the first time",
    topic: "My first cruise",
  },
];

export function getLineGuide(slug: string): CruiseLineGuide | undefined {
  return CRUISE_LINES.find((g) => g.slug === slug);
}

export function getDestinationGuide(slug: string): DestinationGuide | undefined {
  return DESTINATIONS.find((g) => g.slug === slug);
}

export function getExperienceGuide(slug: string): ExperienceGuide | undefined {
  return EXPERIENCES.find((g) => g.slug === slug);
}
