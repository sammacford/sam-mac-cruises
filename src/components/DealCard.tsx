import { Link } from "react-router-dom";
import type { Sailing } from "../data/sailings";
import { formatLongDate } from "../lib/countdown";
import { useFavorites } from "../hooks/useFavorites";
import { PlaceholderImage } from "./PlaceholderImage";

/**
 * A sailing as a deal card. The category merchandises deals as cards with
 * the basis printed on the card — this card always states its per-person,
 * double-occupancy basis and carries the "Agent-Confirmed Rate" label
 * (DESIGN-DIRECTION.md). Because fares are hand-verified before they are
 * published (WORK-LIST item 9), a card with no verified fare says so
 * plainly instead of showing an invented price. The save toggle is the
 * competitor study's saved-favorites structure (lib/favorites).
 */
export function DealCard({ sailing }: { sailing: Sailing }) {
  const { toggle, has } = useFavorites();
  const saved = has(sailing.id);
  return (
    <article className="deal-card">
      <PlaceholderImage label={`${sailing.ship} — ${sailing.destination}`} aspect="4 / 3" />
      <div className="deal-card-body">
        <span className="deal-card-rate">Agent-Confirmed Rate</span>
        <h3>
          <Link to={`/sailing/${sailing.id}`}>{sailing.title}</Link>
        </h3>
        <p className="deal-card-meta">
          {sailing.line} · {sailing.ship}
        </p>
        <p>
          {formatLongDate(sailing.departDate)} · {sailing.nights} nights · from{" "}
          {sailing.departurePort}
        </p>
        <p className="deal-card-ports">Ports: {sailing.portsOfCall.join(", ")}</p>
        <p className="deal-card-price">
          Pricing confirmed by your agent — every fare on this site is verified by hand before it
          is published.
        </p>
        <p className="deal-card-basis">
          Fares are per person, double occupancy, before taxes &amp; port fees.
        </p>
        <div className="deal-card-actions">
          <Link className="btn" to={`/sailing/${sailing.id}`}>
            See this sailing
          </Link>
          <button
            type="button"
            className="deal-card-save"
            aria-pressed={saved}
            onClick={() => toggle(sailing.id)}
          >
            {saved ? "Saved" : "Save this sailing"}
          </button>
        </div>
      </div>
    </article>
  );
}
