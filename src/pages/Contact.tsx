import { useSearchParams } from "react-router-dom";
import { AGENCY } from "../data/site";
import { getSailing } from "../data/sailings";
import { MessageForm } from "../components/MessageForm";

/**
 * Contact (WORK-LIST item 12): a call block for the agency's business
 * line up front, then the message form and a response-time promise the
 * agency keeps. The number is (346) 291-1919 — Sam ordered it onto the
 * site Dec 19, 2026 — and it is answered by Samo, Sam's AI assistant;
 * the copy says exactly that and never claims a human answers the line.
 * Sam's personal number appears nowhere. The form arrives pre-filled
 * when a visitor starts from a sailing card or the hero reservation
 * card (?sailing=&travelers=).
 */
export function ContactPage() {
  const [params] = useSearchParams();
  const sailingParam = params.get("sailing") ?? undefined;
  const travelersParam = Number(params.get("travelers"));
  const initialValues = {
    ...(sailingParam && getSailing(sailingParam) ? { sailingId: sailingParam } : {}),
    ...(Number.isInteger(travelersParam) && travelersParam >= 1 && travelersParam <= 8
      ? { travelers: travelersParam }
      : {}),
  };

  return (
    <>
      <h1>Contact {AGENCY.name}</h1>
      <p className="lede">
        We answer during business hours, and every message gets a reply within one business day —
        that&rsquo;s a promise we keep, not a slogan.
      </p>
      <div className="call-block">
        <h2>Prefer to talk?</h2>
        <p>
          Call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a>. That line is answered by
          Samo, Sam&rsquo;s AI assistant — it answers cruise questions and takes a message for
          Sam. Rather have it in writing? The form below works just as well.
        </p>
      </div>
      <MessageForm initialValues={initialValues} />
    </>
  );
}
