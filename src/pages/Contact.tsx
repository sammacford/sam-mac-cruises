import { useState } from "react";
import { AGENCY } from "../data/site";

/**
 * Contact (WORK-LIST item 12): the message form up front and a
 * response-time promise the agency keeps. No phone number appears on this
 * site (Sam's Dec 18, 2026 NO-PHONE rule). The form's delivery wiring
 * lands with the launch build; until then submitting it honestly says so
 * instead of pretending a message was sent.
 */
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <h1>Contact {AGENCY.name}</h1>
      <p>
        We answer during business hours, and every message gets a reply within one business day —
        that's a promise we keep, not a slogan.
      </p>

      {submitted ? (
        <p role="status">
          This form is being connected — please check back shortly so we don't miss you.
        </p>
      ) : (
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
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
            What are you dreaming about?
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit">Send message</button>
        </form>
      )}
    </>
  );
}
