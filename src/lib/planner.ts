import type { CruiseOption } from "../data/options";

/**
 * The Talk-to-It Planner's matching brain — pure functions over the
 * curated options catalog (src/data/options.ts).
 *
 * The honesty rules are structural, not cosmetic:
 *  - matching only ever reads the catalog; nothing here can create a
 *    sailing, a date, or a price
 *  - budget is compared ONLY against verified fares, with the math
 *    shown; an option with no verified fare is never priced, never
 *    measured against the budget, and never excluded by it — Sam
 *    confirms its total in writing
 *  - an option excluded by a hard filter (destination, month) is
 *    reported with its reason, so the planner can explain honestly
 */

export interface PlannerRequest {
  /** Free text: where / what kind of trip. */
  destination: string;
  /** Free text: rough timing ("September 2027", "next summer", …). */
  timing: string;
  /** Who's traveling, as a count when we could read one. */
  travelers: number | null;
  /** Total budget in dollars, when the visitor stated one. */
  budgetTotal: number | null;
}

export interface PlannerMatch {
  option: CruiseOption;
  /** Plain-words notes on how this option meets the request. */
  notes: string[];
}

export interface PlannerResult {
  matches: PlannerMatch[];
  /** Options filtered out by a hard rule, with the reason — for honest explanation. */
  excluded: { option: CruiseOption; reason: string }[];
}

const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "to", "in", "on", "for", "of", "us", "we", "i",
  "want", "wants", "go", "going", "trip", "cruise", "cruises", "cruising",
  "vacation", "holiday", "somewhere", "anywhere", "please", "like", "love",
  "some", "with", "from", "that", "this", "would", "really", "just",
]);

function keywords(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

function optionHaystack(option: CruiseOption): string {
  return [
    option.title,
    option.line,
    option.ship,
    option.destination,
    option.departurePort,
    ...option.portsOfCall,
    option.summary,
  ]
    .join(" ")
    .toLowerCase();
}

/** Read a budget out of free text: "$2,000", "2000 dollars", "2k", "under 1500". */
export function parseBudget(text: string): number | null {
  const t = text.toLowerCase().replace(/,/g, "");
  const kMatch = t.match(/(\d+(?:\.\d+)?)\s*k\b/);
  if (kMatch) return Math.round(Number.parseFloat(kMatch[1]) * 1000);
  const money = t.match(/\$\s*(\d+(?:\.\d+)?)/) ?? t.match(/(\d+(?:\.\d+)?)\s*(?:dollars|bucks|usd)/);
  if (money) return Math.round(Number.parseFloat(money[1]));
  const bare = t.match(/^\s*(?:under|around|about|max|up to)?\s*\$?\s*(\d{3,6})\s*$/);
  if (bare) return Number.parseInt(bare[1], 10);
  return null;
}

/** Read a traveler count out of free text: "4 travelers", "family of five", "2". */
export function parseTravelers(text: string): number | null {
  const words: Record<string, number> = {
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  };
  const t = text.toLowerCase();
  const digit = t.match(/(\d{1,2})\s*(?:travelers?|people|adults?|guests?|kids?|children|of us)?/);
  if (digit && /\d/.test(t)) {
    const n = Number.parseInt(digit[1], 10);
    if (n >= 1 && n <= 30) return n;
  }
  for (const [word, n] of Object.entries(words)) {
    if (new RegExp(`\\b${word}\\b`).test(t)) return n;
  }
  return null;
}

const MONTHS: Record<string, number> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};

/** Read a target month out of free text: "September 2027" → { year: 2027, month: 9 }. */
export function parseMonth(text: string): { year: number | null; month: number } | null {
  const t = text.toLowerCase();
  for (const [name, month] of Object.entries(MONTHS)) {
    if (t.includes(name)) {
      const yearMatch = t.match(/\b(20\d{2})\b/);
      return { year: yearMatch ? Number.parseInt(yearMatch[1], 10) : null, month };
    }
  }
  return null;
}

export function matchOptions(
  catalog: readonly CruiseOption[],
  request: PlannerRequest,
): PlannerResult {
  const matches: PlannerMatch[] = [];
  const excluded: { option: CruiseOption; reason: string }[] = [];
  const wanted = keywords(request.destination);
  const targetMonth = parseMonth(request.timing);
  const travelers = request.travelers ?? 2;

  for (const option of catalog) {
    // Destination: if the visitor named places/kinds, the option must touch one.
    if (wanted.length > 0) {
      const haystack = optionHaystack(option);
      const hits = wanted.filter((w) => haystack.includes(w));
      if (hits.length === 0) {
        excluded.push({
          option,
          reason: `it doesn't match “${request.destination}”`,
        });
        continue;
      }
    }

    // Timing: a named month is a hard filter — the catalog's dates are facts.
    if (targetMonth) {
      const [yearStr, monthStr] = option.departDate.split("-");
      const sameMonth = Number.parseInt(monthStr, 10) === targetMonth.month;
      const sameYear = targetMonth.year === null || Number.parseInt(yearStr, 10) === targetMonth.year;
      if (!sameMonth || !sameYear) {
        excluded.push({ option, reason: "it sails on different dates than you asked for" });
        continue;
      }
    }

    const notes: string[] = [];

    // Budget: measured only against a verified fare, with the math shown.
    if (option.price.kind === "verified") {
      const estimate = option.price.perPerson * travelers;
      if (request.budgetTotal !== null) {
        if (estimate > request.budgetTotal) {
          excluded.push({
            option,
            reason: `its verified fare works out to about $${estimate.toLocaleString()} for ${travelers} travelers, over the $${request.budgetTotal.toLocaleString()} budget`,
          });
          continue;
        }
        notes.push(
          `Verified fare: $${option.price.perPerson.toLocaleString()} ${option.price.basis} — about $${estimate.toLocaleString()} for ${travelers} travelers, inside your $${request.budgetTotal?.toLocaleString()} budget. Sam still confirms the exact all-in total in writing.`,
        );
      } else {
        notes.push(
          `Verified fare: $${option.price.perPerson.toLocaleString()} ${option.price.basis}.`,
        );
      }
    } else if (request.budgetTotal !== null) {
      notes.push(
        `This option has no verified fare published, so I can't honestly measure it against your $${request.budgetTotal.toLocaleString()} budget — Sam confirms its exact all-in total in writing before you pay anything.`,
      );
    }

    matches.push({ option, notes });
  }

  return { matches, excluded };
}
