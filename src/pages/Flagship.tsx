import { Link } from "react-router-dom";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
  publicBookedCount,
} from "../data/site";
import { daysUntil, formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";
import { PlaceholderImage } from "../components/PlaceholderImage";

/**
 * The flagship sailing page (WORK-LIST item 10) — the 2027 Houston Party
 * Cruise. The $88 Entertainment & Event Fee is presented exactly per the
 * business facts: private parties/events only, separate from the Carnival
 * fare, never described as holding a cabin, never called "non-refundable"
 * in sales copy like this page (the term is disclosed on the pre-payment
 * surfaces — Fee Disclosures, Terms, Reserve — before anyone pays). The
 * booked count is the public count (true + 55). The countdown runs off the
 * real sailing date only.
 */
export function FlagshipPage() {
  const s = FLAGSHIP_SAILING;
  const days = daysUntil(s.departDate);

  return (
    <>
      <h1>{s.title}</h1>
      <p>
        {s.ship} · {formatLongDate(s.departDate)} – {formatLongDate(s.returnDate)} · {s.nights}{" "}
        nights · {s.departurePort} to {s.portsOfCall.join(", ")}
      </p>
      <PlaceholderImage label={`${s.ship} sailing the Western Caribbean`} />
      {days > 0 && <p className="countdown">{days} days until we sail.</p>}
      <p className="booked-count">{publicBookedCount()} people are already booked.</p>

      <section aria-label="Itinerary">
        <h2>The weekend, day by day</h2>
        <ol>
          {s.itinerary.map((d) => (
            <li key={d.day}>
              <strong>
                Day {d.day} — {d.port}
              </strong>
              <p>{d.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Parties and events">
        <h2>The parties &amp; events</h2>
        <p>
          This is a hosted {AGENCY.eventsBrand} sailing: private parties and events across the
          weekend, for our group only — the theme nights, the music, and the people are the reason
          this sailing exists.
        </p>
        <PlaceholderImage label="A private party on deck at night" />
        <p>{ENTERTAINMENT_FEE.coversLine}</p>
      </section>

      <section aria-label="Cabins">
        <h2>Cabin options</h2>
        {s.cabinCategories.map((c) => (
          <article key={c.name} className="cabin-category">
            <h3>{c.name}</h3>
            <p>{c.description}</p>
          </article>
        ))}
      </section>

      <section aria-label="How booking works">
        <h2>How booking works</h2>
        <ol>
          <li>
            <strong>Reserve here with a deposit.</strong> Your Carnival cabin deposit is{" "}
            {formatUSD(FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON)} per person, handled through
            Carnival's process.
          </li>
          <li>
            <strong>The event fee is separate.</strong> {ENTERTAINMENT_FEE.coversLine}{" "}
            {AGENCY.name} is responsible only for that fee.
          </li>
          <li>
            <strong>Pay the balance by {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)}.</strong>{" "}
            Your total — fare, taxes &amp; port fees, and the event fee — is itemized in writing
            before you pay anything.
          </li>
        </ol>
        <p>
          <Link to={`/reserve/${s.id}`}>Start your reservation</Link> · Questions? Call{" "}
          <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a>.
        </p>
      </section>
    </>
  );
}
