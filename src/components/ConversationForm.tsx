import { useState } from "react";
import { ENTERTAINMENT_FEE } from "../data/site";
import { formatUSD } from "../lib/pricing";

/**
 * The conversation starter (DESIGN-DIRECTION-CORRECTED-2026-12-19.md,
 * decision 3): "Tell me where you want to go." Short, all fields
 * optional except contact. Every browse card and guide page pre-fills
 * the trip field with its topic — a visitor's selections are never
 * re-asked.
 *
 * It is also the Talk-to-It Planner's quiet fallback ("Prefer a
 * form?"). Delivery wiring lands with the launch build; until then
 * submitting honestly says the form is being connected (the site's
 * standing pattern) and gives the visitor a request reference number
 * to mention when they reach us.
 */
export function ConversationForm({
  topic = "",
  hostedSailing = false,
}: {
  /** Pre-filled "where / what kind of trip" — set by the card or guide the visitor came from. */
  topic?: string;
  /** True when the request is about Sam's hosted group sailing — shows the settled fee-understanding checkbox. */
  hostedSailing?: boolean;
}) {
  const [reference, setReference] = useState<string | null>(null);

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
      className="conversation-form"
      onSubmit={(e) => {
        e.preventDefault();
        setReference(`SMC-${Math.floor(100000 + Math.random() * 900000)}`);
      }}
    >
      <label>
        Where do you want to go — or what kind of trip?
        <input
          name="trip"
          defaultValue={topic}
          placeholder="Alaska next summer, a Caribbean birthday trip, my first cruise…"
        />
      </label>
      <label>
        Rough timing
        <input name="timing" placeholder="Spring break, next fall, no date yet…" />
      </label>
      <label>
        Who&rsquo;s traveling?
        <input name="party" placeholder="Two adults, family of five, our whole church group…" />
      </label>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email or phone
        <input name="replyTo" required autoComplete="email" />
      </label>
      <label>
        How should Sam reply?
        <select name="replyPreference" defaultValue="Text me">
          <option>Text me</option>
          <option>Call me</option>
          <option>Email me</option>
        </select>
      </label>
      {hostedSailing && (
        <label className="fee-check">
          <input type="checkbox" required name="feeUnderstanding" />
          <span>
            I understand the {formatUSD(ENTERTAINMENT_FEE.amount)} Entertainment &amp; Event Fee
            covers private events only and is separate from the Carnival cabin fare.
          </span>
        </label>
      )}
      <button type="submit" className="btn btn-primary">
        Send my request
      </button>
    </form>
  );
}
