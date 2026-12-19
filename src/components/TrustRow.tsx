import { AGENCY, HOST_AGENCY } from "../data/site";

/**
 * The trust strip directly under the hero
 * (DESIGN-DIRECTION-CORRECTED-2026-12-19.md, decision 1):
 * Outside Agents member · All major lines · Written price confirmation ·
 * Houston, Texas. Only what is true today — membership in the host
 * agency is real (Dec 19, 2026 enrollment); no personal credential
 * claims, no ratings, no invented counts.
 */
const TRUST_POINTS = [
  {
    title: `${HOST_AGENCY.name} Member`,
    body: "Booking credentials, preferred supplier access and group rates through a national host agency.",
  },
  {
    title: "All Major Cruise Lines",
    body: "Carnival, Royal Caribbean, Norwegian, Celebrity, Princess, MSC, Disney, Virgin Voyages and more.",
  },
  {
    title: "Written Price Confirmation",
    body: "Every quote itemized in writing — fare, taxes and port fees — before you pay a dollar.",
  },
  {
    title: AGENCY.homeBase,
    body: "A named local advisor — Sam Mac Ford — from your first question to your sailaway.",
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
    </section>
  );
}
