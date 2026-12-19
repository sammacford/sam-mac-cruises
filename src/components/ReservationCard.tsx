import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CURATED_SAILINGS, FLAGSHIP_SAILING } from "../data/sailings";

/**
 * Claude's hero reservation card (DESIGN-DIRECTION.md decision 3): the
 * sailing pre-selected, a travelers stepper defaulting to 2, and one
 * button — "Start my reservation". It starts the quote-first intake
 * without ever implying live availability: where a price would sit, the
 * card says in the same large type, "Your total, confirmed in writing
 * before you pay."
 *
 * With an `onStart` handler (the homepage), starting scrolls to the
 * page's message form with the choices pre-filled. Without one, it routes
 * to the contact page carrying the same pre-fill.
 */
export function ReservationCard({
  onStart,
}: {
  onStart?: (sailingId: string, travelers: number) => void;
}) {
  const navigate = useNavigate();
  const [sailingId, setSailingId] = useState(FLAGSHIP_SAILING.id);
  const [travelers, setTravelers] = useState(2);

  return (
    <form
      className="reservation-card"
      aria-label="Start your reservation"
      onSubmit={(e) => {
        e.preventDefault();
        if (onStart) {
          onStart(sailingId, travelers);
        } else {
          navigate(`/contact?sailing=${encodeURIComponent(sailingId)}&travelers=${travelers}`);
        }
      }}
    >
      <h2>Start your reservation</h2>
      <label>
        Sailing
        <select value={sailingId} onChange={(e) => setSailingId(e.target.value)}>
          {CURATED_SAILINGS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title} — {s.ship}
            </option>
          ))}
        </select>
      </label>
      <div>
        <span id="travelers-label" style={{ fontWeight: 600, fontSize: "0.98rem" }}>
          Travelers
        </span>
        <div className="stepper" role="group" aria-labelledby="travelers-label">
          <button
            type="button"
            aria-label="One fewer traveler"
            disabled={travelers <= 1}
            onClick={() => setTravelers((n) => Math.max(1, n - 1))}
          >
            −
          </button>
          <span className="stepper-value" aria-live="polite">
            {travelers} traveler{travelers === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            aria-label="One more traveler"
            disabled={travelers >= 12}
            onClick={() => setTravelers((n) => Math.min(12, n + 1))}
          >
            +
          </button>
        </div>
      </div>
      <button type="submit" className="btn btn-primary">
        Start my reservation
      </button>
      <p className="price-line">Your total, confirmed in writing before you pay</p>
      <p className="reservation-note">
        No payment is taken on this site. Sam confirms your itemized total first — then you decide.
      </p>
    </form>
  );
}
