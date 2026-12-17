import { Link } from "react-router-dom";
import { CURATED_SAILINGS, FLAGSHIP_SAILING } from "../data/sailings";
import { AGENCY, ENTERTAINMENT_FEE, TESTIMONIALS, publicBookedCount } from "../data/site";
import { daysUntil, formatLongDate } from "../lib/countdown";
import { DealCard } from "../components/DealCard";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { SearchBar } from "../components/SearchBar";
import { TrustRow } from "../components/TrustRow";

/**
 * Homepage structure per the competitor study's brief:
 * hero photo + search bar → flagship sailing feature → deal cards →
 * why-book-with-an-agent → testimonials (real only) → trust row → contact.
 * Design polish comes after the team consultation (WORK-LIST Phase 1/2).
 */
export function HomePage() {
  const days = daysUntil(FLAGSHIP_SAILING.departDate);
  return (
    <>
      <section className="hero">
        <PlaceholderImage label="A cruise ship at sea at golden hour" />
        <h1>Cruises booked by a person you can call.</h1>
        <p>
          {AGENCY.name} is a {AGENCY.homeBase} travel agency. Search sailings, reserve with a
          deposit, and let a named agent handle the rest.
        </p>
        <SearchBar />
      </section>

      <section className="flagship-feature" aria-label="Featured sailing">
        <h2>Our flagship sailing: {FLAGSHIP_SAILING.title}</h2>
        <PlaceholderImage label={`${FLAGSHIP_SAILING.ship} in the Caribbean`} />
        <p>
          {FLAGSHIP_SAILING.ship} · {formatLongDate(FLAGSHIP_SAILING.departDate)} ·{" "}
          {FLAGSHIP_SAILING.nights} nights from {FLAGSHIP_SAILING.departurePort} to{" "}
          {FLAGSHIP_SAILING.portsOfCall.join(", ")} — hosted by {AGENCY.eventsBrand} with private
          parties and events all weekend.
        </p>
        <p>
          {publicBookedCount()} people are already booked.
          {days > 0 && <> The ship sails in {days} days.</>}
        </p>
        <p>{ENTERTAINMENT_FEE.coversLine}</p>
        <Link to="/flagship">See the flagship sailing</Link>
      </section>

      <section className="deal-grid" aria-label="Featured sailings">
        <h2>Featured sailings</h2>
        {CURATED_SAILINGS.map((s) => (
          <DealCard key={s.id} sailing={s} />
        ))}
      </section>

      <section className="why-agent">
        <h2>Why book with an agent instead of direct?</h2>
        <ul>
          <li>One named agent from your first call to your sail-away — no call-center roulette.</li>
          <li>Deposit-first reservations: reserve now, pay the balance by a date you know up front.</li>
          <li>Itemized totals at every step — fare, taxes &amp; port fees, and any fee, in writing.</li>
          <li>Group sailings and hosted events the big sites can't sell you, starting with our flagship.</li>
        </ul>
        <Link to="/about">More about booking with {AGENCY.name}</Link>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="testimonials" aria-label="What our travelers say">
          <h2>What our travelers say</h2>
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.name}>
              <p>{t.quote}</p>
              <cite>
                {t.name} — {t.detail}
              </cite>
            </blockquote>
          ))}
        </section>
      )}

      <TrustRow />

      <section className="contact-strip">
        <h2>Talk to your agent</h2>
        <p>
          Call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> or{" "}
          <Link to="/contact">send a message</Link>.
        </p>
      </section>
    </>
  );
}
