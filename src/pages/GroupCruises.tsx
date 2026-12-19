import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  ENTERTAINMENT_FEE,
  FLAGSHIP_CARNIVAL_DEPOSIT_PER_PERSON,
  FLAGSHIP_FINAL_PAYMENT_DATE,
  SMECRUISE_URL,
  publicBookedCount,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { formatUSD } from "../lib/pricing";
import { ConversationForm } from "../components/ConversationForm";
import { HostedFaq } from "../components/HostedFaq";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { SplitCostBox } from "../components/SplitCostBox";

/**
 * Group Cruises (DESIGN-DIRECTION-CORRECTED-2026-12-19.md) — this page
 * replaces the in-site flagship product page. It carries the hosted
 * sailing band content, explains what a hosted group cruise is, and
 * sends readers to SMECruise.com for that product's details and
 * booking. It is one of the party cruise's own surfaces, so the $88
 * Entertainment & Event Fee is described here — exactly per the
 * settled rules: private parties/events only, separate from the
 * Carnival fare, never described as holding a cabin, and never called
 * "non-refundable" in sales copy like this page (that term is
 * disclosed before payment on the Fee Disclosures page, the Terms, and
 * this sailing's Reserve step). The booked count is the public count
 * (true + 55), identical everywhere the product's count is shown.
 */
export function GroupCruisesPage() {
  const s = FLAGSHIP_SAILING;

  return (
    <>
      <p className="eyebrow">Group cruises</p>
      <h1>Group Cruises, Hosted by Sam Mac</h1>
      <p className="lede">
        A hosted group cruise is a sailing where one host brings the people and the parties:
        your group books cabins on the same ship, gathers for private events across the weekend,
        and still gets every bit of the cruise itself. It is what {AGENCY.eventsBrand} has done
        for years — and it is the trip this agency was built around.
      </p>
      <p>
        Planning your own group — a reunion, a church trip, a milestone birthday? Sam holds the
        cabin block, tracks every traveler&rsquo;s deposit, and keeps the whole group straight.
        Start with the form at the bottom of this page.
      </p>

      <section className="hosted-band" aria-label="The hosted sailing">
        <p className="eyebrow">Hosted by Sam Mac</p>
        <h2>The {s.title}</h2>
        <p className="hosted-facts">
          {s.ship} · {formatLongDate(s.departDate)} – {formatLongDate(s.returnDate)} · {s.nights}{" "}
          nights · {s.departurePort} to {s.portsOfCall.join(", ")}
        </p>
        <p className="booked-count">{publicBookedCount()} people are already booked.</p>
        <PlaceholderImage label={`${s.ship} sailing the Western Caribbean`} />
        <p>
          Private parties and events across the weekend, for our group only — the theme nights,
          the music, and the people are the reason this sailing exists.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={SMECRUISE_URL}>
            Details &amp; booking at SMECruise.com
          </a>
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

      <section aria-label="What the event fee covers">
        <p className="eyebrow">The two costs, kept separate</p>
        <h2>What you pay — and what each part is</h2>
        <SplitCostBox />
      </section>

      <section aria-label="Cabins">
        <p className="eyebrow">Cabins</p>
        <h2>Cabin options on this sailing</h2>
        {s.cabinCategories.map((c) => (
          <article key={c.name} className="cabin-category">
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <p className="cabin-price-note">Price confirmed by your agent</p>
          </article>
        ))}
      </section>

      <section aria-label="How booking this sailing works">
        <p className="eyebrow">How booking works</p>
        <h2>Reserve now, pay the balance later</h2>
        <ol className="steps-list">
          <li>
            <strong>Reserve with a deposit.</strong>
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
              line&rsquo;s official confirmation follows. Full details and booking live at{" "}
              <a href={SMECRUISE_URL}>SMECruise.com</a>.
            </p>
          </li>
        </ol>
      </section>

      <section className="faq" aria-label="Hosted sailing questions">
        <p className="eyebrow">Questions</p>
        <h2>About the hosted sailing</h2>
        <HostedFaq />
      </section>

      <section className="guide-close" aria-label="Plan a group cruise">
        <h2>Plan a group cruise with Sam</h2>
        <p className="lede">
          The form is filled in for the hosted sailing — or change it to your own group&rsquo;s
          trip and Sam will shape it.
        </p>
        <ConversationForm topic={`${s.title} (hosted group sailing)`} hostedSailing />
      </section>
    </>
  );
}
