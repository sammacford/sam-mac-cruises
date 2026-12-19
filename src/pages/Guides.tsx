import { Link, useParams } from "react-router-dom";
import {
  CRUISE_LINES,
  DESTINATIONS,
  EXPERIENCES,
  getDestinationGuide,
  getExperienceGuide,
  getLineGuide,
  type GuideSection,
} from "../data/guides";
import { ConversationForm } from "../components/ConversationForm";
import { PlaceholderImage } from "../components/PlaceholderImage";

/**
 * Guide pages (DESIGN-DIRECTION-CORRECTED-2026-12-19.md): one per
 * cruise line, destination, and experience — honest general content in
 * the site's data-driven pattern, each ending in the conversation form
 * pre-filled with that topic. Index pages list them. No prices, no
 * fares, no availability claims anywhere in a guide.
 */

function GuideSections({ sections }: { sections: GuideSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} aria-label={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </>
  );
}

function GuideClose({ topic, label }: { topic: string; label: string }) {
  return (
    <section className="guide-close" aria-label="Plan this with Sam">
      <h2>Plan this with Sam</h2>
      <p className="lede">
        The form is already filled in with {label} — add your timing and your name, and Sam
        replies in writing with real options and confirmed pricing.
      </p>
      <ConversationForm topic={topic} />
    </section>
  );
}

function NotFound({ what }: { what: string }) {
  return (
    <>
      <h1>We couldn&rsquo;t find that {what} guide</h1>
      <p>
        <Link to="/">Back to the homepage</Link> or <Link to="/contact">send a message</Link> —
        Sam will point you the right way.
      </p>
    </>
  );
}

export function CruiseLinesIndexPage() {
  return (
    <>
      <h1>Cruise Lines</h1>
      <p className="lede">
        Every major line, honestly compared — personality, who it suits, and where it sails. One
        advisor books them all.
      </p>
      <div className="browse-grid">
        {CRUISE_LINES.map((line) => (
          <article key={line.slug} className="browse-card">
            <span className="best-for">{line.bestFor}</span>
            <h3>{line.name}</h3>
            <p>{line.cardLine}</p>
            <div className="browse-card-actions">
              <Link className="btn" to={`/cruise-lines/${line.slug}`}>
                Explore {line.shortName}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function LineGuidePage() {
  const { slug } = useParams();
  const guide = slug ? getLineGuide(slug) : undefined;
  if (!guide) return <NotFound what="cruise line" />;
  return (
    <>
      <p className="eyebrow">Cruise line guide</p>
      <h1>{guide.name}</h1>
      <p className="lede">{guide.cardLine}</p>
      <PlaceholderImage label={guide.imageLabel} />
      <p>{guide.intro}</p>
      <GuideSections sections={guide.sections} />
      <GuideClose topic={guide.topic} label={guide.name} />
    </>
  );
}

export function DestinationsIndexPage() {
  return (
    <>
      <h1>Destinations</h1>
      <p className="lede">
        Start from the place — best months, typical trips, and what to expect, with no teaser
        prices anywhere.
      </p>
      <div className="browse-grid">
        {DESTINATIONS.map((d) => (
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
              <Link className="btn" to={`/destinations/${d.slug}`}>
                Explore {d.name}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function DestinationGuidePage() {
  const { slug } = useParams();
  const guide = slug ? getDestinationGuide(slug) : undefined;
  if (!guide) return <NotFound what="destination" />;
  return (
    <>
      <p className="eyebrow">Destination guide</p>
      <h1>{guide.name}</h1>
      <p className="lede">{guide.cardLine}</p>
      <PlaceholderImage label={guide.imageLabel} />
      <dl className="cue-list cue-list-wide">
        <div>
          <dt>Best months</dt>
          <dd>{guide.bestMonths}</dd>
        </div>
        <div>
          <dt>Typical trips</dt>
          <dd>{guide.typicalTrips}</dd>
        </div>
        <div>
          <dt>Sails from</dt>
          <dd>{guide.sailsFrom}</dd>
        </div>
      </dl>
      <p>{guide.intro}</p>
      <GuideSections sections={guide.sections} />
      <GuideClose topic={guide.topic} label={guide.name} />
    </>
  );
}

export function ExperiencesIndexPage() {
  return (
    <>
      <h1>Cruise Experiences</h1>
      <p className="lede">
        Start from the trip you want to feel — then let Sam match the line, the ship, and the
        sailing to it.
      </p>
      <div className="browse-grid">
        {EXPERIENCES.map((e) => (
          <article key={e.slug} className="browse-card">
            <span className="best-for">{e.bestFor}</span>
            <h3>{e.name}</h3>
            <p>{e.cardLine}</p>
            <div className="browse-card-actions">
              <Link className="btn" to={`/experiences/${e.slug}`}>
                Explore {e.name}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function ExperienceGuidePage() {
  const { slug } = useParams();
  const guide = slug ? getExperienceGuide(slug) : undefined;
  if (!guide) return <NotFound what="experience" />;
  return (
    <>
      <p className="eyebrow">Experience guide</p>
      <h1>{guide.name}</h1>
      <p className="lede">{guide.cardLine}</p>
      <PlaceholderImage label={guide.imageLabel} />
      <p>{guide.intro}</p>
      <GuideSections sections={guide.sections} />
      <GuideClose topic={guide.topic} label={guide.name} />
    </>
  );
}
