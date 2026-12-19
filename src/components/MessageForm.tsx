import { useState } from "react";
import { CURATED_SAILINGS, FLAGSHIP_SAILING } from "../data/sailings";
import { RECOMMEND_OPTION } from "./CabinCards";

export interface IntakeValues {
  sailingId: string;
  travelers: number;
  cabin: string;
}

const CABIN_OPTIONS = [
  "",
  ...FLAGSHIP_SAILING.cabinCategories.map((c) => c.name),
  RECOMMEND_OPTION,
];

/**
 * The quote-first concierge intake (DESIGN-DIRECTION.md): sailing
 * pre-filled from wherever the visitor started, travelers, cabin
 * preference, and — when the flagship is selected — Gemini's
 * fee-understanding checkbox, which states the settled fee wording.
 *
 * Delivery wiring lands with the launch build; until then submitting
 * honestly says the form is being connected (the Contact page's standing
 * pattern) and gives the visitor a request reference number to mention
 * when they reach us (ChatGPT's adopted extra).
 */
export function MessageForm({ initialValues }: { initialValues?: Partial<IntakeValues> }) {
  const [sailingId, setSailingId] = useState(initialValues?.sailingId ?? FLAGSHIP_SAILING.id);
  const [travelers, setTravelers] = useState(initialValues?.travelers ?? 2);
  const [cabin, setCabin] = useState(initialValues?.cabin ?? "");
  const [reference, setReference] = useState<string | null>(null);

  const isFlagship = sailingId === FLAGSHIP_SAILING.id;

  if (reference) {
    return (
      <div className="form-status" role="status">
        <p>
          <strong>Thank you — we have your details ready to send.</strong>
        </p>
        <p>
          This form is still being connected, so nothing has been sent yet and we don&rsquo;t want
          to lose you. Your request reference is <span className="reference">{reference}</span> —
          mention it when you reach us and we will pick up right where you left off.
        </p>
      </div>
    );
  }

  return (
    <form
      className="message-form"
      onSubmit={(e) => {
        e.preventDefault();
        setReference(`SMC-${Math.floor(100000 + Math.random() * 900000)}`);
      }}
    >
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Phone or email
        <input name="replyTo" required autoComplete="tel" />
      </label>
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
      <label>
        Travelers
        <select value={travelers} onChange={(e) => setTravelers(Number(e.target.value))}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>
              {n} traveler{n === 1 ? "" : "s"}
            </option>
          ))}
        </select>
      </label>
      <label>
        Cabin preference
        <select value={cabin} onChange={(e) => setCabin(e.target.value)}>
          {CABIN_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === "" ? "No preference yet" : option}
            </option>
          ))}
        </select>
      </label>
      {isFlagship && (
        <label className="fee-check">
          <input type="checkbox" required name="feeUnderstanding" />
          <span>
            I understand the $88 Entertainment &amp; Event Fee covers private events only and is
            separate from the Carnival cabin fare.
          </span>
        </label>
      )}
      <label>
        Anything Sam should know?
        <textarea name="message" rows={5} />
      </label>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
    </form>
  );
}
