import { useRef, useState } from "react";
import { CURATED_OPTIONS, OPTION_CONFIRMATION_LINE, type CruiseOption } from "../data/options";
import { formatLongDate } from "../lib/countdown";
import { matchOptions, parseBudget, parseTravelers, type PlannerMatch } from "../lib/planner";

/**
 * Sam's Talk-to-It Planner (Sam's order, Dec 19, 2026 — the primary
 * Plan My Cruise experience). Visitors talk by voice (where the
 * browser supports speech input) or type: where they want to go,
 * when, who's traveling, and how much they want to spend — and the
 * planner produces options from the curated catalog
 * (src/data/options.ts) and nothing else.
 *
 * Honesty architecture, pinned by tests:
 *  - options come only from the catalog; the planner never invents a
 *    price, sailing, date, or availability
 *  - every option card carries OPTION_CONFIRMATION_LINE
 *  - when nothing matches, the planner says so plainly and offers the
 *    handoff: the full request goes to Sam as a planner request —
 *    "Sam will source this personally and reply in writing"
 *  - no countdowns, no scarcity, nothing "selling out"
 *  - the request lands through the same honest not-yet-connected
 *    plumbing as the conversation form: a reference number, and a
 *    plain statement that nothing has been sent yet
 */

type Step = "destination" | "timing" | "travelers" | "budget" | "contact" | "done";

type TranscriptItem =
  | { kind: "planner"; text: string }
  | { kind: "visitor"; text: string }
  | { kind: "options"; matches: PlannerMatch[] };

const QUESTIONS: Record<Exclude<Step, "contact" | "done">, string> = {
  destination:
    "Tell me where you want to go — talk or type, either works. A place, a kind of trip, even just a feeling.",
  timing: "When are you thinking? A month, a season, or “no date yet” all work.",
  travelers: "Who's traveling? Just you, a couple, the whole family — a number is fine.",
  budget:
    "Last one: how much do you want to spend, all-in? A rough number helps me filter honestly — and I will never invent a fare to fit it.",
};

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  start: () => void;
  onresult: ((event: { results: { [index: number]: { [index: number]: { transcript: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function speechRecognitionCtor(): (new () => SpeechRecognitionLike) | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | (new () => SpeechRecognitionLike)
    | undefined;
}

function OptionCard({ option, notes }: { option: CruiseOption; notes: string[] }) {
  return (
    <article className="planner-option">
      <h4>{option.title}</h4>
      <p className="planner-option-meta">
        {option.line} · {option.ship}
      </p>
      <p>
        {formatLongDate(option.departDate)} – {formatLongDate(option.returnDate)} · {option.nights}{" "}
        nights · from {option.departurePort} · Ports: {option.portsOfCall.join(", ")}
      </p>
      <p>{option.summary}</p>
      {option.price.kind === "verified" ? (
        <p className="planner-option-price">
          Verified fare ${option.price.perPerson.toLocaleString()} — {option.price.basis}.{" "}
          {option.price.conditions} Verified {formatLongDate(option.price.verifiedDate)} · Source:{" "}
          {option.price.source}
        </p>
      ) : (
        <p className="planner-option-price">
          No fare is published for this sailing — Sam verifies its pricing by hand. Facts verified{" "}
          {formatLongDate(option.price.verifiedDate)} · Source: {option.price.source}
        </p>
      )}
      {notes.map((note) => (
        <p key={note} className="planner-option-note">
          {note}
        </p>
      ))}
      <p className="option-confirm">{OPTION_CONFIRMATION_LINE}</p>
    </article>
  );
}

export function TalkPlanner() {
  const [step, setStep] = useState<Step>("destination");
  const [transcript, setTranscript] = useState<TranscriptItem[]>([
    { kind: "planner", text: QUESTIONS.destination },
  ]);
  const [answers, setAnswers] = useState({ destination: "", timing: "", travelers: "", budget: "" });
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [hadMatch, setHadMatch] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const Ctor = speechRecognitionCtor();

  const say = (items: TranscriptItem[]) =>
    setTranscript((current) => [...current, ...items]);

  const answer = (raw: string) => {
    const text = raw.trim();
    if (!text || step === "contact" || step === "done") return;
    const next = { ...answers, [step]: text };
    setAnswers(next);
    setInput("");

    if (step === "destination") {
      say([
        { kind: "visitor", text },
        { kind: "planner", text: QUESTIONS.timing },
      ]);
      setStep("timing");
      return;
    }
    if (step === "timing") {
      say([
        { kind: "visitor", text },
        { kind: "planner", text: QUESTIONS.travelers },
      ]);
      setStep("travelers");
      return;
    }
    if (step === "travelers") {
      say([
        { kind: "visitor", text },
        { kind: "planner", text: QUESTIONS.budget },
      ]);
      setStep("budget");
      return;
    }

    // Budget answered — produce the options.
    const result = matchOptions(CURATED_OPTIONS, {
      destination: next.destination,
      timing: next.timing,
      travelers: parseTravelers(next.travelers),
      budgetTotal: parseBudget(next.budget),
    });
    setHadMatch(result.matches.length > 0);
    if (result.matches.length > 0) {
      say([
        { kind: "visitor", text },
        {
          kind: "planner",
          text: `Here's what I found in the sailings Sam has verified — ${result.matches.length} option${result.matches.length === 1 ? "" : "s"} for you:`,
        },
        { kind: "options", matches: result.matches },
        {
          kind: "planner",
          text: "Want Sam to work one of these — or source something else entirely? Leave your details and he'll take it from there.",
        },
      ]);
    } else {
      say([
        { kind: "visitor", text },
        {
          kind: "planner",
          text: "I don't have a verified sailing that matches that yet — and I won't make one up. Here's the better move: send me your details and Sam will source this personally and reply in writing, with real options and real prices.",
        },
      ]);
    }
    setStep("contact");
  };

  const startListening = () => {
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcriptText = event.results[0][0].transcript;
      setListening(false);
      answer(transcriptText);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  return (
    <div className="talk-planner">
      <div className="planner-transcript" aria-live="polite">
        {transcript.map((item, i) => {
          if (item.kind === "options") {
            return (
              <div key={i} className="planner-options">
                {item.matches.map((m) => (
                  <OptionCard key={m.option.id} option={m.option} notes={m.notes} />
                ))}
              </div>
            );
          }
          return (
            <p key={i} className={item.kind === "planner" ? "planner-msg" : "visitor-msg"}>
              {item.text}
            </p>
          );
        })}
      </div>

      {step !== "contact" && step !== "done" && (
        <form
          className="planner-input"
          onSubmit={(e) => {
            e.preventDefault();
            answer(input);
          }}
        >
          <label className="planner-input-label">
            Your answer
            <input
              ref={inputRef}
              name="answer"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your answer…"
              autoComplete="off"
            />
          </label>
          {Ctor && (
            <button
              type="button"
              className="btn planner-mic"
              aria-label="Speak your answer"
              onClick={startListening}
              disabled={listening}
            >
              {listening ? "Listening…" : "Speak"}
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            Send
          </button>
        </form>
      )}

      {step === "contact" && !reference && (
        <form
          className="planner-contact"
          onSubmit={(e) => {
            e.preventDefault();
            setReference(`SMC-${Math.floor(100000 + Math.random() * 900000)}`);
            setStep("done");
          }}
        >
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
          <button type="submit" className="btn btn-primary">
            Send my request to Sam
          </button>
        </form>
      )}

      {step === "done" && reference && (
        <div className="form-status" role="status">
          <p>
            <strong>
              {hadMatch
                ? "Thank you — your planner request is ready for Sam."
                : "Thank you — Sam will source this personally and reply in writing."}
            </strong>
          </p>
          <p>
            This planner is still being connected, so nothing has been sent yet and we don&rsquo;t
            want to lose you. Your request reference is{" "}
            <span className="reference">{reference}</span> — mention it when you reach us and Sam
            will pick up right where the planner left off: {answers.destination} · {answers.timing}{" "}
            · {answers.travelers} · budget {answers.budget}.
          </p>
        </div>
      )}
    </div>
  );
}
