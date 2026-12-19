import { Link, useParams } from "react-router-dom";
import { getSailing } from "../data/sailings";
import { ENTERTAINMENT_FEE } from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { PlaceholderImage } from "../components/PlaceholderImage";

/**
 * Sailing detail template (WORK-LIST item 9): day-by-day itinerary, ship
 * facts, cabin categories, what's included vs. extra — then into the
 * deposit-first reservation flow.
 */
export function SailingDetailPage() {
  const { id } = useParams();
  const sailing = id ? getSailing(id) : undefined;

  if (!sailing) {
    return (
      <>
        <h1>We couldn&rsquo;t find that sailing</h1>
        <p>
          It may have sold out or been replaced. <Link to="/search">Browse current sailings</Link>{" "}
          or <Link to="/contact">send your agent a message</Link>.
        </p>
      </>
    );
  }

  return (
    <>
      <h1>{sailing.title}</h1>
      <p>
        {sailing.line} · {sailing.ship} · {formatLongDate(sailing.departDate)} –{" "}
        {formatLongDate(sailing.returnDate)} · {sailing.nights} nights from {sailing.departurePort}
      </p>
      <PlaceholderImage label={`${sailing.ship} — ${sailing.destination}`} />

      <section aria-label="Itinerary">
        <h2>Day by day</h2>
        <ol className="itinerary-list">
          {sailing.itinerary.map((d) => (
            <li key={d.day}>
              <strong>
                Day {d.day} — {d.port}
              </strong>
              <p>{d.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Ship facts">
        <h2>About the ship</h2>
        <dl className="ship-facts">
          {sailing.shipFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <PlaceholderImage label={`${sailing.ship} deck and pool area`} aspect="21 / 9" />
      </section>

      <section aria-label="Cabins">
        <h2>Cabin categories</h2>
        {sailing.cabinCategories.map((c) => (
          <article key={c.name} className="cabin-category">
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <PlaceholderImage label={`${c.name} cabin aboard ${sailing.ship}`} aspect="4 / 3" />
          </article>
        ))}
      </section>

      <section aria-label="What is included">
        <h2>What's included — and what's extra</h2>
        <p>
          Your cruise fare covers your cabin, meals in the ship's main dining venues, and the
          ship's standard entertainment. Taxes &amp; port fees are itemized separately before you
          pay. Specialty dining, excursions, and drink packages are extra and always labeled as
          extra.
        </p>
        {sailing.flagship && <p>{ENTERTAINMENT_FEE.coversLine}</p>}
      </section>

      <p>
        <Link className="btn btn-primary" to={`/reserve/${sailing.id}`}>
          Reserve with a deposit
        </Link>{" "}
        — your final-payment date is stated before checkout, and your total is itemized at every
        step.
      </p>
    </>
  );
}
