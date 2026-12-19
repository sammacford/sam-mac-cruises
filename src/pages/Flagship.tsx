import { Link } from "react-router-dom";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
  publicBookedCount,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";
import { CabinCards } from "../components/CabinCards";
import { Faq } from "../components/Faq";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { ReservationCard } from "../components/ReservationCard";
import { SplitCostBox } from "../components/SplitCostBox";

/**
 * The flagship sailing page (WORK-LIST item 10) — the 2027 Houston Party
 * Cruise, at its shareable route /houston-party-cruise-2027 (the /flagship
 * path renders the same page). Built to the merged design direction: the
 * flagship leads, the split-cost transparency box carries the fee in its
 * own gold-bordered card, and the $88 Entertainment & Event Fee is
 * presented exactly per the business facts — private parties/events only,
 * separate from the Carnival fare, never described as holding a cabin,
 * never called "non-refundable" in sales copy like this page (the term is
 * disclosed on the pre-payment surfaces — Fee Disclosures, Terms,
 * Reserve — before anyone pays). The booked count is the public count
 * (true + 55), identical to the homepage. No countdown — the direction
 * bans countdowns outright, real date or not.
 */
export function FlagshipPage() {
  const s = FLAGSHIP_SAILING;

  return (
    <>
      <section className="hero">
        <PlaceholderImage label={`${s.ship} sailing the Western Caribbean`} />
        <div className="hero-body">
          <p className="eyebrow">
            Hosted by {AGENCY.eventsBrand} · {AGENCY.homeBase}
          </p>
          <h1>{s.title}</h1>
          <p className="hero-facts">
            {s.ship} · {formatLongDate(s.departDate)} – {formatLongDate(s.returnDate)} ·{" "}
            {s.nights} nights · {s.departurePort} to {s.portsOfCall.join(", ")}
          </p>
          <ReservationCard />
          <p className="call-line">
            Questions first? Call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> — Samo,
            Sam&rsquo;s AI assistant, answers that line and takes messages.
          </p>
          <p className="booked-count">{publicBookedCount()} people are already booked.</p>
        </div>
      </section>

      <section aria-label="Itinerary">
        <p className="eyebrow">Itinerary</p>
        <h2>The weekend, day by day</h2>
        <ol className="itinerary-list">
          {s.itinerary.map((d) => (
            <li key={d.day}>
              <strong>
                Day {d.day} — {d.port}
              </strong>
              <p>{d.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Parties and events">
        <p className="eyebrow">Parties &amp; events</p>
        <h2>The parties are the point</h2>
        <p>
          This is a hosted {AGENCY.eventsBrand} sailing: private parties and events across the
          weekend, for our group only — the theme nights, the music, and the people are the reason
          this sailing exists.
        </p>
        <PlaceholderImage label="A private party on deck at night" />
        <SplitCostBox />
      </section>

      <section aria-label="Cabins">
        <p className="eyebrow">Cabins</p>
        <h2>Cabin options</h2>
        <CabinCards />
      </section>

      <section aria-label="How booking works">
        <p className="eyebrow">How booking works</p>
        <h2>Reserve now, pay the balance later</h2>
        <ol className="steps-list">
          <li>
            <strong>Reserve here with a deposit.</strong>
            <p>
              Your Carnival cabin deposit is {formatUSD(FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON)} per
              person, handled through Carnival&rsquo;s process.
            </p>
          </li>
          <li>
            <strong>The event fee is separate.</strong>
            <p>
              {ENTERTAINMENT_FEE.coversLine} {AGENCY.name} is responsible only for that fee.
            </p>
          </li>
          <li>
            <strong>Pay the balance by {formatLongDate(FLAGSHIP_FINAL_PAYMENT_DATE)}.</strong>
            <p>
              Your total — fare, taxes &amp; port fees, and the event fee — is itemized in writing
              before you pay anything.
            </p>
          </li>
          <li>
            <strong>Sam finishes your booking.</strong>
            <p>
              Your named agent completes the reservation with Carnival, and the cruise
              line&rsquo;s official confirmation follows.
            </p>
          </li>
        </ol>
        <p>
          <Link className="btn btn-primary" to={`/reserve/${s.id}`}>
            Start your reservation
          </Link>{" "}
          <Link className="btn" to="/contact">
            Send a message
          </Link>
        </p>
      </section>

      <section className="faq" aria-label="Frequently asked questions">
        <p className="eyebrow">Questions</p>
        <h2>Before you ask</h2>
        <Faq />
      </section>
    </>
  );
}
