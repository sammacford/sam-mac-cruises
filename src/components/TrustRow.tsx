import { AGENCY, HELD_ACCREDITATIONS } from "../data/site";

/**
 * The trust row. Renders only what is true today: a named agency, a real
 * person answering messages, and the accreditations the agency actually
 * holds (Phase 0 item 2). No ratings, counts, or badges are invented —
 * when credentials land in HELD_ACCREDITATIONS they appear here
 * automatically.
 */
export function TrustRow() {
  return (
    <section className="trust-row" aria-label="Why you can trust Sam Mac Cruises">
      <p>
        <strong>A named agent, not a call center.</strong> {AGENCY.name} is run by Sam Mac Ford of{" "}
        {AGENCY.eventsBrand} — {AGENCY.homeBase}.
      </p>
      <p>
        <strong>A real person answers.</strong> Send a message through the contact page and you
        will hear back from the person who booked your cruise.
      </p>
      <p>
        <strong>Honest totals.</strong> Fare, taxes &amp; port fees, and any fee are itemized before
        you pay anything — no surprises at checkout.
      </p>
      {HELD_ACCREDITATIONS.length > 0 && (
        <p>
          <strong>Accreditations:</strong> {HELD_ACCREDITATIONS.join(" · ")}
        </p>
      )}
    </section>
  );
}
