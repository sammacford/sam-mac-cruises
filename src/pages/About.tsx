import { Link } from "react-router-dom";
import { AGENCY, HOST_AGENCY, WHY_BOOK_WITH_SAM } from "../data/site";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { TrustRow } from "../components/TrustRow";

/**
 * About Sam (nav: "About Sam"). Real facts only: Sam's name, Houston
 * roots, Sam Mac Entertainment, and the host-agency relationship stated
 * exactly as the corrected direction words it — membership in Outside
 * Agents claimed, no personal credential claims. Testimonials render
 * only from real, attributable customer words (none collected yet, so
 * none appear).
 */
export function AboutPage() {
  return (
    <>
      <p className="eyebrow">About Sam</p>
      <h1>About Sam Mac Ford</h1>
      <PlaceholderImage label="Sam Mac Ford, founder of Sam Mac Cruises" aspect="4 / 3" />
      <p>
        {AGENCY.name} is the cruise travel agency of Sam Mac Ford — a Houston businessman whose
        talent, in his own words, is bringing people together. Through {AGENCY.eventsBrand}, Sam
        has spent years putting on the events and group trips Houston shows up for, including the
        Houston Party Cruise. {AGENCY.name} is where that work becomes a full-service agency: the
        same host, now booking any cruise, on any line, personally.
      </p>
      <p>
        Sam is not a call center and this is not a fare warehouse. He is one named advisor with
        access to the entire cruise industry — and when you book here, the person who quotes
        your trip is the person who books it, watches it, and answers when you call during it.
      </p>

      <section aria-label="Why book with Sam">
        <h2>Why book with Sam</h2>
        <div className="why-grid">
          {WHY_BOOK_WITH_SAM.map((point) => (
            <article key={point.title} className="why-point">
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Credentials">
        <h2>How this agency is credentialed</h2>
        <div className="credentials-box">
          <p>{HOST_AGENCY.membershipLine}</p>
          <p>{HOST_AGENCY.depositLine}</p>
          <p>{HOST_AGENCY.writtenConfirmationLine}</p>
        </div>
        <p>
          Ready when you are: <Link to="/reserve">plan your cruise</Link>, browse the{" "}
          <Link to="/cruise-lines">cruise lines</Link>, see{" "}
          <Link to="/group-cruises">group cruises</Link>, or{" "}
          <Link to="/contact">contact us</Link>.
        </p>
      </section>

      <TrustRow />
    </>
  );
}
