/**
 * Business facts of record for Sam Mac Cruises.
 *
 * Source: ~/workspace/sam-mac-cruises/WORK-LIST.md ("Business facts the site
 * must carry"). Wording rules in this file are Sam's standing rules — do not
 * soften or rephrase them in page copy.
 */

export const AGENCY = {
  name: "Sam Mac Cruises",
  /**
   * The agency's business line — (346) 291-1919, answered by Samo, Sam's
   * AI assistant. Sam ordered it onto the site Dec 19, 2026 ("Give sam
   * mac cruises a number right now"), superseding the Dec 18, 2026
   * form-only rule for THIS site. This is the ONLY number that may appear
   * here: Sam's personal number stays off this site absolutely (his
   * Dec 18, 2026 rule for Sam Mac World-listed sites stands untouched for
   * the personal number).
   */
  phoneDisplay: "(346) 291-1919",
  phoneHref: "tel:+13462911919",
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
 *  - NEVER called "non-refundable" in sales/pitch copy — the word never
 *    leads the selling (Sam's standing rule; also stated when a customer
 *    asks)
 *  - BUT the non-refundable term MUST be disclosed somewhere BEFORE a
 *    person pays the $88 (Sam's clarification, Dec 17, 2026: "It has to be
 *    somewhere before the people pay their $88") — so
 *    `nonRefundableDisclosure` appears ONLY on the pre-payment disclosure
 *    surfaces: the Fee Disclosures page, the Terms, and the Reserve flow's
 *    pre-payment step. It never appears on sales surfaces.
 *  - Sam is responsible only for the fee; the $150 Carnival cabin-deposit
 *    step runs through Carnival's process
 */
export const ENTERTAINMENT_FEE = {
  amount: 88,
  /** The one approved public description of what the fee covers. */
  coversLine:
    "The $88 Entertainment & Event Fee covers the private parties and events on board. It is charged separately from your Carnival fare.",
  /**
   * The pre-payment disclosure of the fee's refund term. Approved for the
   * disclosure surfaces ONLY (Fee Disclosures, Terms, Reserve) — never for
   * sales/pitch copy.
   */
  nonRefundableDisclosure: "The $88 Entertainment & Event Fee is non-refundable.",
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
