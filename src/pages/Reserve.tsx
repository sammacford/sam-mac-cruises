import { Link, useParams, useSearchParams } from "react-router-dom";
import { getSailing } from "../data/sailings";
import {
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
} from "../data/site";
import { RESERVATION_STEPS } from "../lib/booking";
import { formatLongDate } from "../lib/countdown";

/**
 * Deposit-first reservation flow — SHELL (WORK-LIST item 9).
 *
 * Structure only: the step sequence, the itemized-total discipline, and
 * the final-payment date stated before checkout. The flow takes no payment
 * and confirms nothing yet — it goes live only when the Phase 0 agency
 * credentials are in place (launch gate, item 14) and fares are
 * hand-verified. The end of the flow is a named-agent follow-up, never a
 * dead end.
 */
export function ReservePage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const sailing = id ? getSailing(id) : undefined;
  const travelersParam = Number(params.get("travelers"));
  const travelers =
    Number.isInteger(travelersParam) && travelersParam >= 1 && travelersParam <= 12
      ? travelersParam
      : null;

  if (!sailing) {
    return (
      <>
        <h1>We couldn't find that sailing</h1>
        <p>
          <Link to="/search">Browse current sailings</Link> or{" "}
          <Link to="/contact">send a message</Link>.
        </p>
      </>
    );
  }

  const isFlagship = Boolean(sailing.flagship);

  return (
    <>
      <h1>Reserve: {sailing.title}</h1>
      <p>
        {sailing.ship} · {formatLongDate(sailing.departDate)} · from {sailing.departurePort}
        {travelers ? (
          <>
            {" "}
            · for {travelers} traveler{travelers === 1 ? "" : "s"}
          </>
        ) : null}
      </p>

      <ol className="reservation-steps" aria-label="Reservation steps">
        {RESERVATION_STEPS.map((step) => (
          <li key={step.id}>{step.label}</li>
        ))}
      </ol>

      <section aria-label="How the deposit works">
        <h2>Reserve with a deposit — not the full fare</h2>
        {isFlagship ? (
          <p>
            Your deposit is ${FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON} per person, handled through
            Carnival's process. The balance of your itemized total is due by{" "}
            {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)} — that date is stated here, before
            checkout, and your agent confirms your full itemized total (fare + taxes &amp; port
            fees{isFlagship ? " + the event fee" : ""}) in writing before any payment is taken.
          </p>
        ) : (
          <p>
            You reserve with a deposit and pay the balance by a final-payment date stated before
            checkout. Your agent confirms your full itemized total — fare + taxes &amp; port fees
            + any fee — in writing before any payment is taken.
          </p>
        )}
        {isFlagship && <p>{ENTERTAINMENT_FEE.coversLine}</p>}
        {/* Pre-payment disclosure (Sam, Dec 17, 2026): the fee's
            non-refundable term is stated here, before any payment is
            taken — it never appears in sales copy, but it is always
            disclosed before a person pays the $88. */}
        {isFlagship && <p>{ENTERTAINMENT_FEE.nonRefundableDisclosure}</p>}
      </section>

      <section aria-label="Reservation form placeholder">
        <h2>Start your reservation</h2>
        <p>
          Online reservations open once the agency's booking credentials are in place. Until then,
          your agent takes your reservation personally —{" "}
          <Link to="/contact">send a message</Link> and Sam's team will hold your place in line and
          confirm your itemized total.
        </p>
        {/* TODO(launch-gate): replace this notice with the live step forms
            (cabin → travelers → itemized review → deposit → confirmed)
            when Phase 0 item 2 credentials are held. */}
      </section>
    </>
  );
}
