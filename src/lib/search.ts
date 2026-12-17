import type { Sailing } from "../data/sailings";

export interface SearchCriteria {
  destination?: string;
  departurePort?: string;
  /** "YYYY-MM" — matches sailings departing in that month. */
  month?: string;
  line?: string;
  /** Maximum nights; undefined means any duration. */
  maxNights?: number;
}

function matches(value: string, criterion?: string): boolean {
  if (!criterion) return true;
  return value.toLowerCase().includes(criterion.trim().toLowerCase());
}

/** Filter curated sailings by the homepage search bar's criteria. Pure; the results page is a thin shell over this. */
export function filterSailings(sailings: readonly Sailing[], criteria: SearchCriteria): Sailing[] {
  return sailings.filter((s) => {
    if (!matches(s.destination, criteria.destination)) return false;
    if (!matches(s.departurePort, criteria.departurePort)) return false;
    if (!matches(s.line, criteria.line)) return false;
    if (criteria.month && !s.departDate.startsWith(criteria.month)) return false;
    if (criteria.maxNights !== undefined && s.nights > criteria.maxNights) return false;
    return true;
  });
}

export function criteriaFromSearchParams(params: URLSearchParams): SearchCriteria {
  const maxNightsRaw = params.get("maxNights");
  const maxNights = maxNightsRaw ? Number.parseInt(maxNightsRaw, 10) : undefined;
  return {
    destination: params.get("destination") ?? undefined,
    departurePort: params.get("port") ?? undefined,
    month: params.get("month") ?? undefined,
    line: params.get("line") ?? undefined,
    maxNights: Number.isNaN(maxNights) ? undefined : maxNights,
  };
}
