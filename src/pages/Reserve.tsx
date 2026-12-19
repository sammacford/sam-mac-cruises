import { Link, useParams } from "react-router-dom";
import { getSailing } from "../data/sailings";
import {
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
} from "../data/site";
import { RESERVATION_STEPS } from "../lib/booking";
import { formatLongDate } from "../lib/countdown";
import { ConversationForm } from "../components/ConversationForm";
import { TalkPlanner } from "../components/TalkPlanner";

/**
 * Plan My Cruise (DESIGN-DIRECTION-CORRECTED-2026-12-19.md + Sam's
 * Talk-to-It Planner addition): the general planning request. The
 * talking planner is the primary experience; the conversation form is
 * its quiet fallback. Requests are agent-taken — this page takes no
 * payment and confirms nothing; Sam replies in writing with options
 * and an itemized total.
 *
 * At /reserve/<flagship id> this page is the hosted sailing's own
 * pre-payment step, and keeps that product's disclosure discipline:
 * the deposit step and final-payment date stated up front, the
 * settled fee sentence, and — before any payment — the fee's
 * non-refundable term, disclosed here as on the Fee Disclosures page
 * and the Terms (and never in sales copy).
 */
export function ReservePage() {
  const { id } = useParams();
  const sailing = id ? getSailing(id) : undefined;

  if (id && !sailing) {
    return (
      <>
        <h1>We couldn&rsquo;t find that sailing</h1>
        <p>
          <Link to="/reserve">Plan a cruise with Sam</Link> or{" "}
          <Link to="/contact">send a message</Link>.
        </p>
      </>
    );
  }

  if (sailing?.flagship) {
    return (
      <>
        <p className="eyebrow">Hosted group sailing</p>
        <h1>Reserve: {sailing.title}</h1>
        <p>
          {sailing.ship} · {formatLongDate(sailing.departDate)} · from {sailing.departurePort}
        </p>

        <ol className="reservation-steps" aria-label="Reservation steps">
          {RESERVATION_STEPS.map((step) => (
            <li key={step.id}>{step.label}</li>
          ))}
        </ol>

        <section aria-label="How the deposit works">
          <h2>Reserve with a deposit — not the full fare</h2>
          <p>
            Your deposit is ${FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON} per person, handled through
            Carnival&rsquo;s process. The balance of your itemized total is due by{" "}
            {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)} — that date is stated here, before
            checkout, and your agent confirms your full itemized total (fare + taxes &amp; port
            fees + the event fee) in writing before any payment is taken.
          </p>
          <p>{ENTERTAINMENT_FEE.coversLine}</p>
          {/* Pre-payment disclosure (Sam, Dec 17, 2026): the fee's
              non-refundable term is stated here, before any payment is
              taken — it never appears in sales copy, but it is always
              disclosed before a person pays the $88. */}
          <p>{ENTERTAINMENT_FEE.nonRefundableDisclosure}</p>
        </section>

        <section aria-label="Start your reservation">
          <h2>Start your reservation</h2>
          <p>
            Reservations for this sailing are taken personally by your agent — this site takes no
            payment. Send the request and Sam will hold your place in line and confirm your
            itemized total in writing.
          </p>
          <ConversationForm topic={`${sailing.title} (hosted group sailing)`} hostedSailing />
        </section>
      </>
    );
  }

  return (
    <>
      <p className="eyebrow">Plan My Cruise</p>
      <h1>Plan My Cruise</h1>
      <p className="lede">
        Talk to the planner — where you want to go, when, who&rsquo;s traveling, and what you
        want to spend — and it will show you real options from the sailings Sam has verified.
        Requests are taken personally by Sam: this page takes no payment, and your all-in total
        is confirmed in writing before you pay anything.
      </p>
      <TalkPlanner />
      <div className="form-fallback">
        <h2>Prefer a form?</h2>
        <ConversationForm />
      </div>
    </>
  );
}
