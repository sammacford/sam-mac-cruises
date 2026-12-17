/**
 * Curated sailings.
 *
 * The honest default from the WORK-LIST (item 9): curated sailings whose
 * prices are verified by hand — never a live fare feed with invented
 * numbers. This model therefore carries NO fare fields. A sailing gets a
 * price only when a hand-verified fare is added through the pricing data
 * with its verification date; until then the UI states that pricing is
 * confirmed by the agent.
 */

export interface ItineraryDay {
  day: number;
  /** e.g. "Galveston, Texas" or "Fun Day at Sea" */
  port: string;
  detail: string;
}

export interface CabinCategory {
  name: string;
  description: string;
}

export interface Sailing {
  id: string;
  title: string;
  line: string;
  ship: string;
  /** ISO date, e.g. "2027-09-16" */
  departDate: string;
  /** ISO date */
  returnDate: string;
  nights: number;
  departurePort: string;
  destination: string;
  portsOfCall: string[];
  itinerary: ItineraryDay[];
  shipFacts: { label: string; value: string }[];
  cabinCategories: CabinCategory[];
  /** True for the agency's own hosted group sailing. */
  flagship?: boolean;
}

export const FLAGSHIP_SAILING: Sailing = {
  id: "2027-houston-party-cruise",
  title: "2027 Houston Party Cruise",
  line: "Carnival Cruise Line",
  ship: "Carnival Horizon",
  departDate: "2027-09-16",
  returnDate: "2027-09-20",
  nights: 4,
  departurePort: "Galveston, Texas",
  destination: "Western Caribbean",
  portsOfCall: ["Cozumel, Mexico"],
  itinerary: [
    { day: 1, port: "Galveston, Texas", detail: "Board Carnival Horizon and settle in. Sail-away and the opening-night welcome party with your hosts." },
    { day: 2, port: "Fun Day at Sea", detail: "A full day on the ship — private group parties and events through the day and night." },
    { day: 3, port: "Cozumel, Mexico", detail: "Port day in Cozumel. Beaches, excursions, shopping — back on board for the evening's private events." },
    { day: 4, port: "Fun Day at Sea", detail: "One more day at sea with the group — theme parties and events before the farewell night." },
    { day: 5, port: "Galveston, Texas", detail: "Arrive back in Galveston in the morning and head home." },
  ],
  shipFacts: [
    { label: "Ship", value: "Carnival Horizon" },
    { label: "Cruise line", value: "Carnival Cruise Line" },
    { label: "Class", value: "Vista class" },
    { label: "Launched", value: "2018" },
    { label: "Home port for this sailing", value: "Galveston, Texas" },
  ],
  cabinCategories: [
    { name: "Interior", description: "An inside cabin — the best value for guests who plan to be out enjoying the ship and the parties." },
    { name: "Ocean View", description: "A cabin with a window or porthole looking out at the water." },
    { name: "Balcony", description: "A cabin with its own private balcony." },
    { name: "Suite", description: "The most room on board, with suite amenities and priority boarding." },
  ],
  flagship: true,
};

/** Every curated sailing the site can show today. Grows by hand, with verified prices only. */
export const CURATED_SAILINGS: readonly Sailing[] = [FLAGSHIP_SAILING];

export function getSailing(id: string): Sailing | undefined {
  return CURATED_SAILINGS.find((s) => s.id === id);
}
