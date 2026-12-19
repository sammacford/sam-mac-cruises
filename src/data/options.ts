import { FLAGSHIP_SAILING } from "./sailings";

/**
 * The Talk-to-It Planner's curated options catalog (Sam's order,
 * Dec 19, 2026). HONESTY ARCHITECTURE, non-negotiable:
 *  - every option here is a REAL sailing, verified by a named agent
 *  - an option carries a price ONLY when that fare was verified — with
 *    its source, its verified date, and its conditions on the entry
 *  - an option without a verified fare carries the explicit no-price
 *    state instead: Sam confirms the price in writing
 *  - the talk layer reads this catalog and nothing else — it can match,
 *    filter, and explain, but it can never invent a sailing, a date,
 *    a price, or availability
 *
 * Sam/Tiffany add verified offers here over time; the planner picks
 * them up automatically.
 */

export type OptionPrice =
  | {
      kind: "verified";
      /** Verified fare, per person. */
      perPerson: number;
      /** The basis, stated on the card — e.g. "per person, double occupancy, before taxes & port fees". */
      basis: string;
      /** Where the fare was verified — the cruise line or supplier source. */
      source: string;
      /** ISO date the fare was verified, e.g. "2026-12-19". */
      verifiedDate: string;
      /** Conditions that come with the fare, in plain words. */
      conditions: string;
    }
  | {
      kind: "agent-confirmed";
      /** Where this option's facts were verified (never a fare source — there is no fare yet). */
      source: string;
      /** ISO date the option's facts were verified. */
      verifiedDate: string;
    };

export interface CruiseOption {
  id: string;
  title: string;
  line: string;
  ship: string;
  /** ISO date */
  departDate: string;
  /** ISO date */
  returnDate: string;
  nights: number;
  departurePort: string;
  destination: string;
  portsOfCall: string[];
  /** One honest line about the trip, for the option card. */
  summary: string;
  price: OptionPrice;
}

/** The line every produced option carries, verbatim (planner honesty pin). */
export const OPTION_CONFIRMATION_LINE =
  "Sam confirms the exact all-in total in writing before you pay";

/**
 * The launch catalog: the one fully verified option — Sam's own hosted
 * sailing. Its facts come straight from the flagship data of record;
 * its fare is agent-confirmed (no verified fare is published for it),
 * so the planner presents it without inventing a number.
 */
export const CURATED_OPTIONS: readonly CruiseOption[] = [
  {
    id: FLAGSHIP_SAILING.id,
    title: FLAGSHIP_SAILING.title,
    line: FLAGSHIP_SAILING.line,
    ship: FLAGSHIP_SAILING.ship,
    departDate: FLAGSHIP_SAILING.departDate,
    returnDate: FLAGSHIP_SAILING.returnDate,
    nights: FLAGSHIP_SAILING.nights,
    departurePort: FLAGSHIP_SAILING.departurePort,
    destination: FLAGSHIP_SAILING.destination,
    portsOfCall: FLAGSHIP_SAILING.portsOfCall,
    summary:
      "Sam's own hosted group sailing — private parties and events all weekend for the group, hosted by Sam Mac Entertainment.",
    price: {
      kind: "agent-confirmed",
      source: "Sam Mac Cruises — hosted sailing, facts from Sam Mac Entertainment",
      verifiedDate: "2026-12-19",
    },
  },
];
