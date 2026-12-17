import { Link, useSearchParams } from "react-router-dom";
import { CURATED_SAILINGS } from "../data/sailings";
import { AGENCY } from "../data/site";
import { criteriaFromSearchParams, filterSailings } from "../lib/search";
import { DealCard } from "../components/DealCard";
import { SearchBar } from "../components/SearchBar";

/**
 * Search results — a thin shell over lib/search. The curated list is small
 * by design (hand-verified sailings only), so an empty result is an honest
 * state with a human next step, never a dead end.
 */
export function SearchResultsPage() {
  const [params] = useSearchParams();
  const results = filterSailings(CURATED_SAILINGS, criteriaFromSearchParams(params));

  return (
    <>
      <h1>Find your cruise</h1>
      <SearchBar />
      {results.length > 0 ? (
        <>
          <p>
            {results.length} curated sailing{results.length === 1 ? "" : "s"} — every one verified
            by hand by your agent.
          </p>
          <div className="deal-grid">
            {results.map((s) => (
              <DealCard key={s.id} sailing={s} />
            ))}
          </div>
        </>
      ) : (
        <section className="empty-results">
          <h2>No curated sailing matches that search yet</h2>
          <p>
            We add sailings by hand so every price we show is real. Tell us where you want to go and
            your agent will price it for you — call{" "}
            <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> or{" "}
            <Link to="/contact">send a message</Link>.
          </p>
        </section>
      )}
    </>
  );
}
