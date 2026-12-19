import { useSearchParams } from "react-router-dom";
import { AGENCY } from "../data/site";
import { getSailing } from "../data/sailings";
import { MessageForm } from "../components/MessageForm";

/**
 * Contact (WORK-LIST item 12): the message form up front and a
 * response-time promise the agency keeps. No phone number appears on this
 * site (Sam's Dec 18, 2026 NO-PHONE rule) — the FAQ on the homepage
 * answers "Why is there no phone number?" honestly. The form arrives
 * pre-filled when a visitor starts from a sailing card or the hero
 * reservation card (?sailing=&travelers=).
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
      <MessageForm initialValues={initialValues} />
    </>
  );
}
