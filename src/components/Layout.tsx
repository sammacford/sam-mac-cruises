import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AGENCY, HOST_AGENCY } from "../data/site";

/**
 * Site frame (corrected design direction,
 * DESIGN-DIRECTION-CORRECTED-2026-12-19.md):
 *  - header: wordmark + the agency nav (Cruise Lines · Destinations ·
 *    Cruise Experiences · Group Cruises · About Sam) + a call action
 *    for the agency's business line (346) 291-1919 — the number as text
 *    on desktop, a call icon-button on phones — + the Plan My Cruise
 *    button. The business line is on the site by Sam's order of
 *    Dec 19, 2026; his personal number appears nowhere.
 *  - footer: full navigation + the host-agency disclosure + the call
 *    line.
 *  - sticky mobile bottom bar ("Plan My Cruise", >= 56px) that hides
 *    while a form is in use, and stays off the form pages themselves.
 */

const NAV_ITEMS = [
  { to: "/cruise-lines", label: "Cruise Lines" },
  { to: "/destinations", label: "Destinations" },
  { to: "/experiences", label: "Cruise Experiences" },
  { to: "/group-cruises", label: "Group Cruises" },
  { to: "/about", label: "About Sam" },
] as const;

export function Layout() {
  const { pathname } = useLocation();
  const [formInUse, setFormInUse] = useState(false);

  useEffect(() => {
    const inForm = (node: EventTarget | null) =>
      node instanceof Element && node.closest("form") !== null;
    const onFocusIn = (e: FocusEvent) => setFormInUse(inForm(e.target));
    const onFocusOut = (e: FocusEvent) => {
      if (!inForm(e.relatedTarget)) setFormInUse(false);
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const onFormPage = pathname.startsWith("/reserve") || pathname === "/contact";
  const showBottomBar = !onFormPage && !formInUse;

  return (
    <div className={`site-frame${showBottomBar ? " has-bottom-bar" : ""}`}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            {AGENCY.name}
          </Link>
          <div className="header-actions">
            <a href={AGENCY.phoneHref} className="header-call">
              Call {AGENCY.phoneDisplay}
            </a>
            <a
              href={AGENCY.phoneHref}
              className="header-call-icon"
              aria-label={`Call ${AGENCY.name} at ${AGENCY.phoneDisplay}`}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
              </svg>
            </a>
            <Link to="/reserve" className="btn btn-primary header-plan">
              Plan My Cruise
            </Link>
          </div>
        </div>
        <nav className="site-nav" aria-label="Site">
          <div className="site-nav-inner">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-brand">{AGENCY.name}</p>
          <p>
            A full-service cruise travel agency in {AGENCY.homeBase}, run by Sam Mac Ford of{" "}
            {AGENCY.eventsBrand} — every major cruise line, booked personally by a named agent.
            Send a message and you will hear back from the person who booked your cruise.
          </p>
          <p className="footer-host">{HOST_AGENCY.membershipLine}</p>
          <p className="footer-contact">
            Call <a href={AGENCY.phoneHref}>{AGENCY.phoneDisplay}</a> — Samo, Sam&rsquo;s AI
            assistant, answers cruise questions and takes messages on that line.
          </p>
          <nav aria-label="Site">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact">Contact</Link>
          </nav>
          <nav aria-label="Legal">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/fees">Fee Disclosures</Link>
          </nav>
          <p className="footer-note">
            {AGENCY.name} is an independent travel agency selling cruises as an agent. Cruise
            fares are per person based on double occupancy unless stated otherwise. Final pricing
            — fare, taxes &amp; port fees, and any fee — is itemized and confirmed by your agent
            in writing before any payment is taken.
          </p>
        </div>
      </footer>

      <div className="bottom-bar" hidden={!showBottomBar}>
        <p className="bottom-bar-text">
          <strong>Any cruise. Any destination.</strong>
          Plan it with Sam Mac — all major lines
        </p>
        <Link to="/reserve" className="btn btn-on-dark">
          Plan My Cruise
        </Link>
      </div>
    </div>
  );
}
