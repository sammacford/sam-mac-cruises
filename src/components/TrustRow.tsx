import { HELD_ACCREDITATIONS } from "../data/site";

/**
 * The 3-point trust strip (DESIGN-DIRECTION.md, Gemini's set, adopted):
 * Named Houston Advisor · Agent-Confirmed Pricing · Deposit-First Options.
 * Only what is true today — accreditations render only once the agency
 * actually holds them (Phase 0 item 2), and no ratings or review counts
 * are ever invented.
 */
const TRUST_POINTS = [
  {
    title: "Named Houston Advisor",
    body: "Booked personally by Sam Mac Ford — never a call center, never a stranger.",
  },
  {
    title: "Agent-Confirmed Pricing",
    body: "Every fare is confirmed by your agent and itemized in writing before you pay.",
  },
  {
    title: "Deposit-First Options",
    body: "Reserve with a deposit and pay the balance by a date you know up front.",
  },
] as const;

export function TrustRow() {
  return (
    <section className="trust-strip" aria-label="Why you can trust Sam Mac Cruises">
      {TRUST_POINTS.map((point) => (
        <div key={point.title} className="trust-point">
          <strong>{point.title}</strong>
          <p>{point.body}</p>
        </div>
      ))}
      {HELD_ACCREDITATIONS.length > 0 && (
        <div className="trust-point">
          <strong>Accreditations</strong>
          <p>{HELD_ACCREDITATIONS.join(" · ")}</p>
        </div>
      )}
    </section>
  );
}
