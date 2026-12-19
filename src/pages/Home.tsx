import { useState } from "react";
import { Link } from "react-router-dom";
import { CURATED_SAILINGS, FLAGSHIP_SAILING } from "../data/sailings";
import { AGENCY, TESTIMONIALS, publicBookedCount } from "../data/site";
import { formatLongDate } from "../lib/countdown";
import { CabinCards } from "../components/CabinCards";
import { DealCard } from "../components/DealCard";
import { Faq } from "../components/Faq";
import { MessageForm, type IntakeValues } from "../components/MessageForm";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { ReservationCard } from "../components/ReservationCard";
import { SearchBar } from "../components/SearchBar";
import { SplitCostBox } from "../components/SplitCostBox";
import { TrustRow } from "../components/TrustRow";

/**
 * Homepage in the merged design direction's order (DESIGN-DIRECTION.md):
 * flagship hero with Claude's reservation card → 3-point trust strip →
 * flagship module (quick facts + split-cost transparency box) → cabin
 * choice cards → how booking works → Meet Sam → curated sailings shelf →
 * FAQ → message form. No fake search bar, no countdown, no invented
 * scarcity. The honest browse filter for the curated list lives in the
 * shelf section, where what it searches is visible on the page.
 */

const SAILING_CATEGORIES = [
  {
    name: "Galveston Weekend Getaways",
    description:
      "Short sailings out of Galveston — the easy first cruise, or a quick weekend at sea with your favorite people.",
  },
  {
    name: "Adults-Focused Caribbean",
    description:
      "Western and Eastern Caribbean sailings picked for grown folks: good food, good music, and time to actually relax.",
  },
  {
    name: "Couples & Milestone Cruises",
    description:
      "Anniversaries, birthdays, and honeymoons at sea — tell us the occasion and we will build the trip around it.",
  },
  {
    name: "Group & Family Reunions",
    description:
      "Reunions, church groups, and celebrations with cabins together and one agent keeping the whole group straight.",
  },
] as const;

const BOOKING_STEPS = [
  {
    title: "Start your reservation",
    body: "Pick your sailing and travelers and send the message form. It takes a minute, and nothing is charged.",
  },
  {
    title: "Get your total in writing",
    body: "Sam confirms your fare with the cruise line and sends your itemized total — fare, taxes & port fees, and any fee — before you pay anything.",
  },
  {
    title: "Reserve with a deposit",
    body: "You pay the deposit through the cruise line's process, with your final-payment date stated up front. The balance comes later, on the date you already know.",
  },
  {
    title: "Sam finishes your booking",
    body: "Your named agent completes the reservation personally, and the cruise line's official confirmation follows. Questions later? Same person.",
  },
] as const;

export function HomePage() {
  const s = FLAGSHIP_SAILING;
  const [intake, setIntake] = useState<IntakeValues>({
    sailingId: s.id,
    travelers: 2,
    cabin: "",
  });
  const [intakeKey, setIntakeKey] = useState(0);

  const prefillAndScroll = (next: Partial<IntakeValues>) => {
    setIntake((current) => ({ ...current, ...next }));
    setIntakeKey((k) => k + 1);
    try {
      document.getElementById("message")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      /* scrolling is an enhancement; the form is one section away */
    }
  };

  return (
    <>
      <section className="hero">
        <PlaceholderImage label="Carnival Horizon at sea at golden hour" />
        <div className="hero-body">
          <p className="eyebrow">
            {AGENCY.homeBase} · Hosted group sailing · {AGENCY.eventsBrand}
          </p>
          <h1>{s.title}</h1>
          <p className="hero-facts">
            {s.ship} · {formatLongDate(s.departDate)} – {formatLongDate(s.returnDate)} ·{" "}
            {s.nights} nights · {s.departurePort} to {s.portsOfCall.join(", ")} — private parties
            and events all weekend, for our group only.
          </p>
          <ReservationCard
            onStart={(sailingId, travelers) => prefillAndScroll({ sailingId, travelers })}
          />
          <p className="booked-count">{publicBookedCount()} people are already booked.</p>
        </div>
      </section>

      <TrustRow />

      <section className="flagship-module" aria-label="The flagship sailing">
        <p className="eyebrow">Our flagship sailing</p>
        <h2>The {s.title}</h2>
        <p className="lede">
          This is the sailing {AGENCY.name} was built around: Sam Mac Entertainment&rsquo;s own
          hosted party cruise, booked personally by the man hosting it.
        </p>
        <dl className="facts-grid">
          <div className="fact">
            <dt>Dates</dt>
            <dd>Sep 16–20, 2027</dd>
          </div>
          <div className="fact">
            <dt>Ship</dt>
            <dd>{s.ship}</dd>
          </div>
          <div className="fact">
            <dt>Route</dt>
            <dd>Galveston → Cozumel</dd>
          </div>
          <div className="fact">
            <dt>Host</dt>
            <dd>{AGENCY.eventsBrand}</dd>
          </div>
        </dl>
        <SplitCostBox />
        <p>
          <Link className="btn" to="/houston-party-cruise-2027">
            See the full flagship page
          </Link>
        </p>
      </section>

      <section className="cabins" aria-label="Choose your cabin">
        <p className="eyebrow">Cabins</p>
        <h2>Choose your cabin</h2>
        <p className="lede">
          Four ways to sail, one honest rule: the price on your cabin is confirmed by your agent
          and itemized in writing before you pay.
        </p>
        <CabinCards onChoose={(cabin) => prefillAndScroll({ cabin })} />
      </section>

      <section className="how-it-works" aria-label="How booking works">
        <p className="eyebrow">How booking works</p>
        <h2>Four steps, no surprises</h2>
        <ol className="steps-list">
          {BOOKING_STEPS.map((step) => (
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
            <p className="eyebrow">Meet your agent</p>
            <h2>Plan your cruise with Sam Mac.</h2>
            <p>
              I&rsquo;m Sam Mac Ford. I run {AGENCY.eventsBrand} here in Houston, and my talent —
              I&rsquo;ve always said it plain — is bringing people together. For years I&rsquo;ve
              put on the events and group trips this city shows up for, including the Houston
              Party Cruise.
            </p>
            <p>
              {AGENCY.name} is that same work, grown into an agency. When you book here, you book
              with me: I confirm your price myself, I finish your reservation myself, and the
              person you message later is the same person who booked you.
            </p>
            <div className="honest-box">
              <h3>Straight talk, before you book</h3>
              <p>
                {AGENCY.name} is a new agency, and we don&rsquo;t hold industry accreditations
                yet. You won&rsquo;t see badges on this site that we haven&rsquo;t earned — when
                we hold them, they&rsquo;ll be here, and only then.
              </p>
              <p>
                Your cruise fare and deposit are paid through the cruise line&rsquo;s own process
                — the cruise line holds your booking. The only money {AGENCY.name} itself is
                responsible for is the $88 Entertainment &amp; Event Fee on hosted sailings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="shelf" aria-label="Curated sailings">
        <p className="eyebrow">Curated sailings</p>
        <h2>More ways to sail</h2>
        <p className="lede">
          A short list, kept on purpose. Every sailing here is verified by hand; every category
          below is priced by hand on request. Nothing on this page is a made-up fare.
        </p>
        <SearchBar />
        <div className="deal-grid">
          {CURATED_SAILINGS.map((sailing) => (
            <DealCard key={sailing.id} sailing={sailing} />
          ))}
          {SAILING_CATEGORIES.map((category) => (
            <article key={category.name} className="category-card">
              <span className="deal-card-rate">Agent-Confirmed Rate</span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <Link className="btn" to={`/contact?sailing=${s.id}`}>
                Ask about this sailing
              </Link>
            </article>
          ))}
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

      <section className="message" id="message" aria-label="Send a message">
        <p className="eyebrow">Message us</p>
        <h2>Tell Sam where you want to go</h2>
        <p className="lede">
          Every message gets a reply within one business day — from the person who will book your
          cruise.
        </p>
        <MessageForm key={intakeKey} initialValues={intake} />
      </section>
    </>
  );
}
