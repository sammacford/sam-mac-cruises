import { Link } from "react-router-dom";
import { AGENCY } from "../data/site";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { TrustRow } from "../components/TrustRow";

/**
 * About / why-book-with-us (WORK-LIST item 11). Real facts only: Sam's
 * name, Houston roots, and Sam Mac Entertainment. Testimonials render only
 * from the TESTIMONIALS data (real, attributable) and accreditation marks
 * only once held — both handled by TrustRow and the homepage section.
 */
export function AboutPage() {
  return (
    <>
      <h1>About {AGENCY.name}</h1>
      <PlaceholderImage label="Sam Mac Ford, founder of Sam Mac Cruises" aspect="4 / 3" />
      <p>
        {AGENCY.name} is the cruise travel agency of Sam Mac Ford — a Houston businessman whose
        talent, in his own words, is bringing people together. Through {AGENCY.eventsBrand}, Sam
        has spent years putting on the events and group trips Houston shows up for, including the
        Houston Party Cruise. {AGENCY.name} is where that work becomes an agency: the same host,
        now booking your cruise personally.
      </p>

      <section aria-label="Why book with an agent">
        <h2>Why book with an agent instead of direct?</h2>
        <ul>
          <li>
            <strong>A named human.</strong> The person who books your cruise is the person you
            call when something changes — not a call center.
          </li>
          <li>
            <strong>Deposit-first.</strong> Reserve with a deposit; the final-payment date is
            stated before checkout, never sprung on you.
          </li>
          <li>
            <strong>Itemized totals.</strong> Fare, taxes &amp; port fees, and any fee — in
            writing, before you pay.
          </li>
          <li>
            <strong>Group expertise.</strong> Hosted group sailings are our flagship product, not
            an afterthought.
          </li>
        </ul>
      </section>

      <section aria-label="Our promises">
        <h2>What we promise</h2>
        <ul>
          <li>Every price we publish is verified by hand at the price on the card.</li>
          <li>No fee is ever described as something it isn't, and nothing is hidden in fine print.</li>
          <li>When you call {AGENCY.phoneDisplay}, you reach the agency — and we call back when we say we will.</li>
        </ul>
        <p>
          Ready when you are: <Link to="/search">find a cruise</Link>, see the{" "}
          <Link to="/flagship">2027 Houston Party Cruise</Link>, or{" "}
          <Link to="/contact">contact us</Link>.
        </p>
      </section>

      <TrustRow />
    </>
  );
}
