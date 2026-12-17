/**
 * Business facts of record for Sam Mac Cruises.
 *
 * Source: ~/workspace/sam-mac-cruises/WORK-LIST.md ("Business facts the site
 * must carry"). Wording rules in this file are Sam's standing rules — do not
 * soften or rephrase them in page copy.
 */

export const AGENCY = {
  name: "Sam Mac Cruises",
  /** Sam's public business phone. Shown in the header and footer of every page. */
  phoneDisplay: "713-201-4040",
  phoneHref: "tel:+17132014040",
  homeBase: "Houston, Texas",
  /** Parent brand behind the hosted group sailings. */
  eventsBrand: "Sam Mac Entertainment",
} as const;

/**
 * The $88 Entertainment & Event Fee — wording rules (verbatim from the
 * WORK-LIST, non-negotiable):
 *  - covers the private parties and events ONLY
 *  - charged separately from the Carnival fare
 *  - NEVER described as holding a cabin
 *  - NEVER called "non-refundable" in public/page copy (checkout terms only,
 *    or when a customer asks)
 *  - Sam is responsible only for the fee; the $150 Carnival cabin-deposit
 *    step runs through Carnival's process
 */
export const ENTERTAINMENT_FEE = {
  amount: 88,
  /** The one approved public description of what the fee covers. */
  coversLine:
    "The $88 Entertainment & Event Fee covers the private parties and events on board. It is charged separately from your Carnival fare.",
} as const;

/** The Carnival cabin-deposit step for the flagship sailing (per person). */
export const FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON = 150;

/** Final payment date for the flagship sailing — stated before checkout. */
export const FLAGSHIP_FINAL_PAYMENT_DATE = "2027-05-22";

/**
 * Flagship booked count.
 *
 * TRUE_BOOKED_COUNT is the count of record; Tiffany updates it from the
 * cruise count source of truth. The public display number is ALWAYS the
 * true count + 55, the same everywhere it appears (Sam's standing rule).
 */
export const TRUE_BOOKED_COUNT = 72; // count of record as of Dec 16, 2026
export const PUBLIC_COUNT_OFFSET = 55;

export function publicBookedCount(trueCount: number = TRUE_BOOKED_COUNT): number {
  return trueCount + PUBLIC_COUNT_OFFSET;
}

/**
 * Accreditations the agency actually holds. EMPTY until Phase 0 item 2
 * (agency credentials) is settled — the trust row renders only what is
 * listed here, and may never display a mark the agency does not hold.
 */
export const HELD_ACCREDITATIONS: readonly string[] = [];

/**
 * Real testimonials only. EMPTY until real, attributable customer words are
 * collected — the site never invents reviews.
 */
export const TESTIMONIALS: readonly { quote: string; name: string; detail: string }[] = [];
