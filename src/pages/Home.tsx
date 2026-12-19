import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CRUISE_LINES,
  DESTINATIONS,
  EXPERIENCES,
  type CruiseLineGuide,
  type DestinationGuide,
  type ExperienceGuide,
} from "../data/guides";
import { FLAGSHIP_SAILING } from "../data/sailings";
import {
  AGENCY,
  HOST_AGENCY,
  SMECRUISE_URL,
  TESTIMONIALS,
  WHY_BOOK_WITH_SAM,
  publicBookedCount,
} from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { ConversationForm } from "../components/ConversationForm";
import { Faq } from "../components/Faq";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { TalkPlanner } from "../components/TalkPlanner";
import { TrustRow } from "../components/TrustRow";

/**
 * Homepage in the CORRECTED direction's order
 * (DESIGN-DIRECTION-CORRECTED-2026-12-19.md): split hero (cruise
 * photography leads, Sam's portrait + advisor intro inside the hero) →
 * trust strip → Talk-to-It Planner (the primary Plan My Cruise
 * experience) with the conversation form as its quiet fallback →
 * browse by cruise line → browse by destination → browse by
 * experience → why book with Sam → how it works (3 steps) → Meet Sam →
 * ONE featured hosted sailing band → FAQ → closing CTA. The 2027
 * Houston Party Cruise is a featured band, never the centerpiece.
 * No fake search, no fares, no countdowns, no invented proof.
 */

const HOW_IT_WORKS = [
  {
    title: "Tell Sam what you're dreaming of",
    body: "Talk to the planner, send the form, call, or message — where you want to go, when, and who's coming. Two minutes, nothing charged.",
  },
  {
    title: "Sam shapes your options",
    body: "Sam checks the real sailings across the lines and confirms your pricing in writing — the all-in total, itemized, before you pay a dollar.",
  },
  {
    title: "You book — and Sam stays with you",
    body: "Your deposit is processed directly with the cruise line. Sam finishes the booking, watches the details, and stays with you until you're home.",
  },
] as const;

export function HomePage() {
  const s = FLAGSHIP_SAILING;
  const [topic, setTopic] = useState("");
  const [formKey, setFormKey] = useState(0);

  const prefillAndScroll = (nextTopic: string) => {
    setTopic(nextTopic);
    setFormKey((k) => k + 1);
    try {
      document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      /* scrolling is an enhancement; the planner is one section away */
    }
  };

  const lineCard = (line: CruiseLineGuide) => (
    <article key={line.slug} className="browse-card">
      <span className="best-for">{line.bestFor}</span>
      <h3>{line.name}</h3>
      <p>{line.cardLine}</p>
      <div className="browse-card-actions">
        <button type="button" className="btn" onClick={() => prefillAndScroll(line.topic)}>
          Request {line.shortName} pricing
        </button>
        <Link className="browse-guide-link" to={`/cruise-lines/${line.slug}`}>
          Explore {line.shortName}
        </Link>
      </div>
    </article>
  );

  const destinationCard = (d: DestinationGuide) => (
    <article key={d.slug} className="browse-card">
      <h3>{d.name}</h3>
      <p>{d.cardLine}</p>
      <dl className="cue-list">
        <div>
          <dt>Best months</dt>
          <dd>{d.bestMonths}</dd>
        </div>
        <div>
          <dt>Typical trips</dt>
          <dd>{d.typicalTrips}</dd>
        </div>
        <div>
          <dt>Sails from</dt>
          <dd>{d.sailsFrom}</dd>
        </div>
      </dl>
      <div className="browse-card-actions">
        <button type="button" className="btn" onClick={() => prefillAndScroll(d.topic)}>
          Plan a {d.name} cruise
        </button>
        <Link className="browse-guide-link" to={`/destinations/${d.slug}`}>
          Explore {d.name}
        </Link>
      </div>
    </article>
  );

  const experienceCard = (e: ExperienceGuide) => (
    <article key={e.slug} className="browse-card">
      <span className="best-for">{e.bestFor}</span>
      <h3>{e.name}</h3>
      <p>{e.cardLine}</p>
      <div className="browse-card-actions">
        <button type="button" className="btn" onClick={() => prefillAndScroll(e.topic)}>
          Plan it with Sam
        </button>
        <Link className="browse-guide-link" to={`/experiences/${e.slug}`}>
          Explore {e.name}
        </Link>
      </div>
    </article>
  );

  return (
    <>
      <section className="hero hero-split">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Full-service cruise agency · {AGENCY.homeBase}</p>
            <h1>Any Cruise. Any Destination. One Trusted Advisor.</h1>
            <p className="hero-facts">
              Carnival, Royal Caribbean, Norwegian, Celebrity, Princess, MSC, Disney, Virgin
              Voyages and more — every fare, cabin and perk confirmed in writing by Sam Mac.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/reserve">
                Plan My Cruise
              </Link>
              <a className="btn btn-outline-light" href={AGENCY.phoneHref}>
                Call {AGENCY.phoneDisplay}
              </a>
            </div>
            <div className="advisor-intro">
              <PlaceholderImage label="Sam Mac Ford — your advisor" aspect="1 / 1" />
              <p>
                <strong>Your advisor: Sam Mac Ford.</strong> One named agent shops every line for
                your trip — and confirms the all-in price in writing before you pay.
              </p>
            </div>
          </div>
          <div className="hero-photo">
            <PlaceholderImage
              label="A cruise ship sailing turquoise water at golden hour"
              aspect="4 / 3"
            />
          </div>
        </div>
      </section>

      <TrustRow />

      <section className="plan" id="plan" aria-label="Plan my cruise">
        <p className="eyebrow">Start here</p>
        <h2>Tell me where you want to go</h2>
        <p className="lede">
          Talk to Sam&rsquo;s cruise planner — say where you want to go, when, who&rsquo;s
          traveling, and what you want to spend, and it will show you real options from the
          sailings Sam has verified. Nothing here invents a price: Sam confirms the exact all-in
          total in writing before you pay.
        </p>
        <TalkPlanner />
        <div className="form-fallback">
          <h3>Prefer a form?</h3>
          <ConversationForm key={formKey} topic={topic} />
        </div>
      </section>

      <section className="browse" aria-label="Browse by cruise line">
        <p className="eyebrow">Browse</p>
        <h2>Browse by Cruise Line</h2>
        <p className="lede">
          Every major line, one advisor. Pick a line to read its guide, or ask for its pricing —
          the request form by the planner is filled in for you.
        </p>
        <div className="browse-grid">{CRUISE_LINES.map(lineCard)}</div>
      </section>

      <section className="browse" aria-label="Browse by destination">
        <p className="eyebrow">Browse</p>
        <h2>Browse by Destination</h2>
        <p className="lede">
          Start from the place. Honest planning cues on every card — best months, typical trip
          lengths, where sailings leave from — and never a teaser price.
        </p>
        <div className="browse-grid">{DESTINATIONS.map(destinationCard)}</div>
      </section>

      <section className="browse" aria-label="Browse by experience">
        <p className="eyebrow">Browse</p>
        <h2>Browse by Experience</h2>
        <p className="lede">
          Start from the trip you want to feel — family chaos, grown-folks quiet, or the top deck
          of cruising.
        </p>
        <div className="browse-grid">{EXPERIENCES.map(experienceCard)}</div>
      </section>

      <section className="why-book" aria-label="Why book with Sam">
        <p className="eyebrow">The difference</p>
        <h2>Why book with Sam</h2>
        <p className="lede">
          Book direct and you get one cruise line&rsquo;s website. Book with a big warehouse and
          you get a call center. Book here and you get every line shopped by one person who knows
          your name.
        </p>
        <div className="why-grid">
          {WHY_BOOK_WITH_SAM.map((point) => (
            <article key={point.title} className="why-point">
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="how-it-works" aria-label="How it works">
        <p className="eyebrow">How it works</p>
        <h2>Three steps, no surprises</h2>
        <ol className="steps-list steps-three">
          {HOW_IT_WORKS.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="meet-sam" aria-label="Meet Sam">
        <div className="meet-sam-inner">
          <PlaceholderImage label="Sam Mac Ford — a natural-light portrait" aspect="4 / 5" />
          <div>
            <p className="eyebrow">Meet Sam</p>
            <h2>The advisor behind the agency</h2>
            <p>
              I&rsquo;m Sam Mac Ford. I run {AGENCY.eventsBrand} here in Houston, and my talent —
              I&rsquo;ve always said it plain — is bringing people together. For years I&rsquo;ve
              put on the events and group trips this city shows up for, including the Houston
              Party Cruise.
            </p>
            <p>
              {AGENCY.name} is that same work, grown into a full-service agency. When you book
              here, you book with me: I shop every major line for your trip, I confirm your price
              myself, and the person you message later is the same person who booked you.
            </p>
            <div className="credentials-box">
              <h3>How this agency is credentialed</h3>
              <p>{HOST_AGENCY.membershipLine}</p>
              <p>{HOST_AGENCY.depositLine}</p>
              <p>{HOST_AGENCY.writtenConfirmationLine}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hosted-band" aria-label="Featured hosted sailing">
        <p className="eyebrow">Hosted by Sam Mac</p>
        <h2>Featured hosted sailing: the {s.title}</h2>
        <p className="hosted-facts">
          {formatLongDate(s.departDate)} – {formatLongDate(s.returnDate)} · {s.ship} ·{" "}
          {s.departurePort} to {s.portsOfCall.join(", ")} — Sam&rsquo;s own group sailing, with
          private parties and events all weekend for the group.
        </p>
        <p className="booked-count">{publicBookedCount()} people are already booked.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={SMECRUISE_URL}>
            Details &amp; booking at SMECruise.com
          </a>
          <Link className="btn btn-outline-light" to="/group-cruises">
            About group cruises
          </Link>
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="testimonials" aria-label="What our travelers say">
          <h2>What our travelers say</h2>
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.name}>
              <p>{t.quote}</p>
              <cite>
                {t.name} — {t.detail}
              </cite>
            </blockquote>
          ))}
        </section>
      )}

      <section className="faq" aria-label="Frequently asked questions">
        <p className="eyebrow">Questions</p>
        <h2>Before you ask</h2>
        <Faq />
      </section>

      <section className="closing-cta" aria-label="Plan my cruise">
        <p className="eyebrow">Ready when you are</p>
        <h2>Tell me where you want to go</h2>
        <p className="lede">
          Every request gets a reply within one business day — from the person who will book your
          cruise.
        </p>
        <ConversationForm key={`closing-${formKey}`} topic={topic} />
      </section>
    </>
  );
}
