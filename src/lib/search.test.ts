import { describe, expect, it } from "vitest";
import { CURATED_SAILINGS, FLAGSHIP_SAILING } from "../data/sailings";
import { criteriaFromSearchParams, filterSailings } from "./search";

describe("filterSailings", () => {
  it("returns everything for empty criteria", () => {
    expect(filterSailings(CURATED_SAILINGS, {})).toHaveLength(CURATED_SAILINGS.length);
  });

  it("matches the flagship by port, month, line, and duration", () => {
    expect(filterSailings(CURATED_SAILINGS, { departurePort: "Galveston" })).toContain(FLAGSHIP_SAILING);
    expect(filterSailings(CURATED_SAILINGS, { month: "2027-09" })).toContain(FLAGSHIP_SAILING);
    expect(filterSailings(CURATED_SAILINGS, { line: "carnival" })).toContain(FLAGSHIP_SAILING);
    expect(filterSailings(CURATED_SAILINGS, { maxNights: 4 })).toContain(FLAGSHIP_SAILING);
  });

  it("returns an honest empty result when nothing matches", () => {
    expect(filterSailings(CURATED_SAILINGS, { destination: "Alaska" })).toEqual([]);
    expect(filterSailings(CURATED_SAILINGS, { month: "2027-01" })).toEqual([]);
    expect(filterSailings(CURATED_SAILINGS, { maxNights: 3 })).toEqual([]);
  });
});

describe("criteriaFromSearchParams", () => {
  it("reads the search bar's query parameters", () => {
    const criteria = criteriaFromSearchParams(new URLSearchParams("port=Galveston&month=2027-09&maxNights=7"));
    expect(criteria).toMatchObject({ departurePort: "Galveston", month: "2027-09", maxNights: 7 });
  });
});
